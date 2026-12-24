"use client"

import { About } from "@/components/site/about"
import { Footer } from "@/components/site/footer"
import { Hero } from "@/components/site/hero"
import { InterfaceShowcase } from "@/components/site/interface-showcase"
import { useLanguage } from "@/components/site/language"
import { ProjectList } from "@/components/site/project-list"
import { SiteMain } from "@/components/site/site-main"
import { SkillsMap } from "@/components/site/skills-map"

export function Home() {
  const { t } = useLanguage()
  return (
    <>
      <SiteMain title={t.doc.home}>
        <Hero />
        <InterfaceShowcase />
        <ProjectList />
        <About />
        <SkillsMap />
      </SiteMain>
      <Footer />
    </>
  )
}
