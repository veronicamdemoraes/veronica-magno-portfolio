import type { Metadata } from "next"

import { PageShell } from "@/components/site/page-shell"
import { ProjectList } from "@/components/site/project-list"
import { COPY } from "@/content/site"

export const metadata: Metadata = { title: COPY.en.doc.work }

export default function WorkPage() {
  return (
    <PageShell page="work">
      <ProjectList />
    </PageShell>
  )
}
