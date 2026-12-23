"use client"

import { useLanguage } from "@/components/site/language"

export function SkipLink() {
  const { t } = useLanguage()
  return (
    <a
      href="#content"
      className="fixed top-2 left-4 z-100 -translate-y-20 rounded-full bg-primary px-4 py-3 type-label text-primary-foreground focus:translate-y-0"
    >
      {t.skip}
    </a>
  )
}
