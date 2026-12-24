import type { Metadata } from "next"

import { CasePage } from "@/components/site/case-page"
import { CASES } from "@/content/projects"

type Props = { params: Promise<{ id: string }> }

export const dynamicParams = false

export const generateStaticParams = () => CASES.map(({ id }) => ({ id }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const project = CASES.find((p) => p.id === id)!
  return {
    title: `${project.name} — Veronica Magno`,
    description: project.en.phrase,
  }
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params
  return <CasePage id={id} />
}
