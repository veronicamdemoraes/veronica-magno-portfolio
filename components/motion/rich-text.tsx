import * as React from "react"

import { cn } from "@/lib/utils"

/** Texto quebrado em palavras com máscara, prontas para animar.
 *  _trecho_ aparece na cor de ênfase. */
export function RichText({ text }: { text: string }) {
  const words = text.split(/(_.+?_)/).flatMap((part) => {
    const mark = /^_.+_$/.test(part)
    return part
      .replace(/^_|_$/g, "")
      .split(/(?=[ \u00a0])/)
      .map((word) => ({
        text: word.trim(),
        mark,
        glued: word.startsWith("\u00a0"),
      }))
      .filter((word) => word.text)
  })
  return words.map((word, i) => (
    <React.Fragment key={i}>
      {i > 0 && (word.glued ? "\u00a0" : " ")}
      <span className="word">
        <span className={cn("word-in", word.mark && "text-emphasis")}>
          {word.text}
        </span>
      </span>
    </React.Fragment>
  ))
}
