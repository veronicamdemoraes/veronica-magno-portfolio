"use client"

import { asset } from "@/lib/asset"
import * as React from "react"
import Image from "next/image"

import { Marquee } from "@/components/motion/marquee"
import { useLanguage } from "@/components/site/language"
import { finePointer, gsap, ScrollTrigger, useGSAP } from "@/lib/motion/gsap"

const PHOTO = asset("/photos/perfil-editorial.jpg")
const mix = gsap.utils.interpolate
const smooth = (p: number) => p * p * (3 - 2 * p)

/** A foto do cartão de retrato viaja até aqui no scroll e cresce até a tela inteira. */
export function Editorial() {
  const { t } = useLanguage()
  const ref = React.useRef<HTMLElement>(null)
  const card = React.useRef<HTMLElement>(null)
  const flyer = React.useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const media = gsap.matchMedia()
      media.add(
        "(min-width: 48rem) and (prefers-reduced-motion: no-preference)",
        () => {
          const band = ref.current!
          const frame = card.current!
          const fly = flyer.current!
          const source = document.querySelector<HTMLElement>("[data-portrait]")
          const sourcePhoto = source?.querySelector("img")
          const flyPhoto = fly.querySelector("img")!
          band.dataset.expand = ""

          const expand = (progress: number) => {
            const width = Math.min(window.innerWidth * 0.78, 480)
            const height = Math.min(width * 1.25, window.innerHeight * 0.72)
            const e = smooth(progress)
            band.toggleAttribute("data-big", progress > 0.04)
            const vars = {
              "--card-w": `${mix(width, document.documentElement.clientWidth, e)}px`,
              "--card-h": `${mix(height, window.innerHeight, e)}px`,
              "--card-r": `${28 * (1 - e)}px`,
              "--photo-scale": `${1.18 - 0.18 * e}`,
            }
            for (const [key, value] of Object.entries(vars))
              frame.style.setProperty(key, value)
          }

          const travel = (progress: number) => {
            const flying = progress > 0.001 && progress < 0.999
            fly.style.visibility = flying ? "visible" : "hidden"
            frame.style.visibility = flying ? "hidden" : ""
            if (sourcePhoto)
              sourcePhoto.style.opacity = progress > 0.001 ? "0" : ""
            if (!flying || !source) return
            const a = source.getBoundingClientRect()
            const b = frame.getBoundingClientRect()
            const e = smooth(progress)
            fly.style.width = `${mix(a.width, b.width, e)}px`
            fly.style.height = `${mix(a.height, b.height, e)}px`
            fly.style.transform = `translate3d(${mix(a.left, b.left, e)}px, ${mix(a.top, b.top, e)}px, 0)`
            flyPhoto.style.scale = String(1 + 0.18 * e)
          }

          expand(0)
          if (source)
            ScrollTrigger.create({
              trigger: band,
              start: "top bottom",
              end: "top top",
              onUpdate: (self) => travel(self.progress),
              onRefresh: (self) => travel(self.progress),
            })
          ScrollTrigger.create({
            trigger: band,
            start: "top top",
            end: "bottom bottom",
            onUpdate: (self) => expand(self.progress),
            onRefresh: (self) => expand(self.progress),
          })

          return () => {
            delete band.dataset.expand
            band.removeAttribute("data-big")
            frame.removeAttribute("style")
            fly.style.visibility = "hidden"
            if (sourcePhoto) sourcePhoto.style.opacity = ""
          }
        }
      )

      if (!finePointer()) return
      const tiltX = gsap.quickTo(card.current, "rotationX", { duration: 1 })
      const tiltY = gsap.quickTo(card.current, "rotationY", { duration: 1 })
      gsap.set(card.current, { transformPerspective: 1100 })
      const band = ref.current!
      const rest = () => {
        tiltX(0)
        tiltY(0)
      }
      const tilt = (e: PointerEvent) => {
        if (band.hasAttribute("data-big")) return rest()
        const box = card.current!.getBoundingClientRect()
        const unit = gsap.utils.clamp(-1, 1)
        tiltX(
          unit((e.clientY - box.top - box.height / 2) / (innerHeight / 2)) * -6
        )
        tiltY(
          unit((e.clientX - box.left - box.width / 2) / (innerWidth / 2)) * 9
        )
      }
      const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
      if (calm) return
      band.addEventListener("pointermove", tilt)
      band.addEventListener("pointerleave", rest)
      return () => {
        band.removeEventListener("pointermove", tilt)
        band.removeEventListener("pointerleave", rest)
      }
    },
    { scope: ref }
  )

  return (
    <section
      ref={ref}
      data-band
      aria-label="Vero"
      className="dark bg-background text-foreground"
    >
      <div className="editorial-stage">
        <Marquee
          words={["Product designer", "Vero"]}
          className="py-[0.08em] type-emphasis text-[clamp(3.75rem,1rem+13vw,14rem)] text-emphasis [&_svg]:text-primary"
        />
        <figure ref={card} className="editorial-card border bg-card">
          <Image
            src={PHOTO}
            alt=""
            fill
            sizes="100vw"
            className="photo object-cover object-[50%_35%]"
          />
        </figure>
        <Marquee
          reverse
          words={t.about.marquee}
          className="type-statement text-[clamp(3.25rem,0.8rem+11vw,12rem)] text-secondary-foreground [&_svg]:text-emphasis"
        />
      </div>
      <div
        ref={flyer}
        aria-hidden="true"
        className="pointer-events-none invisible fixed top-0 left-0 z-30 overflow-hidden rounded-[1.75rem] will-change-transform"
      >
        <Image
          src={PHOTO}
          alt=""
          fill
          sizes="100vw"
          className="photo object-cover object-[50%_35%]"
        />
      </div>
    </section>
  )
}
