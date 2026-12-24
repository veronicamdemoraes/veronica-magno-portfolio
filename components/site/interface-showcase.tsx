"use client"

import * as React from "react"
import { RotateCcwIcon } from "lucide-react"

import { SplitText } from "@/components/motion/split-text"
import { useLanguage } from "@/components/site/language"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { Slider } from "@/components/ui/slider"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  finePointer,
  gsap,
  reducedMotion,
  ScrollTrigger,
  useGSAP,
} from "@/lib/motion/gsap"
import { cn } from "@/lib/utils"

/** Vitrine da Home: três cards que tocam ao entrar na tela e de novo no botão. */
export function InterfaceShowcase() {
  const { t } = useLanguage()
  return (
    <section
      data-band="light"
      className="light paper-white bg-background px-gutter py-section text-foreground"
    >
      <div className="mx-auto max-w-420">
        <SplitText
          text={t.showcase.statement}
          className="max-w-[34ch] type-statement"
        />
        <p
          data-reveal
          className="mt-6 max-w-216 text-lead leading-relaxed text-balance text-muted-foreground"
        >
          {t.showcase.sub}
        </p>
        <div
          data-reveal
          className="mt-16 grid gap-3 rounded-4xl border bg-card p-2 sm:p-3 md:grid-cols-2 min-[60rem]:grid-cols-3 min-[84rem]:w-3/4"
        >
          <Notifications />
          <Agent />
          <Tokens />
        </div>
      </div>
    </section>
  )
}

/** Bandeja com o card e o botão de repetir. `play` roda ao entrar na tela. */
function Demo({
  title,
  status,
  children,
  footer,
  onPlay,
  className,
}: {
  title: string
  status: React.ReactNode
  children: React.ReactNode
  footer: React.ReactNode
  onPlay: () => void
  className?: string
}) {
  const { t } = useLanguage()
  const ref = React.useRef<HTMLElement>(null)
  const icon = React.useRef<SVGSVGElement>(null)
  const play = React.useRef(onPlay)
  React.useEffect(() => {
    play.current = onPlay
  })

  useGSAP(
    () => {
      if (reducedMotion()) return
      ScrollTrigger.create({
        trigger: ref.current,
        start: "top 70%",
        once: true,
        onEnter: () => play.current(),
      })
    },
    { scope: ref }
  )

  function replay() {
    onPlay()
    if (!reducedMotion())
      gsap.fromTo(
        icon.current,
        { rotation: 0 },
        { rotation: -360, duration: 0.6 }
      )
  }

  return (
    <article
      ref={ref}
      className={cn(
        "relative grid place-items-center rounded-3xl border bg-secondary px-3 py-17 sm:max-[60rem]:px-5 min-[60rem]:py-15",
        className
      )}
    >
      <Button
        variant="outline"
        size="icon-lg"
        aria-label={`${t.showcase.replay}: ${title}`}
        onClick={replay}
        className="absolute top-3 right-3 size-11 rounded-full bg-popover text-muted-foreground"
      >
        <RotateCcwIcon ref={icon} />
      </Button>
      <Card className="w-full max-w-88 rounded-2xl bg-popover shadow-xl shadow-foreground/10 [--card-spacing:--spacing(5)]">
        <CardHeader className="items-center">
          <CardTitle className="text-[1.0625rem] font-semibold">
            {title}
          </CardTitle>
          <CardAction className="row-span-1 self-center">{status}</CardAction>
        </CardHeader>
        <CardContent className="grid h-48 place-items-center">
          {children}
        </CardContent>
        <CardContent className="flex min-h-11 items-end justify-between gap-4">
          {footer}
        </CardContent>
      </Card>
    </article>
  )
}

function Status({ tone, children }: { tone: string; children: string }) {
  return (
    <Badge variant="secondary" className="h-7 gap-1.5 px-2.5 font-normal">
      <span className={cn("size-2 rounded-full transition-colors", tone)} />
      {children}
    </Badge>
  )
}

