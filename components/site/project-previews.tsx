import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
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
  tokens: Tokens,
  portfolio: PortfolioOverview,
  website: Website,
}
