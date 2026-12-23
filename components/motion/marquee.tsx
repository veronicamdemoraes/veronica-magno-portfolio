"use client"

import * as React from "react"

import { Sparkle } from "@/components/site/vero-logo"
import { gsap, reducedMotion, ScrollTrigger, useGSAP } from "@/lib/motion/gsap"
import { cn } from "@/lib/utils"

/** Faixa de palavras sem fim. Acelera e muda de sentido com o scroll. */
export function Marquee({
  words,
  reverse = false,
  className,
}: {
  words: string[]
  reverse?: boolean
  className?: string
}) {
  const ref = React.useRef<HTMLDivElement>(null)
  const track = React.useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const way = reverse ? 1 : -1
      let position = reverse ? -50 : 0
      const place = () =>
        gsap.set(track.current, { xPercent: position, force3D: true })
      place()
      if (reducedMotion()) return
      let direction = 1
      let eased = 1
      let boost = 0
      let speed = 0
      const visible = ScrollTrigger.create({
        trigger: ref.current,
        start: "top bottom",
        end: "bottom top",
      })
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          direction = self.direction || direction
          boost = Math.min(Math.abs(self.getVelocity()) / 220, 9)
        },
      })
      const tick = (_: number, delta: number) => {
        boost *= 0.94
        speed += (boost - speed) * 0.1
        eased += (direction - eased) * 0.05
        if (!visible.isActive) return
        position +=
          way * eased * 1.15 * (1 + speed) * (Math.min(delta, 64) / 1000)
        if (position <= -50) position += 50
        if (position > 0) position -= 50
        place()
      }
      gsap.ticker.add(tick)
      return () => gsap.ticker.remove(tick)
    },
    { scope: ref }
  )

  const line = [...words, ...words, ...words, ...words]
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        "marquee overflow-hidden whitespace-nowrap select-none",
        className
      )}
    >
      <div ref={track} className="flex w-max">
        {line.map((word, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-[0.25em] pr-[0.25em]"
          >
            {word}
            <Sparkle className="size-[0.42em]" />
          </span>
        ))}
      </div>
    </div>
  )
}
