"use client"

import * as React from "react"
import {
  CheckIcon,
  CopyIcon,
  MoonIcon,
  RotateCcwIcon,
  SunIcon,
  TriangleAlertIcon,
} from "lucide-react"

import { Showcase } from "@/components/design-system/showcase"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { Textarea } from "@/components/ui/textarea"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  contrast,
  fixContrast,
  GROUPS,
  PAIRS,
  PRESETS,
  SHARED,
  toCss,
  toHex,
  toVars,
  type Mode,
  type Theme,
} from "@/lib/theme"

const STORE = "vero-design-system-2"
const names = Object.fromEntries(GROUPS.flatMap((g) => g.tokens))

function restore(): Theme {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE) ?? "null")
    if (saved?.light?.primary && saved?.dark?.primary && saved.radius) {
      // Temas guardados antes de um token novo existir ganham o valor padrão.
      const { shadcn } = PRESETS
      return {
        ...saved,
        light: { ...shadcn.light, ...saved.light },
        dark: { ...shadcn.dark, ...saved.dark },
      }
    }
  } catch {}
  return PRESETS.vero
}

const same = (a: Theme, b: Theme) => toCss(a) === toCss(b)

export function Studio({
  mode,
  onModeChange,
}: {
  mode: Mode
  onModeChange: (mode: Mode) => void
}) {
  const [theme, setTheme] = React.useState<Theme>(PRESETS.vero)
  const [copied, setCopied] = React.useState(false)
  const [manual, setManual] = React.useState(false)

  // Lido depois da montagem para o servidor e o navegador renderizarem igual.
  React.useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(restore())
  }, [])

  // No <html> para menus e janelas, que abrem fora da página, seguirem o tema.
  React.useEffect(() => {
    const root = document.documentElement
    const vars = toVars(theme, mode)
    for (const [k, v] of Object.entries(vars)) root.style.setProperty(k, v)
    return () => {
      for (const k of Object.keys(vars)) root.style.removeProperty(k)
    }
  }, [theme, mode])

  function update(next: Theme) {
    setTheme(next)
    setCopied(false)
    try {
      localStorage.setItem(STORE, JSON.stringify(next))
    } catch {}
  }

  const setToken = (token: string, value: string) =>
    update({
      ...theme,
      [mode]: { ...theme[mode], [token]: value },
      ...(SHARED.includes(token) && {
        light: { ...theme.light, [token]: value },
        dark: { ...theme.dark, [token]: value },
      }),
    })

  const tokens = theme[mode]
  const surface = tokens.background
  const preset = Object.keys(PRESETS).find((k) => same(PRESETS[k], theme))
  const problems = PAIRS.filter(
    ([t, s]) =>
      contrast(toHex(tokens[t], surface), toHex(tokens[s], surface)) < 4.5
  )

  function fixAll() {
    const next = { ...tokens }
    for (const text of new Set(problems.map(([t]) => t))) {
      const surfaces = PAIRS.filter(([t]) => t === text).map(([, s]) =>
        toHex(next[s], surface)
      )
      next[text] =
        fixContrast(toHex(next[text], surface), surfaces) ?? next[text]
    }
    update({ ...theme, [mode]: next })
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(toCss(theme))
      setCopied(true)
      setManual(false)
    } catch {
      setManual(true)
    }
  }

  return (
    <div className="grid min-h-svh lg:grid-cols-[21rem_minmax(0,1fr)]">
      {/* O painel fica sempre no tema padrão, para continuar legível. */}
      <aside
        style={toVars(PRESETS.shadcn, mode) as React.CSSProperties}
        className="flex flex-col gap-5 border-b bg-background p-5 text-foreground lg:sticky lg:top-0 lg:h-svh lg:overflow-y-auto lg:border-r lg:border-b-0"
        aria-label="Editar tema"
      >
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-lg font-semibold">Seu design system</h1>
          <Button
            variant="outline"
            size="icon-lg"
            aria-label={
              mode === "dark" ? "Ver no modo claro" : "Ver no modo escuro"
            }
            onClick={() => onModeChange(mode === "dark" ? "light" : "dark")}
          >
            {mode === "dark" ? <SunIcon /> : <MoonIcon />}
          </Button>
        </div>

        <FieldGroup>
          <Field>
            <FieldLabel id="preset-label">Começar de</FieldLabel>
            <ToggleGroup
              aria-labelledby="preset-label"
              variant="outline"
              spacing={2}
              value={preset ? [preset] : []}
              onValueChange={(v) => v[0] && update(PRESETS[v[0]])}
            >
              {Object.entries(PRESETS).map(([key, p]) => (
                <ToggleGroupItem key={key} value={key}>
                  {p.label}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </Field>
          <Field>
            <FieldLabel id="radius-label">
              Cantos: {Math.round(parseFloat(theme.radius) * 16)} px
            </FieldLabel>
            <Slider
              aria-labelledby="radius-label"
              min={0}
              max={24}
              step={1}
              value={Math.round(parseFloat(theme.radius) * 16)}
              onValueChange={(v) =>
                update({ ...theme, radius: `${Number(v) / 16}rem` })
              }
            />
          </Field>
        </FieldGroup>

        {problems.length > 0 && (
          <Alert>
            <TriangleAlertIcon />
            <AlertTitle>Texto difícil de ler</AlertTitle>
            <AlertDescription className="flex flex-col items-start gap-2">
              {problems
                .map(([t, s]) => `${names[t]} sobre ${names[s].toLowerCase()}`)
                .join("; ")}
              .
              <Button size="sm" variant="outline" onClick={fixAll}>
                Ajustar contraste
              </Button>
            </AlertDescription>
          </Alert>
        )}

        <Accordion defaultValue={["Principais"]} multiple>
          {GROUPS.map((group) => (
            <AccordionItem key={group.title} value={group.title}>
              <AccordionTrigger>{group.title}</AccordionTrigger>
              <AccordionContent>
                <FieldGroup className="gap-3">
                  {group.tokens.map(([token, label]) => (
                    <ColorField
                      key={token}
                      token={token}
                      label={label}
                      value={toHex(tokens[token], surface)}
                      onChange={(v) => setToken(token, v)}
                    />
                  ))}
                </FieldGroup>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="flex flex-col gap-2">
          <Button size="lg" onClick={copy}>
            {copied ? (
              <CheckIcon data-icon="inline-start" />
            ) : (
              <CopyIcon data-icon="inline-start" />
            )}
            {copied ? "Tema copiado" : "Copiar tema"}
          </Button>
          <Button
            variant="ghost"
            onClick={() => update(PRESETS.vero)}
            disabled={preset === "vero"}
          >
            <RotateCcwIcon data-icon="inline-start" />
            Voltar ao tema do site
          </Button>
          <p className="text-sm text-muted-foreground">
            Cole o tema copiado numa conversa com o Claude e peça “aplica este
            tema no site”. O claro e o escuro vão juntos.
          </p>
          {manual && (
            <Textarea
              readOnly
              aria-label="Tema para copiar"
              className="h-40 font-mono"
              value={toCss(theme)}
              onFocus={(e) => e.currentTarget.select()}
            />
          )}
        </div>
      </aside>
      <Showcase theme={theme} mode={mode} />
    </div>
  )
}

function ColorField({
  token,
  label,
  value,
  onChange,
}: {
  token: string
  label: string
  value: string
  onChange: (value: string) => void
}) {
  const [draft, setDraft] = React.useState<string | null>(null)
  const invalid = draft !== null && !/^#?[0-9a-f]{6}$/i.test(draft)
  return (
    <Field orientation="horizontal" data-invalid={invalid || undefined}>
      <Input
        type="color"
        id={`cor-${token}`}
        aria-label={label}
        className="size-9 shrink-0 cursor-pointer p-1"
        value={value}
        onChange={(e) => {
          setDraft(null)
          onChange(e.target.value)
        }}
      />
      <FieldContent>
        <FieldLabel htmlFor={`hex-${token}`}>{label}</FieldLabel>
        <FieldDescription className="font-mono text-xs">
          {token}
        </FieldDescription>
      </FieldContent>
      <Input
        id={`hex-${token}`}
        className="w-24 shrink-0 font-mono"
        spellCheck={false}
        aria-invalid={invalid || undefined}
        value={draft ?? value}
        onChange={(e) => {
          const v = e.target.value.trim()
          setDraft(v)
          if (/^#?[0-9a-f]{6}$/i.test(v))
            onChange(`#${v.replace("#", "").toLowerCase()}`)
        }}
        onBlur={() => setDraft(null)}
      />
    </Field>
  )
}