function Fact({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <p className="flex flex-col text-[0.8125rem] text-muted-foreground last:text-right">
      {label}
      <b className="text-[1.0625rem] leading-tight font-semibold text-foreground tabular-nums">
        {children}
      </b>
    </p>
  )
}

const AVATARS = [
  ["!", "bg-foreground text-background text-base"],
  ["AR", "bg-emphasis text-primary-foreground"],
  ["JL", "bg-secondary text-secondary-foreground"],
]

function Notifications() {
  const { t } = useLanguage()
  const text = t.showcase.notifications
  const [read, setRead] = React.useState(false)
  const [round, setRound] = React.useState(0)
  return (
    <Demo
      title={text.title}
      onPlay={() => {
        setRead(false)
        setRound((n) => n + 1)
      }}
      status={
        <Status tone={read ? "bg-input" : "bg-emphasis"}>
          {read ? text.read : text.fresh}
        </Status>
      }
      footer={
        <Button
          variant="secondary"
          className="h-11 w-full rounded-xl hover:bg-foreground hover:text-background"
          onClick={() => setRead(true)}
        >
          {text.button}
        </Button>
      }
    >
      <ItemGroup key={round} className="gap-0">
        {text.items.map((item, i) => (
          <Item
            key={i}
            size="sm"
            className={cn(
              "rounded-none px-0 py-2.5 transition-opacity not-first:border-t-border",
              read && "opacity-55",
              round > 0 &&
                "motion-safe:animate-[notice-in_0.7s_cubic-bezier(.2,.9,.25,1.15)_backwards]"
            )}
            style={{ animationDelay: `${(2 - i) * 0.32 + 0.1}s` }}
          >
            <ItemMedia>
              <Avatar className="size-10 after:hidden">
                <AvatarFallback
                  className={cn("text-xs font-semibold", AVATARS[i][1])}
                >
                  {AVATARS[i][0]}
                </AvatarFallback>
              </Avatar>
            </ItemMedia>
            <ItemContent className="gap-0">
              <ItemTitle className="font-semibold">{item.title}</ItemTitle>
              <ItemDescription className="text-[0.8125rem]">
                {item.text}
              </ItemDescription>
            </ItemContent>
          </Item>
        ))}
      </ItemGroup>
    </Demo>
  )
}

function Agent() {
  const { t } = useLanguage()
  const text = t.showcase.agent
  const eyes = React.useRef<HTMLSpanElement>(null)
  const tween = React.useRef<gsap.core.Tween | null>(null)
  const [progress, setProgress] = React.useState(100)
  const done = progress >= 100

  function play() {
    tween.current?.kill()
    const state = { value: 0 }
    setProgress(0)
    tween.current = gsap.to(state, {
      value: 100,
      duration: reducedMotion() ? 0 : 4.2,
      ease: "power2.out",
      onUpdate: () => setProgress(Math.round(state.value)),
    })
  }

  // Os olhos seguem o mouse.
  React.useEffect(() => {
    if (reducedMotion() || !finePointer()) return
    const look = (e: PointerEvent) => {
      const box = eyes.current!.parentElement!.getBoundingClientRect()
      const x = e.clientX - (box.left + box.width / 2)
      const y = e.clientY - (box.top + box.height / 2)
      const distance = Math.hypot(x, y) || 1
      const reach = Math.min(distance / 14, 16)
      eyes.current!.style.translate = `${(x / distance) * reach}px ${(y / distance) * reach}px`
    }
    document.addEventListener("pointermove", look, { passive: true })
    return () => {
      document.removeEventListener("pointermove", look)
      tween.current?.kill()
    }
  }, [])

  return (
    <Demo
      title={text.title}
      onPlay={play}
      status={
        <Status tone={done ? "bg-band" : "bg-emphasis"}>
          {done ? text.done : text.running}
        </Status>
      }
      footer={
        <>
          <Fact label={text.assets}>12</Fact>
          <Fact label={text.progress}>{progress}%</Fact>
        </>
      }
    >
      <div aria-hidden="true" className="relative size-42">
        <svg
          viewBox="0 0 200 200"
          className="absolute inset-0 size-full -rotate-90 fill-none"
          strokeWidth="7"
        >
          <circle cx="100" cy="100" r="96" className="stroke-secondary" />
          <circle
            cx="100"
            cy="100"
            r="96"
            pathLength="100"
            strokeLinecap="round"
            strokeDasharray={`${progress} 200`}
            className={cn("stroke-emphasis", !progress && "opacity-0")}
          />
        </svg>
        <span className="absolute inset-4 grid place-items-center rounded-full bg-foreground">
          <span
            ref={eyes}
            className={cn(
              "flex transition-[translate,gap] duration-250 ease-out *:bg-background *:transition-[width,height,border-radius] *:duration-300 motion-safe:*:animate-[blink_4s_infinite]",
              done
                ? "gap-4.5 *:h-3.5 *:w-6 *:rounded-t-full"
                : "gap-6 *:h-8 *:w-4 *:rounded-2xl"
            )}
          >
            <i />
            <i />
          </span>
        </span>
      </div>
    </Demo>
  )
}

