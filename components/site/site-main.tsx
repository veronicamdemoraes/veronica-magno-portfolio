"use client"

import * as React from "react"

import { useReveals } from "@/lib/motion/use-reveals"

/** Conteúdo de uma página: título da aba e reveals no scroll. */
export function SiteMain({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  const ref = React.useRef<HTMLElement>(null)
  useReveals(ref)

  React.useEffect(() => {
    document.title = title
  }, [title])

  return (
    <main id="content" ref={ref} className="-mt-(--nav-top)">
      {children}
    </main>
  )
}
