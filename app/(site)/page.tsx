import { InterfaceShowcase } from "@/components/site/interface-showcase"
import { PageShell } from "@/components/site/page-shell"

export default function HomePage() {
  return (
    <PageShell page="home">
      <InterfaceShowcase />
    </PageShell>
  )
}
