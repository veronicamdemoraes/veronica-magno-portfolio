import type { Metadata } from "next"

import { StudioPage } from "@/components/design-system/studio-page"

export const metadata: Metadata = {
  title: "Design system",
  robots: { index: false },
}

export default function Page() {
  return <StudioPage />
}
