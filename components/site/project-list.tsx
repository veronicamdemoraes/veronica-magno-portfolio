"use client"

import { asset } from "@/lib/asset"
import * as React from "react"
import {
  BookSearchIcon,
  BookTypeIcon,
  FileDatabaseIcon,
  LayoutDashboardIcon,
  PlusIcon,
  RouteIcon,
  SquareDashedSearchIcon,
  WallpaperIcon,
  WorkflowIcon,
  type LucideIcon,
} from "lucide-react"
import Image from "next/image"

import { Topo } from "@/components/motion/topo"
import { useLanguage } from "@/components/site/language"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  PROJECTS,
  type HighlightIcon,
  type Project,
  type ProjectTag,
} from "@/content/projects"
import {
  EASE,
  gsap,
  reducedMotion,
  ScrollTrigger,
  useGSAP,
} from "@/lib/motion/gsap"

const ICONS: Record<HighlightIcon, LucideIcon> = {
  bookSearch: BookSearchIcon,
  bookType: BookTypeIcon,
  fileDatabase: FileDatabaseIcon,
  layoutDashboard: LayoutDashboardIcon,
  route: RouteIcon,
  squareDashedSearch: SquareDashedSearchIcon,
  wallpaper: WallpaperIcon,
  workflow: WorkflowIcon,
}

type Filter = "all" | ProjectTag
const FILTERS: Filter[] = ["all", "fintech", "ds"]
const filtered = (filter: Filter) =>
  PROJECTS.filter((p) => filter === "all" || p.tags.includes(filter))