const COLORS = [
  ["black", "bg-foreground"],
  ["orange", "bg-emphasis"],
  ["blue", "bg-band"],
  ["yellow", "bg-primary"],
] as const

function Tokens() {
  const { t } = useLanguage()
  const text = t.showcase.tokens
  const [color, setColor] = React.useState<string>("black")
  const [radius, setRadius] = React.useState(28)
  const tween = React.useRef<gsap.core.Timeline | null>(null)
  React.useEffect(() => () => void tween.current?.kill(), [])

  function play() {
    tween.current?.kill()
    setColor("black")
    if (reducedMotion()) return setRadius(28)
    const state = { value: 0 }
    const onUpdate = () => setRadius(Math.round(state.value))
    tween.current = gsap
      .timeline({ defaults: { ease: "power2.out", onUpdate } })
      .to(state, { value: 80, duration: 1.1 })
      .to(state, { value: 28, duration: 1 })
  }

  return (
    <Demo
      title={text.title}
      onPlay={play}
      className="max-[60rem]:md:col-span-2"
      status={
        <ToggleGroup
          aria-label={text.color}
          spacing={0}
          className="-my-2 -mr-1.5"
          value={[color]}
          onValueChange={(v) => v[0] && setColor(v[0])}
        >
          {COLORS.map(([name, background]) => (
            <ToggleGroupItem
              key={name}
              value={name}
              aria-label={text[name]}
              className="group/swatch h-11 w-7 min-w-0 px-0 hover:bg-transparent aria-pressed:bg-transparent"
            >
              <span
                className={cn(
                  "size-4 shrink-0 rounded-full ring-foreground ring-offset-2 ring-offset-popover transition-shadow group-aria-pressed/swatch:ring-[1.5px]",
                  background
                )}
              />
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      }
      footer={
        <>
          <Fact label={text.radius}>{radius}</Fact>
          <Slider
            aria-label={text.radius}
            min={0}
            max={80}
            value={radius}
            onValueChange={(v) => {
              tween.current?.kill()
              setRadius(Number(v))
            }}
            className="mb-2 max-w-48 flex-1 *:py-2 **:data-[slot=slider-range]:bg-foreground **:data-[slot=slider-thumb]:size-5 **:data-[slot=slider-track]:h-1.5!"
          />
        </>
      }
    >
      <div
        aria-hidden="true"
        style={{ borderRadius: radius }}
        className={cn(
          "size-40 transition-colors duration-300",
          COLORS.find(([name]) => name === color)![1]
        )}
      />
    </Demo>
  )
}
