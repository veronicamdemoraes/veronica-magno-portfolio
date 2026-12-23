// Gera artifact/dist/index.html: a página /design-system num arquivo só.
import { execFileSync } from "node:child_process"
import fs from "node:fs"
import * as esbuild from "esbuild"

fs.mkdirSync("artifact/dist", { recursive: true })
execFileSync("npx", ["@tailwindcss/cli", "-i", "app/globals.css", "-o", "artifact/dist/app.css", "--minify"], { stdio: "inherit" })
const js = await esbuild.build({
  entryPoints: ["artifact/main.tsx"],
  bundle: true, minify: true, write: false, format: "iife", target: "es2022",
  jsx: "automatic", tsconfig: "tsconfig.json",
  define: { "process.env.NODE_ENV": '"production"' },
})
const css = fs.readFileSync("artifact/dist/app.css", "utf8")
const code = js.outputFiles[0].text.replace(/<\/script/gi, "<\\/script")
fs.writeFileSync("artifact/dist/index.html", `<!DOCTYPE html>
<html lang="pt-BR" class="antialiased font-sans">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Design system do portfólio</title>
<meta name="claude:search" content="Design system page for a personal portfolio built on shadcn/ui. A side panel edits colors and corner radius in light and dark mode, with contrast warnings and a copy button, while real shadcn components (buttons, cards, forms, menus, dialogs) update live. Also called theme editor, style guide or component library.">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400..700&family=Geist+Mono&display=swap">
<style>:root{--font-sans:Geist,system-ui,sans-serif;--font-mono:"Geist Mono",ui-monospace,monospace}</style>
<style>${css}</style>
</head>
<body><div id="root"></div><script>${code}</script></body>
</html>
`)
