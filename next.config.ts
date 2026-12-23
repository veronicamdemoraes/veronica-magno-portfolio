import type { NextConfig } from "next"

// O site é exportado como arquivos estáticos para o GitHub Pages.
// O endereço pode ter o nome do repositório no meio; o deploy informa qual é.
const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  images: { unoptimized: true },
}

export default nextConfig
