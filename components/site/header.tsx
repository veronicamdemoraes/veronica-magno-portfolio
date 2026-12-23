"use client"

import * as React from "react"
import { BriefcaseBusinessIcon, HouseIcon, UserRoundIcon } from "lucide-react"
import { usePathname } from "next/navigation"

import { TransitionLink } from "@/components/motion/motion-provider"
import { Clock } from "@/components/site/clock"
import { useLanguage } from "@/components/site/language"
import { LinkButton } from "@/components/site/link-button"
import { VeroLogo } from "@/components/site/vero-logo"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import type { Lang } from "@/content/site"
import { cn } from "@/lib/utils"

const PAGES = [
  { href: "/", key: "home", icon: HouseIcon },
  { href: "/work", key: "work", icon: BriefcaseBusinessIcon },
  { href: "/about", key: "about", icon: UserRoundIcon },
] as const

export function Header() {
  const { lang, setLang, t } = useLanguage()
  return (
    <header className="absolute inset-x-0 top-0 z-50 flex h-(--header-h) items-center justify-between gap-3 border-b border-foreground/10 bg-foreground/3 px-gutter backdrop-blur-[1.2px]">
      <TransitionLink
        href="/"
        aria-label={t.nav.homeLabel}
        className="flex min-h-11 items-center gap-3"
      >
        <span data-brand-logo className="block w-10">
          <VeroLogo />
        </span>
        <span className="text-sm font-semibold whitespace-nowrap">
          Veronica Magno
        </span>
      </TransitionLink>
      <div className="flex items-center gap-4">
        <p className="hidden gap-2 type-label sm:flex">
          <span className="sr-only">{t.header.clockLabel}: </span>
          {t.header.city}
          <span className="text-muted-foreground">/ GMT-3 /</span>
          <Clock />
        </p>
        <ToggleGroup
          aria-label={t.nav.language}
          size="lg"
          spacing={1}
          value={[lang]}
          onValueChange={(v) => v[0] && setLang(v[0] as Lang)}
        >
          {(["en", "pt"] as const).map((code) => (
            <ToggleGroupItem
              key={code}
              value={code}
              className="size-11 type-label text-xs underline-offset-4 aria-pressed:bg-transparent aria-pressed:underline"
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

/** Menu de páginas: gruda no topo em vidro e troca de cor sobre as faixas escuras. */
export function SubNav() {
  const { t } = useLanguage()
  const pathname = usePathname()
  const ref = React.useRef<HTMLElement>(null)
  const [state, setState] = React.useState({ stuck: false, dark: false })

  React.useEffect(() => {
    const read = () => {
      const box = ref.current!.firstElementChild!.getBoundingClientRect()
      const y = box.top + box.height / 2
      const dark = [...document.querySelectorAll("[data-band]")].some(
        (band) => {
          const { top, bottom } = band.getBoundingClientRect()
          return top <= y && bottom >= y
        }
      )
      const stuck = window.scrollY > 4 && box.top <= 9
      setState((s) =>
        s.stuck === stuck && s.dark === dark ? s : { stuck, dark }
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
        "sticky top-0 z-45 mt-[calc(var(--header-h)+var(--hero-top))] flex h-0 md:top-2 md:justify-end md:px-gutter",
        state.dark && "dark"
      )}
    >
      <div
        className={cn(
          "flex h-(--subnav-h) w-full items-center justify-between px-gutter text-foreground transition-[background-color,box-shadow] md:w-auto md:rounded-full md:px-1",
          state.stuck &&
            "bg-background/60 shadow-lg ring-1 shadow-foreground/5 ring-foreground/10 backdrop-blur-lg md:bg-background/30"
        )}
      >
        <p className="hidden type-label text-muted-foreground min-[27rem]:block sm:hidden">
          {t.header.city} / <Clock />
        </p>
        <ul className="-mx-2.5 flex md:mx-0">
          {PAGES.map(({ href, key, icon: Icon }) => {
            const current = pathname === href
            return (
              <li key={href}>
                <LinkButton
                  href={href}
                  aria-current={current ? "page" : undefined}
                  variant="ghost"
                  size="pill-sm"
                  className={cn("px-2.5", !current && "text-muted-foreground")}
                >
                  <Icon data-icon="inline-start" />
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
