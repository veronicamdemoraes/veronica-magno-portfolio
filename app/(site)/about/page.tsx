import type { Metadata } from "next"

import { AboutCards } from "@/components/site/about-cards"
import { Editorial } from "@/components/site/editorial"
import { PageShell } from "@/components/site/page-shell"
import { SkillsMap } from "@/components/site/skills-map"
import { COPY } from "@/content/site"

export const metadata: Metadata = { title: COPY.en.doc.about }

export default function AboutPage() {
  return (
    <PageShell page="about">
      <AboutCards />
      <Editorial />
      <SkillsMap />
    </PageShell>
  )
}
