"use client"

import * as React from "react"
import { ArrowDownIcon, ArrowLeftIcon, ArrowUpRightIcon } from "lucide-react"

import { TransitionLink } from "@/components/motion/motion-provider"
import { CaseBlocks } from "@/components/site/case-blocks"
import { useLanguage } from "@/components/site/language"
import { LinkButton } from "@/components/site/link-button"
import { LoopVideo } from "@/components/site/loop-video"
import { SiteMain } from "@/components/site/site-main"
import { Button } from "@/components/ui/button"
import { CASES, type Case } from "@/content/cases"
import { PROJECTS } from "@/content/projects"
import { asset } from "@/lib/asset"
import { reducedMotion } from "@/lib/motion/gsap"
import { cn } from "@/lib/utils"

/** Página de um projeto: uma coluna sobre o preto, com as seções separadas por um fio. */
export function CasePage({ id }: { id: string }) {
  const { lang, t } = useLanguage()
  const { film, plain, [lang]: text } = CASES[id]
  const project = PROJECTS.find((p) => p.id === id)!
  const ref = React.useRef<HTMLDivElement>(null)
  const [active, setActive] = React.useState(0)

  React.useEffect(() => {
    const read = () => {
      const passed = [...ref.current!.querySelectorAll("section")].filter(
        (el) => el.getBoundingClientRect().top <= window.innerHeight * 0.45
      ).length
      setActive(Math.max(0, passed - 1))
    }
    read()
    window.addEventListener("scroll", read, { passive: true })
    return () => window.removeEventListener("scroll", read)
  }, [])

  function goTo(target: Element) {
    target.scrollIntoView({ behavior: reducedMotion() ? "instant" : "smooth" })
    target.querySelector("h2")?.focus({ preventScroll: true })
  }
  const goToSection = (i: number) =>
    goTo(ref.current!.querySelectorAll("section")[i])

  return (
    <SiteMain title={`${project[lang].name} — Veronica Magno`}>
      <div
        ref={ref}
        data-band="dark"
        className="paper dark bg-background text-foreground"
      >
        <nav
          aria-label={t.project.sections}
          className="fixed top-1/2 left-3 z-5 hidden -translate-y-1/2 min-[88rem]:block"
        >
          <ul>
            {text.sections.map((section, i) => (
              <li key={i}>
                <Button
                  variant="ghost"
                  aria-label={section.title}
                  aria-current={i === active ? "true" : undefined}
                  onClick={() => goToSection(i)}
                  className="group/rail h-6 w-13 justify-start p-0 hover:bg-transparent"
                >
                  <span className="h-0.5 w-3 rounded-full bg-muted-foreground/60 transition-[width,background-color] duration-300 ease-brand group-hover/rail:w-8 group-hover/rail:bg-foreground group-aria-current/rail:w-12 group-aria-current/rail:bg-emphasis" />
                </Button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mx-auto max-w-[71.375rem] px-gutter pt-[calc(var(--header-h)+var(--subnav-h)+1.25rem)] pb-12 lg:pt-[calc(var(--header-h)+3rem)] min-[76rem]:px-0">
          <TransitionLink
            href="/#work"
            className="group/back inline-flex min-h-11 items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeftIcon className="size-4.5 transition-transform group-hover/back:-translate-x-0.5" />
            {t.project.back}
          </TransitionLink>
          <p className="pt-5 text-xl leading-normal text-muted-foreground md:pt-10 md:text-2xl">
            {text.kicker}
          </p>
          <h1
            tabIndex={-1}
            className="light max-w-[21ch] bg-transparent pt-2 type-display text-[clamp(2.5rem,1.6rem+3.4vw,4.75rem)] leading-[0.94] tracking-[-0.015em] text-balance text-background normal-case outline-none"
          >
            {text.title}
          </h1>
          <ul className="flex flex-wrap gap-x-3 gap-y-1 pt-5 text-[0.8125rem] text-muted-foreground">
            {text.tags.map((tag) => (
              <li
                key={tag}
                className="not-first:before:mr-3 not-first:before:content-['·']"
              >
                {tag}
              </li>
            ))}
          </ul>
          {!plain && (
            <ul className="flex flex-wrap gap-2 pt-7 md:gap-x-4 md:gap-y-3">
              {text.sections.map((section, i) => (
                <li key={i}>
                  <Button
                    variant="line"
                    onClick={() => goToSection(i)}
                    className="h-11 rounded-full border-input px-4 text-[0.9375rem] font-normal md:px-5 md:text-base"
                  >
                    {section.title}
                  </Button>
                </li>
              ))}
            </ul>
          )}
          {film && <Film film={film} label={project[lang].short} />}
          <div
            className={cn(
              "grid gap-3 min-[60rem]:grid-cols-[1.137fr_1fr] min-[60rem]:gap-4",
              film ? "mt-4" : "mt-[clamp(2.5rem,1rem+5vw,5.5rem)]"
            )}
          >
            <div className="band flex flex-col justify-between gap-4 rounded-3xl bg-background p-4">
              <p className="dark rounded-2xl bg-background p-5 leading-normal whitespace-pre-line text-foreground">
                {text.intro}
              </p>
              <Button
                variant="line"
                onClick={() =>
                  goTo(document.getElementById("screens")!.closest("section")!)
                }
                className="dark h-11 self-end rounded-full bg-background px-5.5! text-[0.9375rem]"
              >
                {t.project.screens}
                <ArrowDownIcon data-icon="inline-end" />
              </Button>
            </div>
            <dl className="grid grid-cols-2 gap-3">
              {text.facts.map((fact, i) => (
                <div
                  key={fact.label}
                  className={cn(
                    "flex min-h-25 min-w-0 flex-col justify-end rounded-2xl border bg-card p-4 text-card-foreground md:px-5",
                    // Cinco fatos: o do meio, mais longo, ocupa a largura toda.
                    text.facts.length === 5 && i === 2 && "col-span-2"
                  )}
                >
                  <dt className="font-medium text-muted-foreground">
                    {fact.label}
                  </dt>
                  <dd className="mt-2 text-[0.9375rem] leading-normal">
                    {fact.text}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {text.sections.map((section, i) => (
          <section
            key={i}
            aria-labelledby={`section-${i}`}
            className="relative px-gutter pt-[clamp(4.5rem,2.5rem+6vw,10rem)] pb-[clamp(3.5rem,2rem+4vw,6rem)]"
          >
            <Thread dot />
            <div className="mx-auto max-w-[69.75rem]">
              <h2
                id={`section-${i}`}
                tabIndex={-1}
                className="light bg-transparent type-statement text-background outline-none"
              >
                {section.title}
              </h2>
              {section.intro && section.media && (
                <div className="grid gap-10 min-[60rem]:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] min-[60rem]:gap-[clamp(2.5rem,5vw,5rem)]">
                  <div>
                    <CaseBlocks blocks={section.intro} />
                  </div>
                  <SideMedia {...section.media} />
                </div>
              )}
              <div>
                <CaseBlocks blocks={section.blocks} />
              </div>
            </div>
          </section>
        ))}

        {!plain && (
          <div className="relative grid place-items-center px-gutter py-[clamp(4rem,2rem+5vw,7rem)]">
            <Thread />
            <LinkButton
              href="/#work"
              variant="line"
              className="h-11 rounded-full px-5.5! text-[0.9375rem]"
            >
              {t.project.all}
              <ArrowUpRightIcon data-icon="inline-end" />
            </LinkButton>
          </div>
        )}
      </div>
    </SiteMain>
  )
}

/** Fio que separa as seções. */
function Thread({ dot }: { dot?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="absolute inset-x-gutter top-0 h-px bg-linear-to-r from-transparent via-border via-8% to-transparent"
    >
      {dot && (
        <span className="absolute -top-px left-0 size-0.75 rounded-full bg-foreground min-[75rem]:left-[calc(50%-37.5rem)]" />
      )}
    </span>
  )
}

function SideMedia({ src, alt }: { src: string; alt: string }) {
  const className =
    "h-auto w-full max-w-130 rounded-3xl min-[60rem]:mt-[clamp(2rem,1rem+3vw,4.5rem)] min-[60rem]:justify-self-end"
  return src.endsWith(".mp4") ? (
    <LoopVideo
      src={src}
      width={720}
      height={900}
      aria-label={alt}
      className={className}
    />
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={asset(src)} alt={alt} loading="lazy" className={className} />
  )
}

/** Vídeo largo: a beirada desfocada do próprio filme preenche as laterais. */
function Film({
  film,
  label,
}: {
  film: NonNullable<Case["film"]>
  label: string
}) {
  const side = {
    backgroundImage: `url(${asset(film.poster)})`,
    backgroundSize: `calc(100% / ${film.edge}) 100%`,
  }
  return (
    <div className="relative mt-[clamp(2.5rem,1rem+5vw,5.5rem)] aspect-square overflow-hidden rounded-3xl bg-card md:aspect-video">
      <span
        aria-hidden="true"
        style={side}
        className="absolute -inset-y-[2%] left-0 w-[27%] -scale-x-100 bg-left bg-no-repeat blur-[10px]"
      />
      <span
        aria-hidden="true"
        style={side}
        className="absolute -inset-y-[2%] right-0 w-[27%] -scale-x-100 bg-right bg-no-repeat blur-[10px]"
      />
      <LoopVideo
        src={film.video}
        poster={asset(film.poster)}
        aria-label={label}
        className="absolute inset-0 size-full object-contain md:mask-[linear-gradient(90deg,transparent_21.9%,black_26%,black_74%,transparent_78.1%)]"
      />
    </div>
  )
}
