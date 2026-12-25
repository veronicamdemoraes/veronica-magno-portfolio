"use client"

import {
  ArrowUpRightIcon,
  MessagesSquareIcon,
  MousePointerClickIcon,
  RouteIcon,
} from "lucide-react"

import { SplitText } from "@/components/motion/split-text"
import { useLanguage } from "@/components/site/language"
import { LinkButton } from "@/components/site/link-button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { LINKS } from "@/content/site"
import { asset } from "@/lib/asset"

/** Tira de cabine: três poses, cada quadro com a sua altura e o seu enquadramento. */
const BOOTH = [
  ["booth-1", 268, "11% 50%"],
  ["booth-2", 708, "53% 50%"],
  ["booth-3", 446, "56% 50%"],
] as const

const PHILOSOPHY_ICONS = [MessagesSquareIcon, MousePointerClickIcon, RouteIcon]

export function About() {
  const { t } = useLanguage()
  const text = t.about
  return (
    <section
      id="about"
      data-band="dark"
      className="paper dark bg-background px-gutter py-section text-foreground"
    >
      <div className="mx-auto max-w-420">
        <SplitText
          tabIndex={-1}
          text={text.title}
          className="type-statement outline-none"
        />
        <div className="mt-12 grid gap-4 md:grid-cols-[auto_minmax(0,1fr)] xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] xl:grid-rows-[auto_auto_1fr_auto]">
          <Card
            data-reveal
            size="lg"
            variant="primary"
            className="md:col-start-2 xl:col-start-1"
          >
            <CardHeader>
              <h3 className="type-title">{text.hello}</h3>
            </CardHeader>
            <CardContent className="flex flex-col gap-6 leading-normal">
              {text.intro.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </CardContent>
          </Card>

          <figure
            data-reveal
            className="halftone relative flex aspect-[924/2250] w-64 flex-col gap-2 justify-self-center overflow-hidden rounded-md border bg-card px-2.5 md:col-start-1 md:row-span-2 md:row-start-1 md:aspect-auto md:w-70 xl:col-start-2 xl:row-span-4 xl:w-[clamp(18.5rem,22vw,20.5rem)]"
          >
            {BOOTH.map(([name, grow, position]) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={name}
                src={asset(`/photos/${name}.jpg`)}
                alt=""
                loading="lazy"
                style={{ flexGrow: grow, objectPosition: position }}
                className="h-0 min-h-0 w-full basis-0 rounded-xl object-cover contrast-107 grayscale first:rounded-t-none last:rounded-b-none"
              />
            ))}
          </figure>

          <Card
            data-reveal
            size="lg"
            variant="plain"
            className="md:col-start-2 xl:col-start-3 xl:row-span-2 xl:row-start-1"
          >
            <CardHeader>
              <h3 className="type-title">{text.backgroundTitle}</h3>
            </CardHeader>
            <CardContent className="flex flex-col gap-4 leading-relaxed text-foreground/80">
              {text.background.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </CardContent>
          </Card>

          <Card
            data-reveal
            size="lg"
            variant="plain"
            className="md:col-span-2 xl:col-span-1 xl:col-start-1 xl:row-span-3 xl:row-start-2"
          >
            <CardHeader>
              <h3 className="type-title">{text.journey}</h3>
            </CardHeader>
            <CardContent className="flex min-h-0 flex-1 flex-col gap-4">
              {/* ds-ignore: a lista rola por dentro e precisa receber o foco do teclado */}
              <ol
                tabIndex={0}
                aria-label={text.journey}
                data-lenis-prevent
                className="flex scrollbar-thin flex-col outline-none focus-visible:ring-2 focus-visible:ring-ring md:max-h-96 md:overflow-y-auto md:overscroll-contain md:pr-2 xl:max-h-none xl:min-h-60 xl:flex-[1_1_0]"
              >
                {t.journey.map((step, i) => (
                  <li key={i} className="flex flex-col gap-1 border-t py-4">
                    <span className="type-label text-muted-foreground">
                      {step.dates}
                    </span>
                    <span className="mt-1 font-semibold">{step.role}</span>
                    <span className="text-sm text-muted-foreground">
                      {step.org} · {step.place}
                    </span>
                  </li>
                ))}
              </ol>
              <LinkButton
                href={LINKS.resume}
                variant="inverse"
                size="pill-sm"
                className="roll mt-2 self-start hover:bg-foreground hover:text-background"
              >
                <span className="roll-text">{text.resume}</span>
                <ArrowUpRightIcon data-icon="inline-end" />
              </LinkButton>
              <Separator />
              <p className="flex items-center gap-2 type-label text-muted-foreground">
                <span className="size-2 rounded-full bg-primary" />
                {text.open}
              </p>
            </CardContent>
          </Card>

          <Card
            data-reveal
            size="lg"
            variant="plain"
            className="band gap-4 ring-0 md:col-span-2 xl:col-span-1 xl:col-start-3 xl:row-start-3 xl:[--card-spacing:--spacing(4)]!"
          >
            <CardHeader>
              <h3 className="p-2 pb-0 type-title">{text.philosophyTitle}</h3>
            </CardHeader>
            <CardContent className="flex-1">
              <ul className="grid h-full gap-2 md:grid-cols-3 md:grid-rows-[1fr_auto_auto]">
                {text.philosophy.map((item, i) => {
                  const Icon = PHILOSOPHY_ICONS[i]
                  return (
                    <li
                      key={i}
                      className="flex flex-col gap-2 rounded-2xl bg-card p-5 text-card-foreground ring-1 ring-foreground/7 md:row-span-3 md:grid md:grid-rows-subgrid md:p-6 xl:px-3.5 xl:py-4"
                    >
                      <Icon
                        aria-hidden="true"
                        strokeWidth={1.75}
                        className="mb-2 size-6 text-muted-foreground md:mb-8"
                      />
                      <h4 className="leading-tight font-medium text-muted-foreground">
                        {item.title}
                      </h4>
                      <p className="text-sm leading-normal">{item.text}</p>
                    </li>
                  )
                })}
              </ul>
            </CardContent>
          </Card>

          <a
            href="#contact"
            data-reveal
            className="group/cta rounded-4xl outline-none focus-visible:ring-3 focus-visible:ring-ring md:col-span-2 xl:col-span-1 xl:col-start-3 xl:row-start-4"
          >
            <div
              data-magnetic
              className="band-emphasis flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-4xl bg-background px-8 py-4 text-foreground transition-colors group-hover/cta:bg-primary group-hover/cta:text-primary-foreground"
            >
              <span className="type-title">{text.ctaTitle}</span>
              <span className="flex items-center gap-2 type-label">
                {text.ctaLabel}
                <ArrowUpRightIcon className="size-4 transition-transform group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
