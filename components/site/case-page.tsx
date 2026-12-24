"use client"

import * as React from "react"
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"

import { TransitionLink } from "@/components/motion/motion-provider"
import { useLanguage } from "@/components/site/language"
import { LinkButton } from "@/components/site/link-button"
import { SiteMain } from "@/components/site/site-main"
import { Button } from "@/components/ui/button"
import { CASES } from "@/content/projects"
import { asset } from "@/lib/asset"
import { reducedMotion } from "@/lib/motion/gsap"
import { cn } from "@/lib/utils"

/** Página de um projeto: abertura preta, etapas no papel branco e o próximo em laranja. */
export function CasePage({ id }: { id: string }) {
  const { lang, t } = useLanguage()
  const index = CASES.findIndex((project) => project.id === id)
  const project = CASES[index]
  const next = CASES[(index + 1) % CASES.length]
  const text = project[lang]
  const [title, client] = project.name.split(" — ")
  const steps = React.useRef<HTMLOListElement>(null)
  const [active, setActive] = React.useState(0)

  React.useEffect(() => {
    const read = () => {
      const passed = [...steps.current!.children].filter(
        (step) => step.getBoundingClientRect().top <= window.innerHeight * 0.45
      ).length
      setActive(Math.max(0, passed - 1))
    }
    read()
    window.addEventListener("scroll", read, { passive: true })
    return () => window.removeEventListener("scroll", read)
  }, [])

  function goTo(i: number) {
    const step = steps.current!.children[i]
    step.scrollIntoView({ behavior: reducedMotion() ? "instant" : "smooth" })
    step.querySelector("h2")!.focus({ preventScroll: true })
  }

  const facts = [
    {
      label: t.project.summary,
      text: text.summary,
      look: "band sm:col-span-2",
    },
    ...text.facts.map((fact) => ({ ...fact, look: "sm:col-span-2" })),
    { label: t.work.year, text: project.year, look: "" },
    { label: t.project.type, text: text.keywords.join(", "), look: "" },
  ]

  return (
    <SiteMain title={`${project.name} — Veronica Magno`}>
      <section
        data-band="dark"
        className="paper dark bg-background px-gutter pt-[calc(var(--header-h)+var(--subnav-h)+2.5rem)] pb-section text-foreground lg:pt-[calc(var(--header-h)+3rem)]"
      >
        <div className="mx-auto max-w-420">
          <LinkButton
            href="/#work"
            variant="line"
            size="pill-sm"
            className="group/back"
          >
            <ArrowLeftIcon
              data-icon="inline-start"
              className="transition-transform group-hover/back:-translate-x-0.5"
            />
            {t.project.back}
          </LinkButton>
          {client && (
            <p className="mt-8 text-[1.0625rem] font-medium text-primary">
              {client}
            </p>
          )}
          <h1
            tabIndex={-1}
            className={cn(
              "light max-w-[12ch] type-display text-background outline-none",
              client ? "mt-3" : "mt-8"
            )}
          >
            {title}
          </h1>
          <p className="mt-8 max-w-[34ch] text-[clamp(1.125rem,1rem+0.5vw,1.5rem)] leading-tight text-balance">
            {text.phrase}
          </p>
          <div className="mt-16 grid gap-3 min-[60rem]:grid-cols-2">
            <video
              src={asset(project.video)}
              poster={asset(project.poster)}
              aria-label={project.short}
              className="aspect-square size-full min-w-0 rounded-4xl bg-card object-cover"
              autoPlay
              muted
              loop
              playsInline
              disablePictureInPicture
            />
            <dl className="grid min-w-0 gap-3 sm:grid-cols-2 min-[60rem]:grid-rows-[1fr_auto_auto]">
              {facts.map((fact, i) => (
                <div
                  key={fact.label}
                  className={cn(
                    "rounded-4xl p-6 text-foreground min-[60rem]:p-8",
                    i ? "bg-card" : "bg-background",
                    fact.look
                  )}
                >
                  <dt className="text-sm font-medium text-muted-foreground">
                    {fact.label}
                  </dt>
                  <dd className={cn("mt-2", !i && "text-lead leading-normal")}>
                    {fact.text}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section
        data-band="light"
        aria-label={t.project.process}
        className="light paper-white bg-background px-gutter py-section text-foreground"
      >
        <div className="mx-auto grid max-w-420 items-start gap-16 xl:grid-cols-[13rem_minmax(0,1fr)]">
          <ul className="flex flex-wrap gap-2 xl:sticky xl:top-26 xl:flex-col xl:gap-0">
            {text.highlights.map((step, i) => (
              <li key={i}>
                <Button
                  variant="line"
                  aria-current={i === active ? "true" : undefined}
                  onClick={() => goTo(i)}
                  className={cn(
                    "h-11 rounded-full border-input px-4 text-[0.9375rem] hover:border-foreground hover:bg-transparent hover:text-foreground",
                    "xl:gap-3 xl:border-0 xl:px-0 xl:text-muted-foreground xl:hover:text-foreground xl:aria-current:text-foreground",
                    "xl:before:size-2 xl:before:rounded-full xl:before:bg-input xl:before:transition-[scale,background-color] xl:aria-current:before:scale-135 xl:aria-current:before:bg-emphasis"
                  )}
                >
                  {step.title}
                </Button>
              </li>
            ))}
          </ul>
          <ol
            ref={steps}
            className="grid min-w-0 gap-[clamp(4.5rem,2rem+7vw,8.5rem)]"
          >
            {text.highlights.map((step, i) => (
              <li key={i} className="min-w-0 scroll-mt-24">
                <div className="grid gap-4 min-[60rem]:grid-cols-2 min-[60rem]:items-end min-[60rem]:gap-12">
                  <h2 tabIndex={-1} className="type-statement outline-none">
                    {step.title}
                  </h2>
                  <p className="max-w-[46ch] text-lead leading-normal text-foreground/80">
                    {step.text}
                  </p>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset(project.stepImages[i])}
                  alt={step.title}
                  loading="lazy"
                  className="rise mt-8 w-full rounded-4xl border bg-popover"
                />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        data-band="band-emphasis"
        className="paper band-emphasis bg-background text-primary-foreground"
      >
        <TransitionLink
          href={`/work/${next.id}`}
          className="group/next block px-gutter py-[clamp(3.5rem,2rem+6vw,7.5rem)] outline-none focus-visible:ring-3 focus-visible:ring-primary-foreground focus-visible:ring-inset"
        >
          <span className="mx-auto grid max-w-420 gap-3">
            <span className="text-[1.0625rem] font-semibold">
              {t.project.next}
            </span>
            <span className="flex items-center justify-between gap-6">
              <span className="type-display text-[calc(var(--text-display)*0.8)] text-balance">
                {next.name.split(" — ")[0]}
              </span>
              <ArrowRightIcon
                strokeWidth={2.2}
                className="size-[clamp(2.5rem,1rem+6vw,6.5rem)] shrink-0 transition-transform duration-500 ease-brand group-hover/next:translate-x-3"
              />
            </span>
          </span>
        </TransitionLink>
      </section>
    </SiteMain>
  )
}
