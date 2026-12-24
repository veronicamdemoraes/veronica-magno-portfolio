import type { Metadata } from "next"
import localFont from "next/font/local"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { COPY } from "@/content/site"
import { LOADER_SCRIPT } from "@/lib/motion/loader-state"
import { cn } from "@/lib/utils"

const archivo = localFont({
  src: "../fonts/Archivo.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
})

const bricolage = localFont({
  src: "../fonts/BricolageGrotesque.woff2",
  variable: "--font-bricolage",
  weight: "200 800",
  declarations: [{ prop: "font-stretch", value: "75% 100%" }],
})

const anton = localFont({
  src: "../fonts/Anton.woff2",
  variable: "--font-anton",
  weight: "400",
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
        archivo.variable,
        bricolage.variable,
        anton.variable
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
