"use client"

import * as React from "react"
import { AlignLeftIcon, CheckIcon } from "lucide-react"

import { Asterisk } from "@/components/site/asterisk"
import { useLanguage } from "@/components/site/language"
import { Sparkle } from "@/components/site/vero-logo"
import { asset } from "@/lib/asset"
import { fitHero, heroPhysics } from "@/lib/motion/hero-physics"
import { isLoading, onIntro } from "@/lib/motion/loader-state"

/** Abertura da Home: o nome em três faixas e peças de interface para brincar. */
export function Hero() {
  const { lang, t } = useLanguage()
  const hero = React.useRef<HTMLElement>(null)
  const play = React.useRef<HTMLDivElement>(null)
  const floor = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const root = hero.current!
    const physics = heroPhysics(
      root,
      play.current!,
      floor.current!,
      t.hero.generated
    )
    let alive = true
    let timer: ReturnType<typeof setTimeout>
    let release = () => {}
    const enter = () => {
      root.dataset.in = ""
      timer = setTimeout(() => physics.start(), 650)
    }
    document.fonts.ready.then(() => {
      if (!alive) return
      fitHero(root)
      if (isLoading()) release = onIntro(enter)
      else enter()
    })
    return () => {
      alive = false
      clearTimeout(timer)
      release()
      physics.stop()
    }
  }, [lang, t])

  return (
    <section
      ref={hero}
      data-band="dark"
      aria-labelledby="home-title"
      className="hero dark bg-background text-foreground"
    >
      <div className="hero-band hero-top">
        <div className="hero-badge">
          <span aria-hidden="true" className="hero-photo">
            <span className="halftone">
              {["vero-bw", "vero-bw-wink"].map((name) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={name} src={asset(`/photos/${name}.jpg`)} alt="" />
              ))}
            </span>
          </span>
          <p className="hero-tag type-condensed">{t.hero.pill}</p>
        </div>
        <h1
          id="home-title"
          tabIndex={-1}
          aria-label="Veronica Magno"
          className="light min-w-0 text-background outline-none"
        >
          <span className="hero-letters type-display">{t.hero.first}</span>
        </h1>
      </div>
      <div
        data-band="band"
        className="hero-band hero-middle band bg-background"
      >
        <p aria-hidden="true" className="text-emphasis">
          <span className="hero-letters type-display">{t.hero.last}</span>
        </p>
      </div>
      <div
        ref={floor}
        data-band="band-primary"
        className="hero-band hero-bottom band-primary bg-background text-foreground"
      >
        <Asterisk className="size-[max(1.75rem,3.4cqw)] text-emphasis" />
        <p className="max-w-216 text-base leading-relaxed text-balance lg:text-[max(1.125rem,1.1cqw)]">
          {t.hero.bio}
        </p>
      </div>
      <div className="hero-texture paper" />
      <div ref={play} aria-hidden="true" className="pieces">
        <div
          data-look="primary"
          data-act="generate"
          className="piece piece-generate"
        >
          <Sparkle className="scale-75" /> Generate
        </div>
        <div data-look="ink" data-act="toggle" className="piece piece-toggle">
          <i />
        </div>
        <div className="piece">
          <AlignLeftIcon strokeWidth={2.4} /> Repository
        </div>
        <div data-round="14" className="piece piece-swatch">
          <b />
          <span>primary</span>
        </div>
        <div data-look="band" className="piece">
          Design system
        </div>
        <div
          data-look="emphasis"
          data-round="12"
          className="piece piece-px type-condensed normal-case"
        >
          8px
        </div>
        <div data-look="ink" data-desktop className="piece">
          <CheckIcon strokeWidth={3} /> On brand
        </div>
        <div data-look="emphasis" className="piece">
          Figma to code
        </div>
        <div
          data-look="paper"
          data-shape="circle"
          data-desktop
          className="piece piece-spark"
        >
          <Asterisk />
        </div>
        <div data-round="10" data-desktop className="piece piece-cursor">
          <svg viewBox="0 0 24 24">
            <path d="M3 2l7.5 19 2.6-7.9L21 10.5z" fill="currentColor" />
          </svg>
          <span>Vero</span>
        </div>
        <div data-look="paper" data-desktop className="piece">
          AI agents
        </div>
      </div>
    </section>
  )
}
