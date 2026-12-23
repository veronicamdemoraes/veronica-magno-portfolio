"use client"

import * as React from "react"
import { useTheme } from "next-themes"

import { Studio } from "@/components/design-system/studio"

const noop = () => () => {}

export function StudioPage() {
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = React.useSyncExternalStore(
    noop,
    () => true,
    () => false
  )
  if (!mounted) return null
  return (
    <Studio
      mode={resolvedTheme === "dark" ? "dark" : "light"}
      onModeChange={setTheme}
    />
  )
}
