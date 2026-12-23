"use client"

import * as React from "react"

import { SplitText } from "@/components/motion/split-text"
import { Topo } from "@/components/motion/topo"
import { useLanguage } from "@/components/site/language"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SKILLS } from "@/content/site"
import { gsap, useGSAP } from "@/lib/motion/gsap"
import { cn } from "@/lib/utils"

const NODES = [SKILLS.center, ...SKILLS.nodes]
const BY_ID = Object.fromEntries(NODES.map((n) => [n.id, n]))
const EDGES = [
  ...SKILLS.nodes.map((n) => [SKILLS.center.id, n.id]),
  ...SKILLS.edges,
]

export function SkillsMap() {
  const { t } = useLanguage()
  return (
    <section className="relative isolate overflow-clip px-gutter py-section">
      <Topo />
      <div className="mx-auto max-w-420">
        <p data-reveal className="type-label text-muted-foreground">
          {t.skills.label}
        </p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <SplitText text={t.skills.title} className="type-statement" />
          <p className="type-label text-muted-foreground">{t.skills.tag}</p>
        </div>
        <Diagram />
        <p className="mt-6 hidden type-label text-muted-foreground lg:block">
          {t.skills.hint}
        </p>
        <SkillGroups />
      </div>
    </section>
  )
}

function Diagram() {
  const ref = React.useRef<HTMLDivElement>(null)
  const [active, setActive] = React.useState<string | null>(null)
  const linked = new Set(
    EDGES.filter((edge) => active && edge.includes(active)).flat()
  )

  useGSAP(
    () => {
      const media = gsap.matchMedia()
      media.add(
        "(min-width: 64rem) and (prefers-reduced-motion: no-preference)",
        () => {
          const tl = gsap.timeline({
            delay: 0.25,
            scrollTrigger: {
              trigger: ref.current,
              start: "top 72%",
              once: true,
            },
            onComplete: () => {
              ref.current!.dataset.drawn = ""
            },
          })
          tl.from(
            ".skill-node",
            {
              opacity: 0,
              scale: 0.6,
              duration: 0.9,
              ease: "back.out(1.6)",
              stagger: 0.05,
              clearProps: "transform,opacity",
            },
            0
          )
          gsap.utils.toArray<SVGLineElement>("line").forEach((line, i) => {
            const x2 = Number(line.getAttribute("x1"))
            const y2 = Number(line.getAttribute("y1"))
            tl.from(
              line,
              { attr: { x2, y2 }, duration: 1.3, ease: "expo.inOut" },
              0.1 + i * 0.035
            )
          })
        }
      )
    },
    { scope: ref }
  )

  return (
    <div
      ref={ref}
      data-active={active ? "" : undefined}
      onPointerLeave={() => setActive(null)}
      onBlur={(e) =>
        !e.currentTarget.contains(e.relatedTarget) && setActive(null)
      }
      className="mt-12 hidden rounded-4xl border bg-background px-8 py-12 lg:block"
    >
      <div className="relative h-[clamp(28rem,38vw,36rem)]">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 size-full overflow-visible"
        >
          {EDGES.map(([a, b]) => {
            const lit = active === a || active === b
            return (
              <line
                key={a + b}
                x1={BY_ID[a].x}
                y1={BY_ID[a].y}
                x2={BY_ID[b].x}
                y2={BY_ID[b].y}
                vectorEffect="non-scaling-stroke"
                className={cn(
                  "stroke-muted-foreground/50 transition-[stroke,opacity]",
                  active && (lit ? "stroke-foreground" : "opacity-25")
                )}
              />
            )
          })}
        </svg>
        {NODES.map((node, i) => {
          const core = i === 0
          const lit = linked.has(node.id)
          return (
            <Button
              key={node.id}
              size={core ? "pill" : "pill-sm"}
              variant={
                active === node.id || (core && !active)
                  ? "inverse"
                  : lit
                    ? "default"
                    : "outline"
              }
              onPointerEnter={() => setActive(node.id)}
              onFocus={() => setActive(node.id)}
              onClick={() => setActive(node.id)}
              style={
                {
                  left: `${node.x}%`,
                  top: `${node.y}%`,
                  "--float": `${5 + (i % 4) * 0.9}s`,
                  "--float-delay": `${-i * 0.7}s`,
                } as React.CSSProperties
              }
              className={cn(
                "skill-node absolute",
                core && "z-1",
                active && !lit && active !== node.id && "opacity-50"
              )}
            >
              {node.label}
            </Button>
          )
        })}
      </div>
    </div>
  )
}

/** No celular e no tablet, o mapa vira uma lista por grupo. */
function SkillGroups() {
  const { t } = useLanguage()
  return (
    <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:hidden">
      <p className="w-fit rounded-full bg-foreground px-4 py-3 type-label text-background sm:col-span-2">
        {SKILLS.center.label}
      </p>
      {Object.entries(t.skills.groups).map(([group, title]) => (
        <div key={group} data-reveal className="flex flex-col gap-3">
          <h3 className="border-b pb-3 type-label text-muted-foreground">
            {title}
          </h3>
          <ul className="flex flex-wrap gap-2">
            {SKILLS.nodes
              .filter((node) => node.group === group)
              .map((node) => (
                <li key={node.id}>
                  <Badge
                    variant="outline"
                    className="h-9 bg-background px-4 type-label"
                  >
                    {node.label}
                  </Badge>
                </li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
