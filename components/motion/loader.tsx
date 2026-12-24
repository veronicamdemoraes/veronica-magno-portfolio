"use client"

import * as React from "react"

import { gsap, reducedMotion, ScrollTrigger } from "@/lib/motion/gsap"
import { isLoading, playIntro } from "@/lib/motion/loader-state"

declare global {
  interface Window {
    __veroMotion?: boolean
  }
}

/** Contorno do asterisco de cinco pontas. */
function asterisk(cx: number, cy: number, radius: number, rotation: number) {
  if (radius <= 0.05) return ""
  const half = radius * 0.2434
  const notch = half / Math.sin(Math.PI / 5)
  const points: string[] = []
  for (let i = 0; i < 5; i++) {
    const angle = ((rotation - 90 + i * 72) * Math.PI) / 180
    const [x, y] = [Math.cos(angle), Math.sin(angle)]
    const inner = angle + Math.PI / 5
    for (const [dx, dy] of [
      [x * radius + y * half, y * radius - x * half],
      [x * radius - y * half, y * radius + x * half],
      [Math.cos(inner) * notch, Math.sin(inner) * notch],
    ])
      points.push(`${(cx + dx).toFixed(2)} ${(cy + dy).toFixed(2)}`)
  }
  return `M${points.join("L")}Z`
}

/** Tela de loading: o asterisco da marca gira e se abre como janela para o site.
 *  Aparece inteira na primeira visita da sessão e curta nas seguintes. */
export function Loader() {
  const ref = React.useRef<HTMLDivElement>(null)
  const [show, setShow] = React.useState(false)

  React.useEffect(() => {
    window.__veroMotion = true
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (isLoading()) setShow(true)
  }, [])

  React.useEffect(() => {
    const root = ref.current
    if (!show || !root) return
    const short = document.documentElement.dataset.loading === "short"
    let opened = false
    const reveal = () => {
      if (opened) return
      opened = true
      delete document.documentElement.dataset.loading
      root.style.display = "block"
      playIntro()
    }
    const finish = () => {
      reveal()
      root.style.display = ""
      try {
        sessionStorage.setItem("vero-intro", "1")
      } catch {}
      setShow(false)
      requestAnimationFrame(() => ScrollTrigger.refresh())
    }
    const ctx = gsap.context(() => run(root, short, reveal, finish), root)
    // Se algo travar, a página é liberada mesmo assim.
    const failsafe = setTimeout(finish, 6000)
    return () => {
      clearTimeout(failsafe)
      ctx.revert()
    }
  }, [show])

  return (
    <div
      id="loader"
      ref={ref}
      aria-hidden="true"
      className="dark fixed inset-0 z-90"
    >
      {show ? (
        <svg className="size-full">
          <path className="fill-background" fillRule="evenodd" />
          <path className="fill-emphasis" fillRule="evenodd" />
        </svg>
      ) : (
        <div className="size-full bg-background" />
      )}
    </div>
  )
}

function run(
  root: HTMLElement,
  short: boolean,
  reveal: () => void,
  finish: () => void
) {
  const [panel, mark] = root.querySelectorAll("path")
  const size = Math.max(30, Math.min(52, window.innerWidth * 0.034))
  const shape = { radius: 0, hole: 0, rotation: 0 }
  const draw = () => {
    const { innerWidth: w, innerHeight: h } = window
    const hole = asterisk(w / 2, h / 2, shape.hole, shape.rotation)
    panel.setAttribute("d", `M-2 -2H${w + 2}V${h + 2}H-2Z${hole}`)
    mark.setAttribute(
      "d",
      asterisk(w / 2, h / 2, shape.radius, shape.rotation) + hole
    )
  }

  if (reducedMotion()) {
    shape.radius = size
    draw()
    gsap.delayedCall(0.4, reveal)
    gsap.to(root, { opacity: 0, delay: 0.4, duration: 0.4, onComplete: finish })
    return
  }

  let loaded = false
  const pageLoad = new Promise<void>((done) => {
    if (document.readyState === "complete") done()
    else window.addEventListener("load", () => done(), { once: true })
  })
  Promise.all([document.fonts.ready, pageLoad]).then(() => {
    loaded = true
  })

  const start = performance.now()
  const longest = short ? 0.9 : 2.4
  let steps = 0

  draw()
  gsap.to(shape, {
    radius: size,
    duration: short ? 0.25 : 0.5,
    ease: "back.out(2)",
    onUpdate: draw,
    onComplete: step,
  })

  // Gira uma ponta por vez enquanto a página carrega.
  function step() {
    const waited = (performance.now() - start) / 1000
    if (steps >= (short ? 1 : 2) && (loaded || waited > longest)) return open()
    steps++
    gsap.to(shape, {
      rotation: "+=72",
      duration: short ? 0.35 : 0.5,
      ease: "back.inOut(1.6)",
      onUpdate: draw,
      onComplete: step,
    })
  }

  function open() {
    // Raio em que até o vão entre as pontas passa do canto da tela.
    const full =
      (Math.hypot(window.innerWidth, window.innerHeight) / 2 / 0.4141) * 1.06
    const duration = short ? 0.8 : 1.05
    gsap
      .timeline({ onUpdate: draw, onComplete: finish })
      .to(shape, { radius: size * 0.72, duration: 0.2, ease: "power2.out" }, 0)
      .to(shape, { radius: full, duration, ease: "expo.in" }, 0.2)
      .to(shape, { rotation: "+=72", duration, ease: "power2.in" }, 0.2)
      .to(shape, { hole: full, duration, ease: "expo.in" }, 0.38)
      .call(reveal, undefined, 0.2 + duration * 0.62)
  }
}
