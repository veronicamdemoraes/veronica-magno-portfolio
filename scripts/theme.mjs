#!/usr/bin/env node
// Troca o tema do site inteiro. Uso:
//   npm run theme                  lista os temas
//   npm run theme -- vero          aplica themes/vero.json
//   npm run theme -- caminho.css   aplica um CSS copiado do estúdio
//   npm run theme -- --save nome   guarda o tema atual em themes/nome.json
import fs from "node:fs"
import path from "node:path"

const root = process.cwd()
const cssFile = path.join(root, "app/globals.css")
const dir = path.join(root, "themes")
const KEYS = [
  "background", "foreground", "card", "card-foreground", "popover",
  "popover-foreground", "primary", "primary-foreground", "secondary",
  "secondary-foreground", "muted", "muted-foreground", "accent",
  "accent-foreground", "destructive", "border", "input", "ring", "emphasis",
  "emphasis-foreground", "band", "band-foreground", "band-card", "band-muted",
]
const VALUE = /^(#[0-9a-f]{3,8}|(oklch|rgb|rgba|hsl|hsla)\([\d.,%\s/a-z-]+\))$/i
const block = (css, sel) => {
  const start = css.search(new RegExp(`^\\s*${sel.replace(".", "\\.")}(,\\s*\\.light)?\\s*\\{`, "m"))
  if (start < 0) return null
  const open = css.indexOf("{", start)
  return { open: open + 1, close: css.indexOf("}", open) }
}
const vars = (css, sel) => {
  const b = block(css, sel)
  if (!b) return {}
  return Object.fromEntries(
    [...css.slice(b.open, b.close).matchAll(/--([\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()])
  )
}
const fromCss = (css) => {
  const light = vars(css, ":root")
  const dark = vars(css, ".dark")
  const pick = (o) => Object.fromEntries(KEYS.filter((k) => o[k]).map((k) => [k, o[k]]))
  return { radius: light.radius, light: pick(light), dark: pick(dark) }
}
const fail = (m) => { console.error(m); process.exit(1) }

const [arg, name] = process.argv.slice(2)
if (!arg) {
  for (const f of fs.readdirSync(dir)) console.log("-", f.replace(".json", ""))
  process.exit(0)
}
if (arg === "--save") {
  if (!/^[a-z0-9-]+$/.test(name ?? "")) fail("Dê um nome em minúsculas: npm run theme -- --save meu-tema")
  const t = fromCss(fs.readFileSync(cssFile, "utf8"))
  fs.writeFileSync(path.join(dir, `${name}.json`), JSON.stringify({ label: name, ...t }, null, 2) + "\n")
  console.log(`Tema atual guardado em themes/${name}.json`)
  process.exit(0)
}
const file = /\.(css|json)$/.test(arg) ? path.resolve(arg) : path.join(dir, `${arg}.json`)
if (!fs.existsSync(file)) fail(`Não achei o tema "${arg}".`)
const raw = fs.readFileSync(file, "utf8")
const theme = file.endsWith(".css") ? fromCss(raw) : JSON.parse(raw)

let css = fs.readFileSync(cssFile, "utf8")
let n = 0
for (const [sel, set] of [[":root", { ...theme.light, ...(theme.radius && { radius: theme.radius }) }], [".dark", theme.dark ?? {}]]) {
  const b = block(css, sel)
  let body = css.slice(b.open, b.close)
  for (const [k, v] of Object.entries(set)) {
    if (k !== "radius" && !KEYS.includes(k)) fail(`Token desconhecido: ${k}`)
    if (k === "radius" ? !/^[\d.]+(rem|px)$/.test(v) : !VALUE.test(v)) fail(`Valor inválido em --${k}: ${v}`)
    const re = new RegExp(`(--${k}:\\s*)[^;]+;`)
    if (!re.test(body)) fail(`--${k} não existe em ${sel}`)
    body = body.replace(re, (_, p) => `${p}${v};`)
    n++
  }
  css = css.slice(0, b.open) + body + css.slice(b.close)
}
if (!n) fail("Nenhum token encontrado nesse arquivo.")
fs.writeFileSync(cssFile, css)
console.log(`Tema aplicado: ${n} valores em app/globals.css`)
