import shadcn from "@/themes/shadcn.json"
import vero from "@/themes/vero.json"

export type Mode = "light" | "dark"
export type Tokens = Record<string, string>
export type Theme = {
  label: string
  radius: string
  light: Tokens
  dark: Tokens
}

export const PRESETS: Record<string, Theme> = { vero, shadcn }

export const GROUPS: { title: string; tokens: [string, string][] }[] = [
  {
    title: "Principais",
    tokens: [
      ["primary", "Botões e destaque"],
      ["primary-foreground", "Texto do botão"],
      ["background", "Fundo da página"],
      ["foreground", "Texto principal"],
      ["emphasis", "Palavras em destaque"],
      ["emphasis-foreground", "Texto sobre o destaque"],
    ],
  },
  {
    title: "Faixa de cor",
    tokens: [
      ["band", "Fundo da faixa"],
      ["band-foreground", "Texto da faixa"],
      ["band-card", "Cards na faixa"],
      ["band-muted", "Texto discreto na faixa"],
    ],
  },
  {
    title: "Superfícies",
    tokens: [
      ["card", "Cards"],
      ["card-foreground", "Texto nos cards"],
      ["popover", "Menus e janelas"],
      ["popover-foreground", "Texto nos menus"],
    ],
  },
  {
    title: "Apoio",
    tokens: [
      ["secondary", "Botão secundário"],
      ["secondary-foreground", "Texto do secundário"],
      ["muted", "Fundo discreto"],
      ["muted-foreground", "Texto discreto"],
      ["accent", "Item em foco"],
      ["accent-foreground", "Texto do item em foco"],
    ],
  },
  {
    title: "Linhas e avisos",
    tokens: [
      ["border", "Bordas"],
      ["input", "Borda dos campos"],
      ["ring", "Contorno de foco"],
      ["destructive", "Erro"],
    ],
  },
]

/** Cores da marca que valem no claro e no escuro ao mesmo tempo: o site mistura faixas dos dois. */
export const SHARED = [
  "primary",
  "primary-foreground",
  "emphasis",
  "emphasis-foreground",
  "band",
  "band-foreground",
  "band-card",
  "band-muted",
]

/** Pares texto/fundo que precisam de contraste 4,5:1 (WCAG AA). */
export const PAIRS: [text: string, surface: string][] = [
  ["primary-foreground", "primary"],
  ["foreground", "background"],
  ["card-foreground", "card"],
  ["popover-foreground", "popover"],
  ["secondary-foreground", "secondary"],
  ["muted-foreground", "background"],
  ["muted-foreground", "muted"],
  ["accent-foreground", "accent"],
  ["destructive", "background"],
  ["band-foreground", "band"],
  ["band-muted", "band"],
]

type RGBA = [number, number, number, number]

function parse(value: string): RGBA {
  const hex = value.match(/^#([0-9a-f]{6})$/i)
  if (hex) {
    const n = parseInt(hex[1], 16)
    return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255, 1]
  }
  const m = value.match(
    /^oklch\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+)(%?))?\s*\)$/
  )
  if (!m) return [0, 0, 0, 1]
  const [L, C, H] = [+m[1], +m[2], (+m[3] * Math.PI) / 180]
  const a = C * Math.cos(H)
  const b = C * Math.sin(H)
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const k = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
  const gamma = (x: number) => {
    const v = x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055
    return Math.min(1, Math.max(0, v))
  }
  return [
    gamma(4.0767416621 * l - 3.3077115913 * k + 0.2309699292 * s),
    gamma(-1.2684380046 * l + 2.6097574011 * k - 0.3413193965 * s),
    gamma(-0.0041960863 * l - 0.7034186147 * k + 1.707614701 * s),
    m[4] ? +m[4] / (m[5] ? 100 : 1) : 1,
  ]
}

/** Converte qualquer token em hex, achatando transparência sobre o fundo. */
export function toHex(value: string, over = "#ffffff") {
  const [r, g, b, a] = parse(value)
  const base = parse(over)
  return (
    "#" +
    [r, g, b]
      .map((c, i) =>
        Math.round((c * a + base[i] * (1 - a)) * 255)
          .toString(16)
          .padStart(2, "0")
      )
      .join("")
  )
}

function luminance(hex: string) {
  const [r, g, b] = parse(hex).map((c) =>
    c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  )
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function contrast(a: string, b: string) {
  const [x, y] = [luminance(toHex(a)), luminance(toHex(b))].sort(
    (p, q) => q - p
  )
  return (x + 0.05) / (y + 0.05)
}

/** Clareia ou escurece o texto, mantendo o tom, até passar em 4,5:1. */
export function fixContrast(text: string, surfaces: string[]) {
  const rgb = parse(toHex(text)).slice(0, 3)
  for (let i = 1; i <= 50; i++) {
    for (const target of [0, 1]) {
      const hex =
        "#" +
        rgb
          .map((c) =>
            Math.round((c + (target - c) * (i / 50)) * 255)
              .toString(16)
              .padStart(2, "0")
          )
          .join("")
      if (surfaces.every((s) => contrast(hex, s) >= 4.5)) return hex
    }
  }
  return null
}

export function toVars(theme: Theme, mode: Mode) {
  return Object.fromEntries([
    ...Object.entries(theme[mode]).map(([k, v]) => [`--${k}`, v]),
    ["--radius", theme.radius],
  ]) as Record<string, string>
}

export function toCss(theme: Theme) {
  const lines = (t: Tokens) =>
    Object.entries(t)
      .map(([k, v]) => `  --${k}: ${v};`)
      .join("\n")
  return `:root {\n  --radius: ${theme.radius};\n${lines(theme.light)}\n}\n\n.dark {\n${lines(theme.dark)}\n}\n`
}
