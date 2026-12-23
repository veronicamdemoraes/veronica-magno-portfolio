"use client"

import * as React from "react"

import { COPY, type Copy, type Lang } from "@/content/site"

const KEY = "vero-lang"
const Context = React.createContext<{
  lang: Lang
  t: Copy
  setLang: (lang: Lang) => void
} | null>(null)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = React.useState<Lang>("en")

  // Depois da montagem, para o servidor e o navegador renderizarem igual.
  React.useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (localStorage.getItem(KEY) === "pt") setLangState("pt")
    } catch {}
  }, [])

  React.useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en"
  }, [lang])

  const setLang = React.useCallback((next: Lang) => {
    setLangState(next)
    try {
      localStorage.setItem(KEY, next)
    } catch {}
  }, [])

  return (
    <Context.Provider value={{ lang, t: COPY[lang], setLang }}>
      {children}
    </Context.Provider>
  )
}

export function useLanguage() {
  const value = React.useContext(Context)
  if (!value) throw new Error("useLanguage precisa do LanguageProvider")
  return value
}
