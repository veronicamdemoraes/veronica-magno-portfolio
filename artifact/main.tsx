import * as React from "react"
import { createRoot } from "react-dom/client"

import { Studio } from "@/components/design-system/studio"
import type { Mode } from "@/lib/theme"

function initial(): Mode {
  const set = document.documentElement.dataset.theme
  if (set === "dark" || set === "light") return set
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

function App() {
  const [mode, setMode] = React.useState<Mode>(initial)
  React.useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", mode === "dark")
    document.documentElement.style.colorScheme = mode
  }, [mode])
  return <Studio mode={mode} onModeChange={setMode} />
}

createRoot(document.getElementById("root")!).render(<App />)
