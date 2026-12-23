import type { RefObject } from "react"

import { EASE, reducedMotion, ScrollTrigger, gsap, useGSAP } from "./gsap"

/** Tudo com data-reveal dentro do escopo sobe e aparece ao entrar na tela. */
export function useReveals(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>(
        "[data-reveal]",
        scope.current
      )
      if (!items.length) return
      const still = reducedMotion()
      gsap.set(items, still ? { opacity: 0 } : { opacity: 0, y: 40 })
      ScrollTrigger.batch(items, {
        start: "top 90%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: still ? 0.5 : 1.15,
            ease: still ? "power1.out" : EASE,
            stagger: still ? 0 : 0.09,
            overwrite: true,
            clearProps: "transform,opacity",
          }),
      })
    },
    { scope }
  )
}
