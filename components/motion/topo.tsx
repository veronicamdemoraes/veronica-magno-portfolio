"use client"

import { asset } from "@/lib/asset"
import * as React from "react"

import { reducedMotion } from "@/lib/motion/gsap"

// As curvas são barbantes: o mouse ou o dedo arrasta as linhas perto dele,
// e uma mola amortecida leva cada ponto de volta ao lugar.
const STEP = 12
const RADIUS = 280
const PUSH = 0.13
const SPRING = 0.0045
const DAMPING = 0.86
const MAX_OFFSET = 48
const LINK = 0.05
const NS = "http://www.w3.org/2000/svg"

type Strand = {
  node: SVGPathElement
  base: Float32Array
  offset: Float32Array
  velocity: Float32Array
  box: [number, number, number, number]
  moving: boolean
}

const cache = new Map<string, Promise<number[][]>>()

function loadCurves(url: string) {
  let request = cache.get(url)
  if (!request) {
    request = fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(`Não carregou ${url}`)
        return r.text()
      })
      .then((svg) =>
        [...svg.matchAll(/\sd="([^"]+)"/g)]
          .map(([, d]) =>
            densify((d.match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number))
          )
          .filter((points) => points.length >= 4)
      )
    request.catch(() => cache.delete(url))
    cache.set(url, request)
  }
  return request
}

function densify(source: number[]) {
  const points: number[] = []
  for (let i = 0; i + 1 < source.length; i += 2) {
    const [x, y] = [source[i], source[i + 1]]
    if (points.length) {
      const px = points[points.length - 2]
      const py = points[points.length - 1]
      const steps = Math.ceil(Math.hypot(x - px, y - py) / STEP)
      for (let s = 1; s < steps; s++)
        points.push(px + ((x - px) * s) / steps, py + ((y - py) * s) / steps)
    }
    points.push(x, y)
  }
  return points
}

function pathOf({ base, offset }: Strand) {
  let d = "M"
  for (let i = 0; i < base.length; i += 2)
    d += `${i ? "L" : ""}${(base[i] + offset[i]).toFixed(1)} ${(base[i + 1] + offset[i + 1]).toFixed(1)}`
  return d
}

