import type { Metadata } from "next"
import { Geist_Mono } from "next/font/google"
import localFont from "next/font/local"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { COPY } from "@/content/site"
import { LOADER_SCRIPT } from "@/lib/motion/loader-state"
import { cn } from "@/lib/utils"

const mona = localFont({
  src: "../fonts/MonaSans.woff2",
  variable: "--font-mona",
  weight: "200 900",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
})

const brier = localFont({
  src: "../fonts/Brier-Bold.otf",
  variable: "--font-brier",
  weight: "700",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  title: COPY.en.doc.home,
  description:
    "Portfolio of Veronica Magno, lead product designer in B2B SaaS, design systems and AI agents.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "font-sans antialiased",
        mona.variable,
        brier.variable,
        geistMono.variable
      )}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: LOADER_SCRIPT }} />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
