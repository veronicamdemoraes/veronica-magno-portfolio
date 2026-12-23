"use client"

import * as React from "react"

const format = new Intl.DateTimeFormat("en-GB", {
  timeZone: "America/Sao_Paulo",
  hour: "2-digit",
  minute: "2-digit",
})

const subscribe = (update: () => void) => {
  const timer = setInterval(update, 10_000)
  return () => clearInterval(timer)
}

/** Hora em Florianópolis. */
export function Clock() {
  const time = React.useSyncExternalStore(
    subscribe,
    () => format.format(new Date()),
    () => "--:--"
  )
  return <time>{time}</time>
}
