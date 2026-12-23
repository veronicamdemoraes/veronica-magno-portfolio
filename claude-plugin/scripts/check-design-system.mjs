#!/usr/bin/env node
// Procura estilos fora do design system. Uso: node check-design-system.mjs [pasta...]
import fs from "node:fs"
import path from "node:path"

const args = process.argv.slice(2)
const roots = args.length ? args : ["app", "components", "src"].filter((d) => fs.existsSync(d))
const PALETTE = "slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose"
const RULES = [
  [new RegExp(`\\b(?:bg|text|border|ring|fill|stroke|from|via|to|outline|decoration|shadow)-(?:${PALETTE})-\\d{2,3}\\b`, "g"), "cor fixa do Tailwind: use um token (bg-primary, text-muted-foreground...)"],
  [/\b(?:bg|text|border|ring|fill|stroke)-(?:white|black)\b/g, "branco/preto fixo: use bg-background, text-foreground..."],
  [/-\[(?:#[0-9a-f]{3,8}|(?:rgb|hsl|oklch)a?\([^\]]*\))\]/gi, "cor escrita à mão na classe: use um token"],
  [/(?:color|background|backgroundColor|borderColor|fill|stroke)\s*[:=]\s*["'{]*\s*#[0-9a-f]{3,8}\b/gi, "cor hexadecimal no código: use var(--token)"],
  [/\bspace-[xy]-\d/g, "space-x/space-y: use flex com gap-*"],
  [/<(?:button|input|textarea|select|hr)[\s>/]/g, "elemento HTML cru: use o componente de components/ui"],
]
const SKIP = /(^|\/)(node_modules|\.next|\.git|components\/ui)(\/|$)/
const files = []
const walk = (p) => {
  if (SKIP.test(p.split(path.sep).join("/"))) return
  const s = fs.statSync(p)
  if (s.isDirectory()) fs.readdirSync(p).forEach((f) => walk(path.join(p, f)))
  else if (/\.(tsx|jsx)$/.test(p)) files.push(p)
}
for (const r of roots) {
  if (!fs.existsSync(r)) { console.error(`Pasta não encontrada: ${r}`); process.exit(2) }
  walk(r)
}
if (!files.length) { console.error("Nenhum arquivo .tsx ou .jsx para conferir."); process.exit(2) }
let n = 0
for (const f of files) {
  fs.readFileSync(f, "utf8").split("\n").forEach((line, i, all) => {
    if (line.includes("ds-ignore") || all[i - 1]?.includes("ds-ignore")) return
    for (const [re, msg] of RULES)
      for (const m of line.matchAll(re)) { n++; console.log(`${f}:${i + 1}  ${m[0].trim()}  → ${msg}`) }
  })
}
console.log(n ? `\n${n} problema(s) em ${files.length} arquivo(s).` : `Tudo dentro do design system (${files.length} arquivos).`)
process.exit(n ? 1 : 0)
