"use client"

import * as React from "react"

import { finePointer, gsap, reducedMotion } from "@/lib/motion/gsap"

/** Cursor da marca. Um elemento com data-cursor="Texto" mostra esse texto no cursor. */
export function Cursor() {
  const ref = React.useRef<HTMLDivElement>(null)
  const label = React.useRef<HTMLSpanElement>(null)

  React.useEffect(() => {
    const cursor = ref.current!
    const html = document.documentElement
    if (!finePointer() || reducedMotion()) return
    const events = new AbortController()
    const options = { signal: events.signal, passive: true }
    html.dataset.cursor = ""
    const x = gsap.quickTo(cursor, "x", { duration: 0.18, ease: "power3" })
    const y = gsap.quickTo(cursor, "y", { duration: 0.18, ease: "power3" })
    let target: Element | null = null
    let first = true

    function read() {
      const labelled = target?.closest<HTMLElement>("[data-cursor]")
      const text = labelled === html ? undefined : labelled?.dataset.cursor
      cursor.classList.toggle("dark", !!target?.closest(".dark, .band"))
      if (text) label.current!.textContent = text
      cursor.dataset.state = text
        ? "label"
        : target?.closest("a, button, [role=button], label, .piece")
          ? "hover"
          : ""
    }

    document.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType !== "mouse") return
        if (first) gsap.set(cursor, { x: e.clientX, y: e.clientY })
        first = false
        x(e.clientX)
        y(e.clientY)
        cursor.dataset.visible = ""
      },
      options
    )
    document.addEventListener(
      "pointerover",
      (e) => {
        target = e.target as Element
        read()
      },
      options
    )
    document.addEventListener("click", () => setTimeout(read), options)
    document.addEventListener(
      "pointerdown",
      () => (cursor.dataset.down = ""),
      options
    )
    document.addEventListener(
      "pointerup",
      () => delete cursor.dataset.down,
      options
    )
    html.addEventListener(
      "mouseleave",
      () => delete cursor.dataset.visible,
      options
    )
    return () => {
      events.abort()
      delete html.dataset.cursor
      gsap.killTweensOf(cursor)
    }
  }, [])

  return (
    <div ref={ref} className="cursor" aria-hidden="true">
      <span className="cursor-ring" />
      <span className="cursor-dot" />
      <span ref={label} className="cursor-label type-label" />
    </div>
  )
}
