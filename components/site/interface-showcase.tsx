"use client"

import * as React from "react"
import { CornerDownLeftIcon, TriangleAlertIcon } from "lucide-react"

import { SplitText } from "@/components/motion/split-text"
import { Topo } from "@/components/motion/topo"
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
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { Kbd } from "@/components/ui/kbd"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

/** Vitrine da Home: três mini-interfaces feitas com os componentes do site. */
export function InterfaceShowcase() {
  const { t } = useLanguage()
  const cards = [
    { label: t.showcase.notifications, demo: <Notifications /> },
    { label: t.showcase.agents, demo: <Agents /> },
    { label: t.showcase.tokens, demo: <Tokens /> },
  ]
  return (
    <section className="px-gutter py-section">
      <div className="mx-auto max-w-420">
        <p data-reveal className="type-label text-muted-foreground">
          {t.showcase.label}
        </p>
        <SplitText
          text={t.showcase.statement}
          className="mt-6 max-w-[24ch] type-statement"
        />
        <div className="mt-16 grid gap-4 sm:grid-cols-2 min-[60rem]:grid-cols-[1.2fr_1fr_0.95fr]">
          {cards.map(({ label, demo }, i) => (
            <article
              key={i}
              data-reveal
              className={cn(
                "relative isolate flex min-h-88 flex-col gap-6 overflow-clip rounded-4xl p-4 min-[60rem]:min-h-128 min-[60rem]:p-6",
                i === 0 &&
                  "bg-secondary text-secondary-foreground max-[60rem]:sm:col-span-2",
                i === 1 && "dark bg-background text-foreground",
                i === 2 && "border"
              )}
            >
              {i === 1 && <Topo shape="dark" interactive={false} />}
              <h3 className="flex justify-between gap-3 p-2 type-label">
                <span aria-hidden="true">0{i + 1}</span>
                {label}
              </h3>
              <div
                inert
                aria-hidden="true"
                className="grid flex-1 place-items-center pb-4 *:w-full *:max-w-90"
              >
                {demo}
              </div>
            </article>
          ))}
        </div>
        <p className="mt-6 type-label text-muted-foreground">
          {t.showcase.note}
        </p>
      </div>
    </section>
  )
}

function Notifications() {
  return (
    <Card className="shadow-2xl shadow-foreground/20">
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardAction>
          <Badge>3 new</Badge>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <Tabs defaultValue="all">
          <TabsList variant="line">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="mentions">Mentions</TabsTrigger>
            <TabsTrigger value="data">
              Data <Badge variant="secondary">2</Badge>
            </TabsTrigger>
          </TabsList>
        </Tabs>
        <ItemGroup>
          <Item variant="muted" size="sm">
            <ItemMedia variant="icon">
              <TriangleAlertIcon />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Data warning</ItemTitle>
              <ItemDescription>
                3 assets missing rent roll · 2 min
              </ItemDescription>
            </ItemContent>
          </Item>
          {[
            ["AR", "A. Rocha", "Mentioned you in Scenario B · 12 min"],
            ["JL", "J. Lima", "Shared Q3 strategy · 1 h"],
          ].map(([initials, name, text]) => (
            <Item key={initials} size="sm">
              <ItemMedia>
                <Avatar>
                  <AvatarFallback>{initials}</AvatarFallback>
                </Avatar>
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{name}</ItemTitle>
                <ItemDescription>{text}</ItemDescription>
              </ItemContent>
            </Item>
          ))}
        </ItemGroup>
      </CardContent>
    </Card>
  )
}

const AGENTS = [
  { name: "Valuation agent", text: "Analysing 12 assets…", progress: 68 },
  { name: "Market scout", text: "Comparing 4 submarkets…", progress: 34 },
  { name: "Report writer", text: "Summary ready" },
]

function Agents() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Agents</CardTitle>
        <CardAction>
          <Badge variant="ghost">
            <span className="size-1.5 rounded-full bg-primary" />2 running
          </Badge>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <ItemGroup>
          {AGENTS.map(({ name, text, progress }, i) => (
            <Item key={name} size="sm" className="bg-background">
              <ItemMedia>
                <Bot shape={i} />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{name}</ItemTitle>
                <ItemDescription>{text}</ItemDescription>
                {progress && <Progress value={progress} className="mt-1" />}
              </ItemContent>
              {!progress && (
                <ItemActions>
                  <Badge>Done</Badge>
                </ItemActions>
              )}
            </Item>
          ))}
        </ItemGroup>
        <InputGroup>
          <InputGroupInput placeholder="Ask the agents…" />
          <InputGroupAddon align="inline-end">
            <Kbd>
              <CornerDownLeftIcon />
            </Kbd>
          </InputGroupAddon>
        </InputGroup>
      </CardContent>
    </Card>
  )
}

function Bot({ shape }: { shape: number }) {
  return (
    <span
      className={cn(
        "relative flex size-9 items-center justify-center gap-1.25 text-primary-foreground",
        "before:absolute before:-top-1.5 before:h-2 before:w-0.75 before:rotate-14 before:rounded-full before:bg-inherit",
        "*:h-1.75 *:w-1 *:rounded-full *:bg-current",
        [
          "rounded-[40%_40%_46%_46%] bg-primary",
          "rounded-full bg-emphasis",
          "rounded-lg bg-foreground",
        ][shape]
      )}
    >
      <i />
      <i />
    </span>
  )
}

const SWATCHES = [
  ["primary", "bg-primary"],
  ["emphasis", "bg-emphasis"],
  ["foreground", "bg-foreground"],
  ["background", "bg-background"],
]

function Tokens() {
  return (
    <Card className="shadow-2xl shadow-foreground/20">
      <CardContent className="flex flex-col gap-4">
        <div className="grid grid-cols-4 gap-2">
          {SWATCHES.map(([name, color]) => (
            <div key={name} className="flex min-w-0 flex-col gap-1.5">
              <span className={cn("aspect-square rounded-lg border", color)} />
              <span className="truncate font-mono text-[0.625rem] text-muted-foreground">
                {name}
              </span>
            </div>
          ))}
        </div>
        <Separator />
        <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
          radius
          <span className="h-8 flex-1 rounded-lg border border-dashed border-foreground" />
          lg
        </div>
        <div className="flex flex-wrap gap-2">
          <Button>Primary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="inverse">Inverse</Button>
        </div>
        <Separator />
        <div className="flex items-center justify-between font-medium">
          Dark mode
          <Switch defaultChecked />
        </div>
      </CardContent>
    </Card>
  )
}
