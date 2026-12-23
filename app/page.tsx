import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function Page() {
  return (
    <main className="mx-auto flex min-h-svh max-w-3xl flex-col items-start justify-center gap-6 p-6">
      <h1 className="text-5xl font-semibold tracking-tight">Veronica Magno</h1>
      <p className="text-lg text-muted-foreground">
        Product designer. New portfolio in progress.
      </p>
      <Button
        size="lg"
        nativeButton={false}
        render={<Link href="/design-system" />}
      >
        Design system
        <ArrowRightIcon data-icon="inline-end" />
      </Button>
    </main>
  )
}
