"use client"

import * as React from "react"
import Lenis from "lenis"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"

import { Cursor } from "@/components/motion/cursor"
import { Loader } from "@/components/motion/loader"
import {
  finePointer,
  gsap,
  reducedMotion,
  ScrollTrigger,
} from "@/lib/motion/gsap"
import { isLoading, onIntro } from "@/lib/motion/loader-state"

const Context = React.createContext<{
  navigate: (href: string) => void
  toTop: () => void
}>({ navigate: () => {}, toTop: () => {} })

/** Liga o movimento do site: loading, cursor, scroll suave, botões magnéticos e troca de página. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const lenis = React.useRef<Lenis | null>(null)
  const bar = React.useRef<HTMLDivElement>(null)
  const exit = React.useRef<gsap.core.Timeline | null>(null)
  const firstPage = React.useRef(true)

  React.useEffect(() => {
    if (reducedMotion() || !finePointer()) return
    const instance = new Lenis({ lerp: 0.1, autoRaf: false })
    lenis.current = instance
    const raf = (time: number) => instance.raf(time * 1000)
    instance.on("scroll", ScrollTrigger.update)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    let release = () => {}
    if (isLoading()) {
      instance.stop()
      release = onIntro(() => instance.start())
    }
    const unbindMagnets = bindMagnets()
    return () => {
      release()
      unbindMagnets()
      gsap.ticker.remove(raf)
      instance.destroy()
      lenis.current = null
    }
  }, [])

  // Chegada na página nova: volta ao topo, devolve o rodapé e apaga a linha.
  React.useEffect(() => {
    if (firstPage.current) {
      firstPage.current = false
      return
    }
    exit.current?.kill()
    exit.current = null
    lenis.current?.resize()
    if (lenis.current)
      lenis.current.scrollTo(0, { immediate: true, force: true })
    else window.scrollTo({ top: 0, behavior: "instant" })
    gsap.to("[data-footer]", {
      opacity: 1,
      y: 0,
      duration: reducedMotion() ? 0.2 : 0.8,
      clearProps: "transform,opacity",
    })
    gsap.to(bar.current, {
      opacity: 0,
      duration: 0.45,
      delay: 0.1,
      onComplete: () => void gsap.set(bar.current, { scaleX: 0 }),
    })
    document
      .querySelector<HTMLElement>("main h1")
      ?.focus({ preventScroll: true })
    const refresh = setTimeout(() => ScrollTrigger.refresh(), 60)
    return () => clearTimeout(refresh)
  }, [pathname])

  const toTop = React.useCallback(() => {
    if (lenis.current) lenis.current.scrollTo(0, { duration: 1.4 })
    else
      window.scrollTo({
        top: 0,
        behavior: reducedMotion() ? "instant" : "smooth",
      })
  }, [])

  const navigate = React.useCallback(
    (href: string) => {
      if (href === pathname) return toTop()
      const go = () => router.push(href, { scroll: false })
      const page = document.querySelector<HTMLElement>("main")
      if (!page || isLoading()) return go()
      exit.current?.kill()
      const tl = gsap.timeline({ onComplete: go })
      exit.current = tl
      if (reducedMotion()) {
        tl.to([page, "[data-footer]"], { opacity: 0, duration: 0.15 })
        return
      }
      gsap.killTweensOf(bar.current)
      gsap.fromTo(
        bar.current,
        { scaleX: 0, opacity: 1 },
        { scaleX: 1, duration: 0.6, ease: "expo.inOut" }
      )
      const words = page.querySelectorAll("h1 .word-in")
      if (window.scrollY < window.innerHeight * 0.6 && words.length) {
        tl.to(words, {
          yPercent: -135,
          duration: 0.48,
          ease: "power3.in",
          stagger: Math.min(0.028, 0.2 / words.length),
        }).to(
          "[data-intro-item], main > section:not(:first-child), [data-footer]",
          { opacity: 0, y: -20, duration: 0.38, ease: "power2.in" },
          0
        )
      } else {
        tl.to([page, "[data-footer]"], {
          opacity: 0,
          y: -16,
          duration: 0.42,
          ease: "power2.in",
        })
      }
    },
    [pathname, router, toTop]
  )

  const value = React.useMemo(() => ({ navigate, toTop }), [navigate, toTop])

  return (
    <Context.Provider value={value}>
      <Loader />
      {children}
      <div
        ref={bar}
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-60 h-0.5 origin-left scale-x-0 bg-primary"
      />
      <Cursor />
    </Context.Provider>
  )
}

export const useMotion = () => React.useContext(Context)

/** Link interno com a animação de troca de página. */
export function TransitionLink({
  href,
  onClick,
  ...props
}: React.ComponentProps<typeof Link> & { href: string }) {
  const { navigate } = useMotion()
  return (
    <Link
      href={href}
      onClick={(e) => {
        onClick?.(e)
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return
        e.preventDefault()
        navigate(href)
      }}
      {...props}
    />
  )
}

/** Elementos com data-magnetic se inclinam na direção do mouse. */
function bindMagnets() {
  let current: HTMLElement | null = null
  let offset = { x: 0, y: 0 }
  const release = () => {
    if (current)
      gsap.to(current, {
        "--mag-x": "0px",
        "--mag-y": "0px",
        duration: 0.9,
        ease: "elastic.out(1, 0.45)",
        overwrite: true,
      })
    current = null
    offset = { x: 0, y: 0 }
  }
  const move = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return
    const magnet = (e.target as Element).closest<HTMLElement>("[data-magnetic]")
    if (magnet !== current) {
      release()
      current = magnet
    }
    if (!magnet) return
    const box = magnet.getBoundingClientRect()
    const wide = box.width > 320
    const clamp = gsap.utils.clamp(wide ? -10 : -16, wide ? 10 : 16)
    const strength = wide ? 0.06 : 0.28
    const cx = box.left + box.width / 2 - offset.x
    const cy = box.top + box.height / 2 - offset.y
    offset = {
      x: clamp((e.clientX - cx) * strength),
      y: clamp((e.clientY - cy) * strength),
    }
    gsap.to(magnet, {
      "--mag-x": `${offset.x}px`,
      "--mag-y": `${offset.y}px`,
      duration: 0.6,
      ease: "power3.out",
      overwrite: true,
    })
  }
  document.addEventListener("pointermove", move, { passive: true })
  document.documentElement.addEventListener("mouseleave", release)
  return () => {
    document.removeEventListener("pointermove", move)
    document.documentElement.removeEventListener("mouseleave", release)
  }
}
