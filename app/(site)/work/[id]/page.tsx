import type { Metadata } from "next"

import { CasePage } from "@/components/site/case-page"
import { CASES } from "@/content/cases"
import { PROJECTS } from "@/content/projects"

type Props = { params: Promise<{ id: string }> }

export const dynamicParams = false

export const generateStaticParams = () =>
  Object.keys(CASES).map((id) => ({ id }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const project = PROJECTS.find((p) => p.id === id)!
  return {
    title: `${project.en.name} — Veronica Magno`,
    description: project.en.phrase,
  }
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params
  return <CasePage id={id} />
}
