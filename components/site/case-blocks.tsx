import {
  ArrowRightIcon,
  LayoutDashboardIcon,
  PencilIcon,
  RouteIcon,
  SquareDashedSearchIcon,
  SquarePlusIcon,
  type LucideIcon,
} from "lucide-react"

import { LoopVideo } from "@/components/site/loop-video"
import type { CaseBlock, StepIcon } from "@/content/cases"
import { asset } from "@/lib/asset"
import { cn } from "@/lib/utils"

type Block<T extends CaseBlock["type"]> = Extract<CaseBlock, { type: T }>

const STEP_ICONS: Record<StepIcon, LucideIcon> = {
  pencil: PencilIcon,
  layoutDashboard: LayoutDashboardIcon,
  squareDashedSearch: SquareDashedSearchIcon,
  squarePlus: SquarePlusIcon,
  route: RouteIcon,
}

/** Espaço entre o título da seção e o primeiro bloco. */
const FIRST = "first:pt-[clamp(2rem,1rem+3vw,4.5rem)]"
const CARD = "min-w-0 rounded-3xl border bg-card text-card-foreground"
const SMALL = "text-[0.9375rem] leading-normal"
const SMALL_TITLE = "font-medium text-muted-foreground"

export function CaseBlocks({ blocks }: { blocks: CaseBlock[] }) {
  return blocks.map((block, i) => <OneBlock key={i} block={block} />)
}

function OneBlock({ block }: { block: CaseBlock }) {
  switch (block.type) {
    case "heading":
      return (
        <h3
          className={cn(
            "pt-[clamp(2rem,1rem+3vw,4.5rem)] text-lg leading-normal font-bold tracking-[0.01em] text-balance text-muted-foreground uppercase [p+&]:pt-[clamp(1.5rem,1rem+1vw,2rem)]",
            FIRST
          )}
        >
          {block.text}
        </h3>
      )
    case "text":
      return (
        <p
          className={cn(
            "max-w-[80ch] pt-4 text-lg leading-normal text-foreground/84",
            FIRST
          )}
        >
          {block.text}
        </p>
      )
    case "cards":
      return (
        <ul
          className={cn(
            "grid gap-3 pt-12 md:grid-cols-2",
            block.columns === 4
              ? "min-[60rem]:grid-cols-4"
              : "min-[60rem]:grid-cols-3",
            FIRST
          )}
        >
          {block.items.map((item) => (
            <li
              key={item.title}
              className={cn(CARD, "px-5 py-6 md:px-6.5 md:pt-10 md:pb-6.5")}
            >
              <h4 className={SMALL_TITLE}>{item.title}</h4>
              <p className={cn("mt-2", SMALL)}>{item.text}</p>
            </li>
          ))}
        </ul>
      )
    case "stats":
      return (
        <ul className="grid gap-3 pt-12 md:grid-cols-3">
          {block.items.map((item) => (
            <li
              key={item.label}
              className={cn(
                CARD,
                "group/stat px-5 py-6 md:px-6.5 md:pt-10 md:pb-6.5"
              )}
            >
              <p className="type-statement text-[3.75rem] leading-none normal-case group-first/stat:text-primary">
                {item.value}
              </p>
              <p className={cn("mt-2 text-muted-foreground", SMALL)}>
                {item.label}
              </p>
            </li>
          ))}
        </ul>
      )
    case "steps":
      return <Steps block={block} />
    case "screens":
      return <Screens block={block} />
    case "compare":
      return <Compare block={block} />
    case "agents":
      return <Agents block={block} />
    case "flow":
      return <Flow block={block} />
  }
}

