"use client"

import * as React from "react"

import { useLanguage } from "@/components/site/language"
import { EASE, gsap, reducedMotion, ScrollTrigger } from "@/lib/motion/gsap"
import { isLoading, playIntro } from "@/lib/motion/loader-state"
import { TOPO_PATHS } from "@/lib/motion/topo-paths"
import { wavePath } from "@/lib/motion/wave"
import { VERO_PARTS, VERO_VIEWBOX } from "@/lib/vero-logo"

declare global {
  interface Window {
    __veroMotion?: boolean
  }
}

const LEAVES = "962 257"
const STAR = "421 444"
const INNER_STAR = "1104 370"

/** Tela de loading: o logo VERO enche de líquido e voa até o cabeçalho.
 *  Aparece inteira na primeira visita da sessão e curta nas seguintes. */
export function Loader() {
  const { t } = useLanguage()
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
    const finish = () => {
      delete document.documentElement.dataset.loading
      try {
        sessionStorage.setItem("vero-intro", "1")
      } catch {}
      setShow(false)
      requestAnimationFrame(() => ScrollTrigger.refresh())
    }
    const ctx = gsap.context(() => {}, root)
    const stop = run(root, short, finish, ctx)
    // Se algo travar, a página é liberada mesmo assim.
    const failsafe = setTimeout(() => {
      stop()
      playIntro()
      finish()
    }, 6000)
    return () => {
      clearTimeout(failsafe)
      stop()
    }
  }, [show])

  return (
    <div
      id="loader"
      ref={ref}
      aria-hidden="true"
      className="dark fixed inset-0 z-90 text-foreground"
    >
      <div
        data-l="panel"
        className="absolute inset-0 overflow-hidden bg-background"
      >
        {show && (
          <>
            <svg
              viewBox="0 0 1600 1000"
              preserveAspectRatio="xMidYMid slice"
              className="absolute inset-0 size-full fill-none stroke-topo"
              strokeWidth="1.3"
              strokeLinejoin="round"
            >
              {TOPO_PATHS.map((d, i) => (
                <path key={i} data-l="line" pathLength={1} d={`M${d}`} />
              ))}
            </svg>
            <div
              data-l="meta"
              className="absolute inset-x-gutter top-9 flex justify-between gap-4 type-label text-muted-foreground"
            >
              <span>Veronica Magno — Portfolio ’27</span>
              <span className="flex items-center gap-2">
                <i className="size-2 rounded-full bg-primary" />
                {t.loader.status}
              </span>
            </div>
            <div
              data-l="meta"
              className="absolute inset-x-gutter bottom-6 flex items-end justify-between gap-4"
            >
              <p className="max-w-[22ch] pb-3 type-label text-muted-foreground">
                {t.loader.note}
              </p>
              <p
                data-l="counter"
                className="flex text-[clamp(4.5rem,2rem+13vw,15rem)] leading-[0.8] font-bold tracking-tighter tabular-nums"
              >
                <span data-l="count">000</span>
                <sup className="mt-[0.4em] ml-[0.2em] text-[0.22em] text-emphasis">
                  %
                </sup>
              </p>
            </div>
            <div
              data-l="bar"
              className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-primary"
            />
          </>
        )}
      </div>
      {show && (
        <div
          data-l="logo"
          className="absolute top-[46%] left-1/2 aspect-[1286/812] w-[min(78vw,46rem)] -translate-1/2 lg:w-[min(48vw,46rem)]"
        >
          <svg
            viewBox={VERO_VIEWBOX}
            className="size-full overflow-visible fill-current"
          >
            <defs>
              <clipPath id="loader-wave">
                <path data-l="wave" d={wavePath(860, 0, 0)} />
              </clipPath>
            </defs>
            <g data-l="base">
              <LogoParts />
            </g>
            <g
              data-l="fill"
              clipPath="url(#loader-wave)"
              className="fill-primary"
            >
              <LogoParts />
            </g>
            <path data-l="inner-star" d={VERO_PARTS.innerStar} />
          </svg>
        </div>
      )}
    </div>
  )
}

function LogoParts() {
  return (
    <>
      <path fillRule="evenodd" d={VERO_PARTS.body} />
      <path data-l="star" d={VERO_PARTS.star} />
      <path data-l="leaves" d={VERO_PARTS.leaves} />
    </>
  )
}

