"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"

/** O site abre sempre no claro. O modo escuro é ligado na página /design-system. */
export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      disableTransitionOnChange
      {...props}
    >
      {children}
    </NextThemesProvider>
  )
}