function Steps({ block }: { block: Block<"steps"> }) {
  return (
    <ol className="grid gap-3 pt-6 sm:grid-cols-2 min-[60rem]:grid-cols-6">
      {block.items.map((item, i) => {
        const Icon = STEP_ICONS[item.icon]
        return (
          <li
            key={item.title}
            className={cn(
              CARD,
              "flex flex-col gap-1.5 rounded-2xl p-4.5",
              // Cinco etapas: três em cima e duas embaixo, na largura toda.
              i < 3
                ? "min-[60rem]:col-span-2!"
                : "max-[60rem]:sm:last:col-span-2 min-[60rem]:col-span-3!"
            )}
          >
            <Icon
              aria-hidden="true"
              className="mb-3.5 size-5 text-muted-foreground"
            />
            <h4 className={cn("text-[0.9375rem] leading-tight", SMALL_TITLE)}>
              {item.title}
            </h4>
            <p className="text-sm leading-normal">{item.text}</p>
          </li>
        )
      })}
    </ol>
  )
}

function Screens({ block }: { block: Block<"screens"> }) {
  return (
    <ul
      id="screens"
      className={cn("grid scroll-mt-24 gap-3 pt-12 md:grid-cols-2", FIRST)}
    >
      {block.items.map(({ title, text, media }) => (
        <li
          key={title}
          className={cn(CARD, "overflow-hidden md:last:odd:col-span-2")}
        >
          {media && (
            <div
              className={cn(
                "border-b bg-background *:size-full *:object-cover",
                block.wide
                  ? "aspect-video"
                  : "h-[clamp(15rem,9rem+21vw,28.75rem)]"
              )}
            >
              {media.endsWith(".mp4") ? (
                <LoopVideo src={media} aria-label={title} />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={asset(media)} alt={title} loading="lazy" />
              )}
            </div>
          )}
          <div className="px-5 py-6 md:p-6.5">
            <h4 className={SMALL_TITLE}>{title}</h4>
            <p className={cn("mt-2", SMALL)}>{text}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

function AgentImage({ name, className }: { name: string; className: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset(`/photos/agents/${name}.webp`)}
      alt=""
      loading="lazy"
      className={cn("shrink-0 object-contain", className)}
    />
  )
}

/** Antes e depois: hoje à esquerda, com os agentes à direita. */
function Compare({ block }: { block: Block<"compare"> }) {
  const row =
    "grid grid-cols-[minmax(0,1fr)_1.25rem_minmax(0,1fr)] gap-x-[clamp(0.5rem,2vw,1.5rem)]"
  return (
    <div className="pt-8">
      <div
        aria-hidden="true"
        className={cn(row, "pb-2.5 text-sm text-muted-foreground")}
      >
        <span>{block.before}</span>
        <span className="col-start-3">{block.after}</span>
      </div>
      <ul className="grid gap-3">
        {block.items.map((item) => (
          <li key={item.name} className={cn(row, "items-center")}>
            <p className="flex h-full min-h-20 items-center rounded-2xl border border-dashed border-input p-3 text-[0.9375rem] leading-snug text-muted-foreground md:px-5 md:text-base">
              <span>
                <span className="sr-only">{block.before}: </span>
                {item.before}
              </span>
            </p>
            <ArrowRightIcon
              aria-hidden="true"
              className="size-5 text-primary"
            />
            <div className="flex h-full min-h-20 items-start gap-1.5 rounded-2xl bg-foreground p-3 leading-snug text-background max-md:flex-col max-md:justify-center md:items-center md:gap-3.5 md:px-5">
              <AgentImage
                name={item.agent}
                className="h-9 w-11 md:h-12 md:w-14"
              />
              <p className="text-[0.9375rem] font-semibold md:text-base">
                <span className="sr-only">{block.after}: </span>
                <span
                  lang="en"
                  className="mb-0.5 block text-sm font-normal text-background/75"
                >
                  {item.name}
                </span>
                {item.after}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Um pedido dividido entre os agentes. */
function Agents({ block }: { block: Block<"agents"> }) {
  return (
    <div className="pt-12">
      <p className="band w-fit max-w-[62ch] rounded-2xl rounded-bl-sm bg-background px-6 py-5 text-lg leading-snug text-foreground">
        “{block.ask}”
      </p>
      <ul className="grid gap-3 pt-3 sm:grid-cols-2 min-[68rem]:grid-cols-5">
        {block.items.map((item) => (
          <li
            key={item.name}
            className={cn(CARD, "p-3 pb-6 max-[68rem]:sm:first:col-span-2")}
          >
            <div className="mb-5 grid h-36 place-items-center rounded-2xl bg-foreground">
              <AgentImage name={item.agent} className="h-26 w-30" />
            </div>
            <h4 lang="en" className="px-3 font-medium">
              {item.name}
            </h4>
            <p className={cn("mt-2 px-3", SMALL)}>{item.text}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Diagrama de uma skill: pedido e fontes, etapas e resultado. */
function Flow({ block }: { block: Block<"flow"> }) {
  const arrow = "absolute size-4 text-primary"
  const down = "top-[calc(100%+0.25rem)] left-[calc(50%-0.5rem)] rotate-90"
  return (
    <figure
      className={cn(
        CARD,
        "mt-[clamp(2rem,4vw,3.5rem)] max-w-216 p-5 text-sm leading-snug [figure+&]:mt-3"
      )}
    >
      <figcaption className="mb-4">
        <span lang="en" className="block text-[1.0625rem]">
          {block.name}
        </span>
        <span className="text-muted-foreground">{block.description}</span>
      </figcaption>
      <div className="grid gap-3 min-[60rem]:grid-cols-4 min-[60rem]:gap-6">
        <div className="relative">
          <div className="band h-full rounded-2xl bg-background p-3.5 text-foreground">
            <p className="mb-1.5">{block.asks.label}</p>
            <p>“{block.asks.text}”</p>
          </div>
          <ArrowRightIcon
            aria-hidden="true"
            className={cn(arrow, down, "max-[60rem]:hidden")}
          />
        </div>
        <div className="relative rounded-2xl border border-dashed border-input p-3.5 min-[60rem]:col-span-3">
          <p className="mb-1.5 text-muted-foreground">{block.reads.label}</p>
          <ul className="flex flex-wrap gap-1.5">
            {block.reads.items.map((item) => (
              <li key={item.name} className="rounded-2xl border px-2.5 py-1">
                {item.name}
                {item.note && (
                  <span className="text-muted-foreground"> ({item.note})</span>
                )}
              </li>
            ))}
          </ul>
          <ArrowRightIcon aria-hidden="true" className={cn(arrow, down)} />
        </div>
      </div>
      <ol className="mt-6 grid gap-6 min-[60rem]:grid-cols-4">
        {block.steps.map((step, i) => (
          <li
            key={i}
            className="relative rounded-2xl border bg-background p-3.5"
          >
            <p className="mb-1 font-semibold">{step.who}</p>
            <p>{step.text}</p>
            {i < block.steps.length - 1 && (
              <ArrowRightIcon
                aria-hidden="true"
                className={cn(
                  arrow,
                  down,
                  "min-[60rem]:top-[calc(50%-0.5rem)] min-[60rem]:left-[calc(100%+0.25rem)] min-[60rem]:rotate-0"
                )}
              />
            )}
          </li>
        ))}
      </ol>
      {/* A volta da verificação para a construção: da 4ª coluna para a 3ª. */}
      <div
        aria-hidden="true"
        className="relative mt-1.5 mr-[calc((100%-4.5rem)/8)] ml-auto hidden h-5 w-[calc((100%-4.5rem)/4+1.5rem)] items-end justify-center rounded-b-2xl border-[1.5px] border-t-0 border-dashed border-primary min-[60rem]:flex"
      >
        <ArrowRightIcon className="absolute -top-1.5 -left-2 size-4 -rotate-90 text-primary" />
        <span className="translate-y-1/2 bg-card px-2.5">{block.loop}</span>
      </div>
      <div className="mt-1.5 grid justify-items-center gap-1.5 min-[60rem]:mt-4">
        <ArrowRightIcon
          aria-hidden="true"
          className="size-4 rotate-90 text-primary"
        />
        <p className="w-full rounded-2xl bg-foreground px-3.5 py-3 text-center font-semibold text-balance text-background">
          {block.result}
        </p>
      </div>
    </figure>
  )
}
