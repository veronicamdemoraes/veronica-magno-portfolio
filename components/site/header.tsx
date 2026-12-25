"use client"

import * as React from "react"
import { usePathname } from "next/navigation"

import { TransitionLink } from "@/components/motion/motion-provider"
import { Asterisk } from "@/components/site/asterisk"
import { Clock } from "@/components/site/clock"
import { useLanguage } from "@/components/site/language"
import { LinkButton } from "@/components/site/link-button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import type { Lang } from "@/content/site"
import { cn } from "@/lib/utils"

const PAGES = [
  { href: "/", key: "home" },
  { href: "/#work", key: "work" },
  { href: "/#about", key: "about" },
] as const

export function Header() {
  const { lang, setLang, t } = useLanguage()
  return (
    <header className="dark absolute inset-x-0 top-0 z-50 flex h-(--header-h) items-center justify-between gap-3 px-gutter text-foreground md:px-8">
      <TransitionLink
        href="/"
        aria-label={t.nav.homeLabel}
        className="flex min-h-11 items-center text-lg leading-none font-medium tracking-tight sm:text-xl"
      >
        VER
        <Asterisk className="ml-[0.06em] size-[0.72em] translate-y-[0.05em] text-emphasis" />
      </TransitionLink>
      <div className="flex items-center gap-4">
        <p className="hidden gap-2 type-label font-medium xl:flex">
          <span className="sr-only">{t.header.clockLabel}: </span>
          {t.header.city}
          <span className="text-muted-foreground/60">/</span>
          <span className="text-muted-foreground">GMT-3</span>
          <span className="text-muted-foreground/60">/</span>
          <Clock />
        </p>
        <ToggleGroup
          aria-label={t.nav.language}
          size="lg"
          spacing={0}
          className="-mr-3.5"
          value={[lang]}
          onValueChange={(v) => v[0] && setLang(v[0] as Lang)}
        >
          {(["en", "pt"] as const).map((code) => (
            <ToggleGroupItem
              key={code}
              value={code}
              className="relative size-11 type-label text-xs font-medium text-muted-foreground decoration-[1.5px] underline-offset-4 not-first:before:absolute not-first:before:left-0 not-first:before:opacity-45 not-first:before:content-['|'] hover:bg-transparent aria-pressed:bg-transparent aria-pressed:text-primary aria-pressed:underline"
              aria-label={code === "en" ? "English" : "Português"}
            >
              {code}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
    </header>
  )
}

/** Menu: gruda no topo em vidro e pega a cor da faixa que passa atrás. */
export function SubNav() {
  const { t } = useLanguage()
  const pathname = usePathname()
  const ref = React.useRef<HTMLElement>(null)
  const [state, setState] = React.useState({
    stuck: false,
    band: "dark",
    spot: "home",
  })

  React.useEffect(() => {
    const read = () => {
      const box = ref.current!.firstElementChild!.getBoundingClientRect()
      const y = box.top + box.height / 2
      const band =
        [...document.querySelectorAll<HTMLElement>("[data-band]")]
          .filter((el) => {
            const { top, bottom } = el.getBoundingClientRect()
            return top <= y && bottom > y
          })
          .at(-1)?.dataset.band ?? "dark"
      const spot =
        pathname === "/"
          ? (["about", "work"].find(
              (id) =>
                (document.getElementById(id)?.getBoundingClientRect().top ??
                  Infinity) <=
                window.innerHeight * 0.4
            ) ?? "home")
          : "work"
      const stuck = window.scrollY > 4 && box.top <= 9
      setState((s) =>
        s.stuck === stuck && s.band === band && s.spot === spot
          ? s
          : { stuck, band, spot }
      )
    }
    read()
    const later = setTimeout(read, 100)
    window.addEventListener("scroll", read, { passive: true })
    window.addEventListener("resize", read)
    return () => {
      clearTimeout(later)
      window.removeEventListener("scroll", read)
      window.removeEventListener("resize", read)
    }
  }, [pathname])

  return (
    <nav
      ref={ref}
      aria-label={t.nav.label}
      className={cn(
        "sticky top-2 z-55 mt-(--nav-top) flex h-0 justify-end px-gutter max-lg:pr-1 lg:justify-center",
        state.stuck ? state.band : "dark"
      )}
    >
      <div
        className={cn(
          "flex h-(--subnav-h) items-center rounded-full px-3 text-foreground transition-[background-color,box-shadow,color] duration-300",
          state.stuck &&
            "bg-card/80 ring-1 ring-foreground/20 backdrop-blur-lg backdrop-saturate-150"
        )}
      >
        <ul className="flex items-center">
          {PAGES.map(({ href, key }, i) => {
            const current = state.spot === key
            return (
              <li key={href} className="flex items-center">
                {i > 0 && (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "px-1.5 font-bold",
                      state.stuck && state.band === "band-primary"
                        ? "text-foreground"
                        : "text-emphasis"
                    )}
                  >
                    /
                  </span>
                )}
                <LinkButton
                  href={href}
                  aria-current={current ? "page" : undefined}
                  variant="ghost"
                  size="pill-sm"
                  className={cn(
                    "px-1.5 text-[0.8125rem] hover:bg-transparent",
                    current
                      ? "underline decoration-emphasis decoration-2 underline-offset-6"
                      : "text-foreground/75"
                  )}
                >
                  {t.nav[key]}
                </LinkButton>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}