export function ProjectList() {
  const { lang, t } = useLanguage()
  const [filter, setFilter] = React.useState<Filter>("all")
  const [open, setOpen] = React.useState<string[]>([PROJECTS[0].id])
  const list = React.useRef<HTMLDivElement>(null)
  const firstFilter = React.useRef(true)
  const projects = filtered(filter)

  useGSAP(
    () => {
      if (firstFilter.current) {
        firstFilter.current = false
        return
      }
      ScrollTrigger.refresh()
      if (reducedMotion()) return
      gsap.from("[data-slot=accordion-item]", {
        opacity: 0,
        y: 22,
        duration: 0.8,
        ease: EASE,
        stagger: 0.05,
        clearProps: "transform,opacity",
      })
    },
    { scope: list, dependencies: [filter] }
  )

  return (
    <section
      data-band
      aria-label={t.work.sectionLabel}
      className="dark relative isolate overflow-clip bg-background px-gutter pt-16 pb-section text-foreground"
    >
      <Topo shape="dark" />
      <div className="mx-auto max-w-420">
        <ToggleGroup
          aria-label={t.work.filtersLabel}
          variant="outline"
          className="flex-wrap"
          value={[filter]}
          onValueChange={(v) => v[0] && setFilter(v[0] as Filter)}
        >
          {FILTERS.map((name) => (
            <ToggleGroupItem
              key={name}
              value={name}
              className="h-11 gap-2 rounded-full pr-2 pl-4 type-label text-xs aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
            >
              {t.filters[name]}
              <Badge variant="secondary">{filtered(name).length}</Badge>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <p aria-live="polite" className="mt-4 type-label text-muted-foreground">
          {projects.length === 1
            ? t.work.statusOne
            : t.work.status.replace("{n}", String(projects.length))}
        </p>
        <Accordion
          ref={list}
          multiple
          value={open}
          onValueChange={(value) => setOpen(value as string[])}
          onTransitionEnd={() => ScrollTrigger.refresh()}
          className="mt-8 border-y"
        >
          {projects.map((project, i) => (
            <AccordionItem key={project.id} value={project.id} data-reveal>
              <AccordionTrigger
                data-cursor={
                  open.includes(project.id) ? t.work.close : t.work.open
                }
                className="grid grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 py-6 hover:no-underline md:grid-cols-[3rem_minmax(0,1fr)_14rem_auto] md:gap-x-6 lg:grid-cols-[4rem_minmax(0,1fr)_15rem_5rem_auto] lg:py-8"
                icon={
                  <span className="col-start-3 row-start-1 grid size-11 place-items-center rounded-full border border-muted-foreground transition-[rotate,background-color,color] duration-600 ease-brand group-aria-expanded/accordion-trigger:rotate-45 group-aria-expanded/accordion-trigger:border-primary group-aria-expanded/accordion-trigger:bg-primary group-aria-expanded/accordion-trigger:text-primary-foreground max-md:row-span-2 md:col-start-4 lg:col-start-5">
                    <PlusIcon className="size-5" />
                  </span>
                }
              >
                <span className="self-start pt-1 type-label text-emphasis">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="type-title transition-colors group-hover/accordion-trigger:text-emphasis">
                  {project.name}
                </span>
                <span className="type-label text-muted-foreground max-md:col-start-2 max-md:row-start-2">
                  {project[lang].keywords.join(" · ")}
                </span>
                <span className="hidden type-label text-muted-foreground lg:block">
                  {project.year}
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-px pt-2 pb-16 text-base">
                <ProjectCase project={project} />
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}

/** O case: vídeo do produto, texto e quatro destaques que abrem imagens. */
function ProjectCase({ project }: { project: Project }) {
  const { lang, t } = useLanguage()
  const text = project[lang]
  const ref = React.useRef<HTMLDivElement>(null)
  const [shown, setShown] = React.useState<number | null>(null)

  useGSAP(
    () => {
      if (reducedMotion()) return
      gsap.from("[data-part]", {
        opacity: 0,
        y: 34,
        duration: 1.05,
        ease: EASE,
        stagger: 0.06,
        delay: 0.12,
        clearProps: "transform,opacity",
      })
    },
    { scope: ref }
  )

  React.useEffect(() => {
    if (shown === null) return
    const close = (e: KeyboardEvent) => e.key === "Escape" && setShown(null)
    document.addEventListener("keydown", close)
    return () => document.removeEventListener("keydown", close)
  }, [shown])

  return (
    <div
      ref={ref}
      className="grid gap-3 [--media:clamp(18rem,calc(100svh-24rem),36rem)]"
    >
      <div className="grid gap-4 min-[60rem]:grid-cols-[auto_minmax(18rem,1fr)]">
        <div
          data-part
          className="relative aspect-square overflow-hidden rounded-4xl min-[60rem]:h-full min-[60rem]:min-h-(--media) min-[60rem]:w-(--media)"
        >
          <video
            src={asset(project.video)}
            poster={asset(project.poster)}
            aria-label={project.short}
            className="pointer-events-none absolute inset-0 size-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            disablePictureInPicture
          />
        </div>
        <Card data-part size="lg" variant="glass">
          <CardContent className="flex flex-col gap-5">
            <p>{text.summary}</p>
            <dl className="flex flex-col gap-5">
              {text.facts.map((fact) => (
                <div key={fact.label} className="flex flex-col gap-1">
                  <dt className="type-label text-muted-foreground">
                    {fact.label}
                  </dt>
                  <dd>{fact.text}</dd>
                </div>
              ))}
            </dl>
          </CardContent>
        </Card>
      </div>
      <ol
        aria-label={t.work.highlights}
        className="grid gap-3 sm:grid-cols-2 min-[60rem]:grid-cols-4"
      >
        {text.highlights.map((item, i) => {
          const Icon = ICONS[project.highlightIcons[i]]
          const on = shown === i
          return (
            <li
              key={i}
              data-part
              data-shown={on || undefined}
              className="highlight group/highlight relative isolate flex flex-col gap-8 overflow-hidden rounded-2xl bg-card p-5 text-card-foreground ring-1 ring-foreground/10 transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:ring-foreground/20 motion-reduce:hover:translate-y-0"
            >
              <Icon className="size-6 text-muted-foreground transition-[rotate,scale,color] duration-300 group-hover/highlight:scale-110 group-hover/highlight:-rotate-6 group-hover/highlight:text-foreground" />
              <div className="mt-auto flex flex-col gap-1">
                <h4 className="font-medium text-muted-foreground transition-colors group-hover/highlight:text-foreground">
                  {item.title}
                </h4>
                <p className="text-sm">{item.text}</p>
              </div>
              <Image
                src={asset(project.highlightImages[i])}
                alt={on ? item.title : ""}
                width={1200}
                height={900}
                sizes="(min-width: 60rem) 640px, 100vw"
                className="highlight-image"
              />
              {/* ds-ignore: área de clique invisível sobre o card inteiro */}
              <button
                type="button"
                aria-pressed={on}
                aria-label={`${t.work.viewImage}: ${item.title}`}
                data-cursor={on ? t.work.close : undefined}
                onClick={() => setShown(on ? null : i)}
                className="absolute inset-0 z-2 rounded-2xl outline-none focus-visible:ring-3 focus-visible:ring-ring"
              />
            </li>
          )
        })}
      </ol>
    </div>
  )
}