/** Fundo topográfico. Coloque dentro de um elemento "relative isolate overflow-clip". */
export function Topo({
  shape = "light",
  interactive = true,
}: {
  shape?: "light" | "dark"
  interactive?: boolean
}) {
  const url = asset(`/topo/topo-${shape}.svg`)
  const ref = React.useRef<SVGSVGElement>(null)
  const [ready, setReady] = React.useState(false)
  const id = React.useId()

  React.useEffect(() => {
    const svg = ref.current
    const area = svg?.parentElement?.parentElement
    if (!interactive || !svg || !area || reducedMotion()) return
    const group = svg.querySelector("g")!
    const glow = svg.querySelector("radialGradient")!
    let strands: Strand[] = []
    let frame = 0
    let last: [number, number] | null = null
    let alive = true

    loadCurves(url)
      .then((curves) => {
        if (!alive) return
        strands = curves.map((points) => {
          const xs = points.filter((_, i) => i % 2 === 0)
          const ys = points.filter((_, i) => i % 2 === 1)
          const strand: Strand = {
            node: document.createElementNS(NS, "path"),
            base: new Float32Array(points),
            offset: new Float32Array(points.length),
            velocity: new Float32Array(points.length),
            box: [
              Math.min(...xs) - RADIUS,
              Math.min(...ys) - RADIUS,
              Math.max(...xs) + RADIUS,
              Math.max(...ys) + RADIUS,
            ],
            moving: false,
          }
          strand.node.setAttribute("vector-effect", "non-scaling-stroke")
          strand.node.setAttribute("d", pathOf(strand))
          return strand
        })
        group.replaceChildren(...strands.map((s) => s.node))
        setReady(true)
      })
      .catch(() => {}) // sem as curvas, fica o fundo parado

    function tick() {
      frame = 0
      let any = false
      for (const strand of strands) {
        if (!strand.moving) continue
        const { offset, velocity } = strand
        let live = false
        for (let i = 0; i < offset.length; i++) {
          const pull =
            i > 1 && i < offset.length - 2
              ? (offset[i - 2] + offset[i + 2] - 2 * offset[i]) * LINK
              : 0
          velocity[i] = (velocity[i] - offset[i] * SPRING + pull) * DAMPING
          offset[i] += velocity[i]
          if (Math.abs(offset[i]) > MAX_OFFSET) {
            offset[i] = Math.sign(offset[i]) * MAX_OFFSET
            velocity[i] = 0
          }
          if (Math.abs(offset[i]) > 0.03 || Math.abs(velocity[i]) > 0.03)
            live = true
          else offset[i] = velocity[i] = 0
        }
        strand.node.setAttribute("d", pathOf(strand))
        strand.moving = live
        any ||= live
      }
      if (any) frame = requestAnimationFrame(tick)
    }

    function pluck(clientX: number, clientY: number) {
      const matrix = svg!.getScreenCTM()
      const [dx, dy] = last ? [clientX - last[0], clientY - last[1]] : [0, 0]
      last = [clientX, clientY]
      if (!matrix?.a) return
      const { x, y } = new DOMPoint(clientX, clientY).matrixTransform(
        matrix.inverse()
      )
      glow.setAttribute("cx", x.toFixed(1))
      glow.setAttribute("cy", y.toFixed(1))
      let [sx, sy] = [dx / matrix.a, dy / matrix.d]
      const length = Math.hypot(sx, sy)
      if (!length) return
      if (length > 30) {
        sx *= 30 / length
        sy *= 30 / length
      }
      for (const strand of strands) {
        const [x0, y0, x1, y1] = strand.box
        if (x < x0 || x > x1 || y < y0 || y > y1) continue
        const { base, offset, velocity } = strand
        for (let i = 0; i < base.length; i += 2) {
          const distance = Math.hypot(
            base[i] + offset[i] - x,
            base[i + 1] + offset[i + 1] - y
          )
          if (distance >= RADIUS) continue
          const force = (1 - distance / RADIUS) ** 2 * PUSH
          velocity[i] += sx * force
          velocity[i + 1] += sy * force
          strand.moving = true
        }
      }
      if (!frame) frame = requestAnimationFrame(tick)
    }

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "touch") pluck(e.clientX, e.clientY)
    }
    const onTouch = (e: TouchEvent) => {
      const touch = e.touches[0]
      if (touch) pluck(touch.clientX, touch.clientY)
    }
    const onLeave = () => {
      last = null
      glow.setAttribute("cx", "-9999")
      glow.setAttribute("cy", "-9999")
    }
    area.addEventListener("pointermove", onPointer, { passive: true })
    area.addEventListener("touchmove", onTouch, { passive: true })
    area.addEventListener("pointerleave", onLeave)
    area.addEventListener("touchend", onLeave)
    return () => {
      alive = false
      cancelAnimationFrame(frame)
      area.removeEventListener("pointermove", onPointer)
      area.removeEventListener("touchmove", onTouch)
      area.removeEventListener("pointerleave", onLeave)
      area.removeEventListener("touchend", onLeave)
    }
  }, [url, interactive])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10"
      style={{ "--topo-image": `url(${url})` } as React.CSSProperties}
    >
      <div
        className={`topo-still absolute inset-0 transition-opacity duration-600 ${ready ? "opacity-0" : "opacity-45"}`}
      />
      <svg
        ref={ref}
        viewBox="0 0 1600 1000"
        preserveAspectRatio="xMidYMid slice"
        className={`absolute inset-0 size-full transition-opacity duration-600 ${ready ? "opacity-70" : "opacity-0"}`}
      >
        <defs>
          <radialGradient
            id={id}
            gradientUnits="userSpaceOnUse"
            cx="-9999"
            cy="-9999"
            r="380"
          >
            <stop offset="0" stopColor="var(--topo)" />
            <stop offset="1" stopColor="var(--topo)" stopOpacity="0.45" />
          </radialGradient>
        </defs>
        <g
          fill="none"
          stroke={`url(#${id})`}
          strokeWidth="1.3"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}