function run(
  root: HTMLElement,
  short: boolean,
  finish: () => void,
  ctx: gsap.Context
) {
  const all = (name: string) => [
    ...root.querySelectorAll<HTMLElement>(`[data-l="${name}"]`),
  ]
  const one = (name: string) => all(name)[0]
  const brand = document.querySelector<HTMLElement>("[data-brand-logo]")
  const wave = one("wave")
  let stopped = false
  let loaded = false
  const pageLoad = new Promise<void>((done) => {
    if (document.readyState === "complete") done()
    else window.addEventListener("load", () => done(), { once: true })
  })
  Promise.all([document.fonts?.ready, pageLoad]).then(() => {
    loaded = true
  })

  if (brand) brand.style.opacity = "0"
  const showBrand = () => {
    if (brand) brand.style.opacity = ""
  }

  let tick = () => {}
  const stop = () => {
    stopped = true
    gsap.ticker.remove(tick)
    ctx.revert()
    showBrand()
  }

  if (reducedMotion()) {
    one("counter").style.display = "none"
    wave.setAttribute("d", wavePath(-40, 0, 0))
    const timer = setTimeout(() => {
      if (stopped) return
      playIntro()
      showBrand()
      ctx.add(() => {
        gsap.to(root, { opacity: 0, duration: 0.4, onComplete: finish })
      })
    }, 500)
    return () => {
      clearTimeout(timer)
      stop()
    }
  }

  const minimum = short ? 0.3 : 1.7
  const longest = short ? 0.9 : 2.2

  ctx.add(() => {
    if (!short) {
      gsap.set(all("line"), { strokeDasharray: 1, strokeDashoffset: 1 })
      gsap.to(all("line"), {
        strokeDashoffset: 0,
        duration: (i: number) => 2.2 + (i % 5) * 0.15,
        delay: (i: number) => (i * 0.037) % 0.6,
        ease: "power2.inOut",
      })
      gsap.from(one("base"), { opacity: 0, duration: 0.8, delay: 0.1 })
      gsap.set(all("leaves"), { scale: 0, svgOrigin: LEAVES })
    }
    gsap.set(one("inner-star"), { scale: 0, svgOrigin: INNER_STAR })
    gsap.from(all("meta"), {
      opacity: 0,
      y: 14,
      duration: 0.9,
      ease: EASE,
      stagger: 0.08,
      delay: short ? 0 : 0.15,
    })
  })

  const start = performance.now()
  const done = { leaves: short, star: short, inner: short, exit: false }
  let shown = 0
  const inOut = (x: number) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2)

  tick = () => {
    const elapsed = (performance.now() - start) / 1000
    const cap = loaded || elapsed > longest ? 1 : 0.86
    const target = Math.min(inOut(Math.min(elapsed / minimum, 1)), cap)
    shown += (target - shown) * (short ? 0.35 : 0.2)
    if (target - shown < 0.004) shown = target

    one("count").textContent = String(Math.round(shown * 100)).padStart(3, "0")
    one("bar").style.transform = `scaleX(${shown.toFixed(4)})`
    const amp = shown >= 1 ? 0 : 15 * (1 - shown * 0.6)
    wave.setAttribute("d", wavePath(795 - shown * 790, amp, elapsed * 3.4))

    ctx.add(() => {
      if (!done.leaves && shown > 0.8) {
        done.leaves = true
        gsap.to(all("leaves"), {
          scale: 1,
          duration: 1.1,
          ease: "back.out(2.2)",
          svgOrigin: LEAVES,
        })
      }
      if (!done.star && shown > 0.86) {
        done.star = true
        gsap.to(all("star"), {
          rotation: 180,
          duration: 1,
          ease: "expo.inOut",
          svgOrigin: STAR,
        })
        gsap.to(all("star"), {
          scale: 1.45,
          duration: 0.5,
          ease: "power2.out",
          yoyo: true,
          repeat: 1,
          svgOrigin: STAR,
        })
      }
      if (!done.inner && shown > 0.93) {
        done.inner = true
        gsap.to(one("inner-star"), {
          scale: 1.2,
          rotation: 45,
          duration: 0.42,
          ease: "power3.out",
          yoyo: true,
          repeat: 1,
          svgOrigin: INNER_STAR,
        })
      }
      if (shown >= 1 && !done.exit) {
        done.exit = true
        gsap.ticker.remove(tick)
        gsap.delayedCall(short ? 0.05 : 0.15, exit)
      }
    })
  }
  gsap.ticker.add(tick)

  function exit() {
    const duration = short ? 0.75 : 1.1
    const logo = one("logo")
    const from = logo.getBoundingClientRect()
    const to = brand?.getBoundingClientRect()
    const tl = gsap.timeline({ onComplete: finish })
    tl.to(
      all("meta"),
      { opacity: 0, y: -18, duration: 0.45, ease: "power2.in", stagger: 0.04 },
      0
    )
      .to(one("bar"), { opacity: 0, duration: 0.3 }, 0)
      .to(one("panel"), { yPercent: -100, duration, ease: "expo.inOut" }, 0.08)
      .call(playIntro, undefined, duration * 0.42)
    if (brand && to?.width) {
      tl.to(
        logo,
        {
          x: to.left + to.width / 2 - (from.left + from.width / 2),
          y: to.top + to.height / 2 - (from.top + from.height / 2),
          scale: to.width / from.width,
          duration,
          ease: "expo.inOut",
        },
        0
      )
        .to(
          logo,
          {
            color: getComputedStyle(brand).color,
            duration: duration * 0.55,
            ease: "power2.inOut",
          },
          duration * 0.3
        )
        .to(
          one("fill"),
          { opacity: 0, duration: duration * 0.5, ease: "power2.inOut" },
          duration * 0.25
        )
        .call(showBrand, undefined, duration)
    } else {
      tl.to(logo, { opacity: 0, y: -40, duration: duration * 0.6 }, 0)
    }
  }

  return stop
}
