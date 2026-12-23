"use client"

import { asset } from "@/lib/asset"
import { ArrowUpRightIcon } from "lucide-react"
import Image from "next/image"

import { RichText } from "@/components/motion/rich-text"
import { useLanguage } from "@/components/site/language"
import { LinkButton } from "@/components/site/link-button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { COURSES, LINKS } from "@/content/site"

export function AboutCards() {
  const { t } = useLanguage()
  return (
    <section
      aria-label={t.about.heading}
      className="bg-secondary px-gutter pt-16 pb-section"
    >
      <div className="mx-auto grid max-w-420 gap-4 md:grid-cols-2 lg:grid-cols-[1fr_1fr_0.95fr] lg:grid-rows-[auto_auto]">
        <Card data-reveal size="lg" variant="plain">
          <CardHeader>
            <p className="type-label text-muted-foreground">
              {t.about.cardLabel}
            </p>
            <h2 className="mt-4 type-title">
              <RichText text={t.about.cardTitle} />
            </h2>
          </CardHeader>
          <CardContent className="mt-auto flex flex-col gap-3">
            <h3 className="type-label text-muted-foreground">
              {t.about.courses}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {COURSES.map((course) => (
                <li
                  key={course.title}
                  className="flex flex-wrap items-baseline gap-x-2 rounded-3xl bg-secondary px-3 py-2 text-sm leading-tight font-semibold text-secondary-foreground"
                >
                  {course.title}
                  {course.school && (
                    <span className="font-mono text-xs font-normal text-muted-foreground uppercase">
                      {course.school}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* TODO Veronica: foto provisória, de Jacky Zeng no Unsplash. Troque o arquivo. */}
        <figure
          data-reveal
          data-portrait
          className="relative min-h-72 overflow-hidden rounded-4xl bg-foreground"
        >
          <Image
            src={asset("/photos/perfil-editorial.jpg")}
            alt=""
            fill
            sizes="(min-width: 64rem) 34vw, (min-width: 48rem) 50vw, 100vw"
            className="photo object-cover object-[50%_35%]"
          />
        </figure>

        <Card
          data-reveal
          size="lg"
          variant="plain"
          className="max-lg:md:col-span-2 lg:col-start-3 lg:row-span-2 lg:row-start-1"
        >
          <CardHeader>
            <h2 className="type-title">{t.about.journey}</h2>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col gap-6">
            <ol className="flex flex-col">
              {t.journey.map((step, i) => (
                <li
                  key={i}
                  className="flex flex-col gap-1 border-t py-4 first:border-foreground/20"
                >
                  {step.dates && (
                    <span className="type-label text-muted-foreground">
                      {step.dates}
                    </span>
                  )}
                  <span className="font-semibold">{step.role}</span>
                  <span className="text-sm text-muted-foreground">
                    {step.org} · {step.place}
                  </span>
                </li>
              ))}
            </ol>
            <LinkButton
              href={LINKS.resume}
              data-magnetic
              variant="inverse"
              size="pill-sm"
              className="self-start"
            >
              {t.about.resume}
              <ArrowUpRightIcon data-icon="inline-end" />
            </LinkButton>
            <div className="mt-auto flex flex-col gap-3 type-label text-muted-foreground">
              <Separator />
              <p className="flex items-center gap-2">
                <Badge className="size-2.5 p-0 ring-2 ring-foreground" />
                {t.about.open}
              </p>
              <p>{t.about.base}</p>
            </div>
          </CardContent>
        </Card>

        <Card data-reveal size="lg" variant="plain" className="lg:min-h-68">
          <CardHeader>
            <h2 className="type-label text-muted-foreground">
              {t.about.bioLabel}
            </h2>
          </CardHeader>
          <CardContent className="mt-auto">
            <p className="text-lead">{t.about.bio}</p>
          </CardContent>
        </Card>

        <a
          href="#contact"
          data-reveal
          className="group/cta rounded-4xl outline-none focus-visible:ring-3 focus-visible:ring-ring"
        >
          <Card
            data-magnetic
            size="lg"
            variant="primary"
            className="h-full min-h-60"
          >
            <CardHeader>
              <span className="flex items-center gap-2 type-label">
                {t.about.ctaLabel}
                <ArrowUpRightIcon className="size-4 transition-transform group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
              </span>
            </CardHeader>
            <CardContent className="mt-auto type-statement">
              {t.about.ctaTitle}
            </CardContent>
          </Card>
        </a>
      </div>
    </section>
  )
}
