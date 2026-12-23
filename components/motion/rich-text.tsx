import * as React from "react"

import { Pill, type PillName } from "@/components/motion/pill"
import { cn } from "@/lib/utils"

type Token =
  | { kind: "word"; text: string; mark?: "strong" | "em" }
  | { kind: "pill"; name: PillName }
  | { kind: "break" }

/** Lê a marcação dos títulos: **destaque**, _ênfase_, {pill:nome} e | */
function tokenize(text: string): Token[] {
  const tokens: Token[] = []
  for (const part of text.split(/(\*\*.+?\*\*|_.+?_|\{pill:\w+\}|\|)/)) {
    if (part === "|") tokens.push({ kind: "break" })
    else if (part.startsWith("{pill:"))
      tokens.push({ kind: "pill", name: part.slice(6, -1) as PillName })
    else {
      const mark = part.startsWith("**")
        ? "strong"
        : /^_.+_$/.test(part)
          ? "em"
          : undefined
      const clean = part.replace(/^(\*\*|_)|(\*\*|_)$/g, "")
      for (const word of clean.split(/\s+/).filter(Boolean))
        tokens.push({ kind: "word", text: word, mark })
    }
  }
  return tokens
}

/** Texto quebrado em palavras com máscara, prontas para animar. */
export function RichText({ text }: { text: string }) {
  return tokenize(text).map((token, i) => {
    if (token.kind === "break")
      return <br key={i} className="hidden lg:inline" />
    const Tag = token.kind === "word" ? (token.mark ?? "span") : "span"
    return (
      <React.Fragment key={i}>
        <span className="word">
          <Tag
            className={cn(
              "word-in",
              token.kind === "word" && token.mark && "type-emphasis",
              token.kind === "word" &&
                token.mark === "strong" &&
                "text-emphasis"
            )}
          >
            {token.kind === "pill" ? <Pill name={token.name} /> : token.text}
          </Tag>
        </span>{" "}
      </React.Fragment>
    )
  })
}
