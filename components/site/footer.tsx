"use client"

import * as React from "react"
import { ArrowUpIcon, ArrowUpRightIcon } from "lucide-react"

import { useMotion } from "@/components/motion/motion-provider"
import { Clock } from "@/components/site/clock"
import { useLanguage } from "@/components/site/language"
import { LinkButton } from "@/components/site/link-button"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { LINKS } from "@/content/site"
import { useReveals } from "@/lib/motion/use-reveals"

export function Footer() {
  const { t } = useLanguage()
  const { toTop } = useMotion()
  const ref = React.useRef<HTMLElement>(null)
  useReveals(ref)

  const links = [
    { label: t.footer.linkedin, href: LINKS.linkedin },
    { label: t.footer.email, href: `mailto:${LINKS.email}` },
    { label: t.footer.resume, href: LINKS.resume },
  ]

  return (
    <footer
      id="contact"
      ref={ref}
      data-footer
      data-band="dark"
      tabIndex={-1}
      className="paper dark border-t bg-background px-gutter pt-8 pb-6 text-foreground outline-none"
    >
      <div className="mx-auto flex max-w-420 flex-col">
        <h2 className="type-label text-muted-foreground">{t.footer.label}</h2>
        <div className="mt-4 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div
            data-reveal
            className="flex flex-wrap items-center gap-x-6 gap-y-4"
          >
            <p className="max-w-[34ch] text-lead text-balance">
              {t.footer.lead}
            </p>
            <LinkButton
              href={`mailto:${LINKS.email}`}
              size="pill"
              className="roll"
            >
              <span className="roll-text">{t.footer.cta}</span>
              <ArrowUpRightIcon data-icon="inline-end" />
            </LinkButton>
          </div>
          <div data-reveal>
            <CopyEmail />
          </div>
        </div>
        <Separator className="mt-12" />
        <ul className="flex flex-wrap items-center gap-x-6 py-3">
          {links.map(({ label, href }) => (
            <li key={label}>
              <LinkButton
                href={href}
                variant="ghost"
                size="pill-sm"
                className="px-0"
              >
                {label}
                <ArrowUpRightIcon data-icon="inline-end" />
              </LinkButton>
            </li>
          ))}
          <li className="ml-auto">
            <Button
              variant="ghost"
              size="pill-sm"
              className="px-0"
              onClick={toTop}
            >
              {t.footer.top}
              <ArrowUpIcon data-icon="inline-end" />
            </Button>
          </li>
        </ul>
        <Separator />
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pt-4 type-label text-muted-foreground">
          <span>{t.footer.credit}</span>
          <span>
            {t.header.city} / <Clock />
          </span>
        </div>
      </div>
    </footer>
  )
}

function CopyEmail() {
  const { t } = useLanguage()
  const [state, setState] = React.useState<"copy" | "copied" | "copyFail">(
    "copy"
  )
  const address = React.useRef<HTMLAnchorElement>(null)

  React.useEffect(() => {
    if (state === "copy") return
    const timer = setTimeout(() => setState("copy"), 2200)
    return () => clearTimeout(timer)
  }, [state])

  async function copy() {
    try {
      await navigator.clipboard.writeText(LINKS.email)
      setState("copied")
    } catch {
      window.getSelection()?.selectAllChildren(address.current!)
      setState("copyFail")
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <a
        ref={address}
        href={`mailto:${LINKS.email}`}
        className="flex min-h-11 items-center border-b border-muted-foreground text-sm break-all transition-colors hover:text-primary"
      >
        {LINKS.email}
      </a>
      <Button variant="line" size="pill-sm" onClick={copy}>
        <span aria-live="polite">{t.footer[state]}</span>
      </Button>
    </div>
  )
}
