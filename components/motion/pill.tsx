import { asset } from "@/lib/asset"
import Image from "next/image"

import { Sparkle, VeroLogo } from "@/components/site/vero-logo"
import { cn } from "@/lib/utils"

const ORDER = ["logo", "topo", "ui", "portrait"] as const
export type PillName = (typeof ORDER)[number]

/** Pílula com imagem dentro dos títulos. No hover, a próxima sobe por dentro. */
export function Pill({ name }: { name: PillName }) {
  const next = ORDER[(ORDER.indexOf(name) + 1) % ORDER.length]
  return (
    <span className="pill" aria-hidden="true">
      <Face name={name} />
      <Face name={next} />
    </span>
  )
}

function Face({ name }: { name: PillName }) {
  if (name === "logo")
    return (
      <span className="pill-face bg-secondary">
        {/* TODO Veronica: foto provisória, de Jacky Zeng no Unsplash. Troque o arquivo. */}
        <Image
          src={asset("/photos/placeholder-perfil.jpg")}
          alt=""
          fill
          sizes="160px"
          className="photo object-cover"
        />
      </span>
    )
  if (name === "ui")
    return (
      <span className="pill-face bg-secondary">
        <span className="absolute top-[31%] left-[15%] h-[10%] w-[52%] rounded-full bg-foreground" />
        <span className="absolute top-[50%] left-[15%] h-[10%] w-[33%] rounded-full bg-muted-foreground/50" />
        <span className="absolute right-[11%] bottom-[17%] flex h-[25%] w-[28%] justify-end rounded-full bg-foreground p-[2.6%]">
          <span className="aspect-square h-full rounded-full bg-primary" />
        </span>
      </span>
    )
  return (
    <span className="pill-face dark bg-background text-foreground">
      {name === "topo" ? (
        <Sparkle className="w-[36%] text-primary" />
      ) : (
        <VeroLogo className={cn("w-[70%] -rotate-8")} />
      )}
    </span>
  )
}
