import {
  CornerDownLeftIcon,
  PlusIcon,
  SearchIcon,
  TriangleAlertIcon,
  XIcon,
} from "lucide-react"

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
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { PreviewName } from "@/content/projects"
import { cn } from "@/lib/utils"

/** Mini-interfaces dos projetos, feitas com os componentes do site e dados fictícios. */
export function ProjectPreview({ name }: { name: PreviewName }) {
  const Preview = PREVIEWS[name]
  return (
    <div
      inert
      aria-hidden="true"
      className="light grid min-h-64 flex-1 place-items-center py-6 text-foreground *:w-full *:max-w-92"
    >
      <Preview />
    </div>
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
    <Card className="dark bg-card">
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
  ["band", "bg-band"],
]

function Tokens() {
  return (
    <Card className="shadow-2xl shadow-foreground/20">
      <CardContent className="flex flex-col gap-4">
        <div className="grid grid-cols-4 gap-2">
          {SWATCHES.map(([name, color]) => (
            <div key={name} className="flex min-w-0 flex-col gap-1.5">
              <span className={cn("aspect-square rounded-lg border", color)} />
              <span className="truncate text-[0.625rem] text-muted-foreground">
                {name}
              </span>
            </div>
          ))}
        </div>
        <Separator />
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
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

const STRATEGIES = [
  ["Core", "Stable income · low leverage"],
  ["Value-add", "Refurbish · reposition"],
  ["Opportunistic", "Develop · higher risk"],
]

function Strategy() {
  return (
    <Card className="shadow-2xl shadow-foreground/20">
      <CardHeader>
        <CardTitle>Strategy templates</CardTitle>
        <CardAction>
          <Button variant="inverse" size="xs">
            <PlusIcon data-icon="inline-start" />
            New
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <ItemGroup>
          {STRATEGIES.map(([name, text], i) => (
            <Item
              key={name}
              size="sm"
              variant="outline"
              className={cn(!i && "border-foreground bg-secondary")}
            >
              <ItemMedia>
                <span
                  className={cn(
                    "size-4 rounded-full border border-foreground",
                    !i && "border-5"
                  )}
                />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{name}</ItemTitle>
                <ItemDescription>{text}</ItemDescription>
              </ItemContent>
              {!i && (
                <ItemActions>
                  <Badge>Default</Badge>
                </ItemActions>
              )}
            </Item>
          ))}
        </ItemGroup>
        <div className="flex items-center gap-3 text-xs whitespace-nowrap">
          Hold period
          <Slider defaultValue={[58]} />
          <b>7 yrs</b>
        </div>
      </CardContent>
    </Card>
  )
}

function HelpCenter() {
  return (
    <Card className="grid grid-cols-[1fr_1.35fr] gap-0 py-0 shadow-2xl shadow-foreground/20">
      <div className="flex flex-col gap-2 p-4 *:h-2 *:rounded-sm *:bg-secondary">
        <span className="h-3! w-3/5 bg-input!" />
        <span />
        <span className="w-4/5" />
        <span className="w-2/5" />
      </div>
      <div className="flex flex-col gap-3 border-l p-4 text-xs">
        <p className="flex items-center justify-between text-sm font-semibold">
          Help Center <XIcon className="size-4" />
        </p>
        <InputGroup className="h-8">
          <InputGroupInput placeholder="Search docs…" className="text-xs" />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
        </InputGroup>
        <p className="text-muted-foreground">What’s new</p>
        <ul className="flex flex-col divide-y *:py-2">
          <li className="flex items-center gap-1.5">
            <Badge>Release</Badge>Notifications
          </li>
          <li>Getting started</li>
          <li>Data warnings explained</li>
        </ul>
      </div>
    </Card>
  )
}

function Building({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 96" className={cn("absolute", className)}>
      <path d="M0 15 30 30V96L0 81Z" className="fill-foreground" />
      <path d="M60 15 30 30V96L60 81Z" className="fill-band" />
      <path d="M30 0 60 15 30 30 0 15Z" className="fill-primary" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path
          key={i}
          d={`M30 ${39 + i * 9} 60 ${24 + i * 9}`}
          className="stroke-emphasis"
        />
      ))}
    </svg>
  )
}

function PortfolioOverview() {
  return (
    <Card className="grid grid-cols-2 items-center gap-4 px-4 shadow-2xl shadow-foreground/20">
      <div className="relative h-36 overflow-hidden rounded-lg bg-secondary">
        <Building className="bottom-[8%] left-[18%] h-4/5" />
        <Building className="right-[10%] bottom-[8%] h-1/2 opacity-55" />
      </div>
      <div className="flex flex-col gap-3">
        <div>
          <p className="font-semibold">Harbour House</p>
          <p className="text-xs text-muted-foreground">Office · 12 floors</p>
        </div>
        <dl className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
          {[
            ["Occupancy", "92%"],
            ["WALT", "4.8 y"],
          ].map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd className="text-lg font-bold text-foreground">{value}</dd>
            </div>
          ))}
        </dl>
        <Progress value={92} />
      </div>
    </Card>
  )
}

function Website() {
  return (
    <Card className="gap-0 py-0 shadow-2xl shadow-foreground/20">
      <div className="flex items-center gap-1.5 border-b bg-secondary px-3 py-2 text-[0.625rem] text-muted-foreground">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-2 rounded-full bg-input" />
        ))}
        <span className="mx-auto">optiml.com</span>
      </div>
      <div className="dark flex flex-col gap-3 bg-background p-4 text-foreground">
        <p className="type-label text-[0.625rem] text-muted-foreground">
          Real estate decision intelligence
        </p>
        <p className="type-title leading-none">
          Decide with
          <br />
          clarity.
        </p>
        <Button size="xs" className="self-start">
          Book a demo
        </Button>
        <div className="grid grid-cols-3 gap-1.5 *:h-10 *:rounded-md">
          <span className="border bg-card" />
          <span className="bg-emphasis" />
          <span className="border bg-card" />
        </div>
      </div>
    </Card>
  )
}

const PREVIEWS: Record<PreviewName, React.ComponentType> = {
  notifications: Notifications,
  agents: Agents,
  website: Website,
  tokens: Tokens,
  strategy: Strategy,
  helpcenter: HelpCenter,
  portfolio: PortfolioOverview,
}
