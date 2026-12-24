"use client"

import * as React from "react"

import { asset } from "@/lib/asset"

/** Endereços antigos do site levam para a seção nova. */
export function RedirectTo({ href }: { href: string }) {
  React.useEffect(() => {
    location.replace(asset(href))
  }, [href])
  return <main id="content" className="min-h-svh" />
}
