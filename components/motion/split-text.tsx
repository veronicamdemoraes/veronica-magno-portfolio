"use client"

import * as React from "react"

import { RichText } from "@/components/motion/rich-text"
import { EASE, gsap, reducedMotion, useGSAP } from "@/lib/motion/gsap"

/** Título de seção: as palavras sobem uma a uma quando ele entra na tela. */
export function SplitText({
  as: Tag = "h2",
  text,
  ...props
}: {
  as?: "h2" | "p"
  text: string
} & Omit<React.ComponentProps<"h2">, "children">) {
  const ref = React.useRef<HTMLHeadingElement>(null)
  const revealed = React.useRef(false)

  useGSAP(
    () => {
      if (revealed.current) return
      const words = gsap.utils.toArray<HTMLElement>(".word-in", ref.current)
      const still = reducedMotion()
      gsap.from(still ? ref.current : words, {
        ...(still ? { opacity: 0 } : { yPercent: 125 }),
        duration: still ? 0.5 : 1.2,
        ease: EASE,
        stagger: still ? 0 : 0.035,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 88%",
          once: true,
          onEnter: () => {
            revealed.current = true
          },
        },
      })
    },
    { scope: ref, dependencies: [text], revertOnUpdate: true }
  )

  return (
    <Tag ref={ref} {...props}>
      <RichText text={text} />
    </Tag>
  )
}
