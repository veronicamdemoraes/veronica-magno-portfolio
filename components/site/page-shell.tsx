"use client"

import * as React from "react"

import { RichText } from "@/components/motion/rich-text"
import { Topo } from "@/components/motion/topo"
import { useLanguage } from "@/components/site/language"
import { EASE, gsap, reducedMotion, useGSAP } from "@/lib/motion/gsap"
import { isLoading, onIntro } from "@/lib/motion/loader-state"
import { useReveals } from "@/lib/motion/use-reveals"

type PageName = "home" | "work" | "about"

/** Casca de cada página: título de abertura animado e reveals no scroll. */
export function PageShell({
  page,
  children,
}: {
  page: PageName
  children?: React.ReactNode
}) {
  const { t } = useLanguage()
  const ref = React.useRef<HTMLElement>(null)
  useReveals(ref)

  React.useEffect(() => {
    document.title = t.doc[page]
  }, [t, page])

  return (
    <main
      id="content"
      ref={ref}
      className="-mt-[calc(var(--header-h)+var(--hero-top))]"
    >
      <Intro
        title={t[page].title}
        sub={page === "home" ? t.home.sub : undefined}
        foot={t[page].foot}
      />
      {children}
    </main>
  )
}

function Intro({
  title,
  sub,
  foot,
}: {
  title: string
  sub?: string
  foot: string
}) {
  const { t } = useLanguage()
  const ref = React.useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const words = gsap.utils.toArray<HTMLElement>(".word-in", ref.current)
      const pills = gsap.utils.toArray<HTMLElement>(".pill", ref.current)
      const still = reducedMotion()
      const tl = gsap.timeline({ paused: true })
      if (still) {
        tl.from(ref.current, { opacity: 0, duration: 0.2 })
      } else {
        tl.from(
          words,
          {
            yPercent: 125,
            duration: 1.25,
            ease: EASE,
            stagger: Math.min(0.04, 0.5 / words.length),
            clearProps: "transform",
          },
          0
        )
          .from(
            pills,
            {
              width: 0,
              marginInline: 0,
              duration: 1.1,
              ease: "expo.inOut",
              stagger: 0.1,
              clearProps: "width,marginInline",
            },
            0.12
          )
          .from(
            "[data-intro-item]",
            {
              opacity: 0,
              y: 24,
              duration: 1,
              ease: EASE,
              stagger: 0.06,
              clearProps: "transform,opacity",
            },
            0.2
          )
      }
      if (!isLoading()) {
        tl.play()
        return
      }
      return onIntro(() => tl.play())
    },
    { scope: ref, dependencies: [title], revertOnUpdate: true }
  )

  return (
    <section
      ref={ref}
      className="relative isolate flex min-h-svh overflow-clip border-b px-gutter pt-[calc(var(--header-h)+var(--subnav-h)+clamp(2rem,1rem+4vh,3.5rem))] pb-8 md:pt-[calc(var(--header-h)+var(--hero-top))]"
    >
      <Topo />
      <div className="mx-auto grid w-full max-w-420 flex-1 grid-rows-[auto_minmax(0,2fr)_auto_auto_minmax(0,3fr)_auto] gap-6">
        <p
          data-intro-item
          className="row-start-1 flex items-center type-label md:min-h-(--subnav-h) md:pr-80"
        >
          {t.portfolioLabel}
        </p>
        <h1 tabIndex={-1} className="row-start-3 type-display outline-none">
          <RichText text={title} />
        </h1>
        {sub && (
          <p
            data-intro-item
            className="row-start-4 max-w-[62ch] type-label leading-relaxed"
          >
            {sub}
          </p>
        )}
        <p
          data-intro-item
          className="row-start-6 self-end type-label text-muted-foreground"
        >
          {foot}
        </p>
      </div>
    </section>
  )
}
