"use client"

import * as React from "react"
import {
  ArrowUpRightIcon,
  BookSearchIcon,
  BookTypeIcon,
  EyeIcon,
  FileDatabaseIcon,
  LayersIcon,
  LayoutDashboardIcon,
  PlusIcon,
  RouteIcon,
  SparkleIcon,
  SquareDashedSearchIcon,
  TargetIcon,
  WallpaperIcon,
  WorkflowIcon,
  type LucideIcon,
} from "lucide-react"

import { TransitionLink } from "@/components/motion/motion-provider"
import { SplitText } from "@/components/motion/split-text"
import { useLanguage } from "@/components/site/language"
import { LinkButton } from "@/components/site/link-button"
import { ProjectPreview } from "@/components/site/project-previews"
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
import { asset } from "@/lib/asset"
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
  eye: EyeIcon,
  fileDatabase: FileDatabaseIcon,
  layers: LayersIcon,
  layoutDashboard: LayoutDashboardIcon,
  route: RouteIcon,
  sparkles: SparkleIcon,
  squareDashedSearch: SquareDashedSearchIcon,
  target: TargetIcon,
  wallpaper: WallpaperIcon,
  workflow: WorkflowIcon,
}

type Filter = "all" | ProjectTag
const FILTERS: Filter[] = ["all", "ai", "saas", "fintech", "ds", "docs", "web"]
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
      id="work"
      data-band="band"
      className="band bg-background px-gutter py-section text-foreground"
    >
      <div className="mx-auto max-w-420">
        <SplitText
          tabIndex={-1}
          text={t.work.title}
          className="type-statement outline-none"
        />
        <p
          data-reveal
          className="mt-6 mb-12 max-w-216 text-lead leading-relaxed text-balance"
        >
          {t.work.sub}
        </p>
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
              className="group/filter h-11 gap-2 rounded-full border-input pr-2 pl-4 type-label text-xs hover:border-foreground hover:bg-transparent aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
            >
              {t.filters[name]}
              <Badge
                variant="secondary"
                className="size-7 rounded-full group-aria-pressed/filter:bg-primary-foreground group-aria-pressed/filter:text-primary"
              >
                {filtered(name).length}
              </Badge>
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
                className="grid grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 py-6 hover:no-underline md:grid-cols-[3rem_minmax(0,1fr)_14rem_auto] md:gap-x-6 lg:grid-cols-[4rem_minmax(0,1fr)_15rem_5rem_auto] lg:py-8 xl:grid-cols-[5rem_minmax(0,1fr)_17rem_6rem_auto]"
                icon={
                  <span className="col-start-3 row-start-1 grid size-11 place-items-center rounded-full border border-muted-foreground transition-[rotate,background-color,color] duration-600 ease-brand group-aria-expanded/accordion-trigger:rotate-45 group-aria-expanded/accordion-trigger:border-primary group-aria-expanded/accordion-trigger:bg-primary group-aria-expanded/accordion-trigger:text-primary-foreground max-md:row-span-2 md:col-start-4 lg:col-start-5">
                    <PlusIcon className="size-5" />
                  </span>
                }
              >
                <span
                  aria-hidden="true"
                  className="self-start pt-1 type-label text-emphasis"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="type-title wrap-anywhere transition-colors group-hover/accordion-trigger:text-primary max-sm:text-[1.1875rem]">
                  {project.name}
                </span>
                <span className="type-label text-muted-foreground max-md:col-start-2 max-md:row-start-2">
                  {project[lang].keywords.join(" · ")}
                </span>
                <span className="hidden type-label text-muted-foreground lg:block">
                  {project.year}
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-px pt-2 pb-16 text-base [&_p:not(:last-child)]:mb-0">
                <ProjectPanel project={project} />
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <p className="mt-6 type-label text-muted-foreground">{t.work.note}</p>
      </div>
    </section>
  )
}

/** O projeto aberto: prévia e texto. Sem página própria, mostra os quatro destaques. */
function ProjectPanel({ project }: { project: Project }) {
  const { lang, t } = useLanguage()
  const text = project[lang]
  const href = `/work/${project.id}`
  const ref = React.useRef<HTMLDivElement>(null)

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

  const info = (
    <Card data-part size="lg" variant="glass">
      <CardContent className="flex flex-1 flex-col gap-5">
        <p>{text.summary}</p>
        <dl className="flex flex-col gap-5">
          {text.facts.map((fact) => (
            <div key={fact.label} className="flex flex-col gap-1">
              <dt className="type-label text-muted-foreground">{fact.label}</dt>
              <dd>{fact.text}</dd>
            </div>
          ))}
        </dl>
        {"video" in project && (
          <LinkButton
            href={href}
            size="pill-sm"
            className="roll mt-auto self-start text-primary-foreground! no-underline!"
          >
            <span className="roll-text">
              {t.work.more}
              <span className="sr-only"> — {project.name}</span>
            </span>
            <ArrowUpRightIcon data-icon="inline-end" />
          </LinkButton>
        )}
      </CardContent>
    </Card>
  )

  if ("video" in project)
    return (
      <div
        ref={ref}
        className="grid gap-4 [--media:clamp(18rem,calc(100svh-15rem),42rem)] min-[60rem]:grid-cols-[auto_minmax(18rem,1fr)]"
      >
        <TransitionLink
          href={href}
          tabIndex={-1}
          aria-hidden="true"
          data-part
          data-cursor={t.work.more}
          className="relative block aspect-square overflow-hidden rounded-4xl min-[60rem]:h-full min-[60rem]:min-h-(--media) min-[60rem]:w-(--media)"
        >
          <video
            src={asset(project.video)}
            poster={asset(project.poster)}
            className="pointer-events-none absolute inset-0 size-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            disablePictureInPicture
          />
        </TransitionLink>
        {info}
      </div>
    )

  return (
    <div ref={ref} className="grid gap-4">
      <div className="grid gap-4 min-[60rem]:grid-cols-[7fr_5fr]">
        <div
          data-part
          className="flex flex-col gap-4 rounded-4xl bg-foreground p-4 text-background lg:p-6"
        >
          <ProjectPreview name={project.preview} />
          <div className="light flex flex-wrap items-baseline gap-x-6 gap-y-2 border-t border-input px-2 pt-3 text-foreground">
            <span className="mr-auto text-lead font-semibold">
              {project.short}
            </span>
            <span className="type-label text-muted-foreground">
              {project.tags.map((tag) => t.filters[tag]).join(" · ")}
            </span>
            <span className="type-label text-muted-foreground">
              {t.work.year}: {project.year}
            </span>
          </div>
        </div>
        {info}
      </div>
      <ol
        aria-label={t.work.highlights}
        className="grid gap-3 sm:grid-cols-2 min-[60rem]:grid-cols-4"
      >
        {text.highlights.map((item, i) => {
          const Icon = ICONS[project.highlightIcons[i]]
          return (
            <li
              key={i}
              data-part
              className="group/highlight flex flex-col gap-18 rounded-2xl bg-card p-6 text-card-foreground ring-1 ring-foreground/7 transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:ring-foreground/20 motion-reduce:hover:translate-y-0 lg:py-8"
            >
              <Icon className="size-6 text-muted-foreground transition-[rotate,scale,color] duration-300 group-hover/highlight:scale-110 group-hover/highlight:-rotate-6 group-hover/highlight:text-foreground" />
              <div className="mt-auto flex flex-col gap-2">
                <h4 className="font-medium text-muted-foreground transition-colors group-hover/highlight:text-foreground">
                  {item.title}
                </h4>
                <p className="text-sm text-balance">{item.text}</p>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
