"use client"

import * as React from "react"
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  ChevronDownIcon,
  FolderOpenIcon,
  InfoIcon,
  MailIcon,
  OctagonXIcon,
} from "lucide-react"

import { Asterisk } from "@/components/site/asterisk"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Skeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { GROUPS, toHex, toVars, type Mode, type Theme } from "@/lib/theme"
import { cn } from "@/lib/utils"

const PROJECTS = [
  ["Sustainable banking app", "Product design para fintech", "Fintech"],
  ["Mozart", "Plataforma interna de dados", "Dados"],
]

const SUBJECTS = [
  { label: "Escolha um assunto", value: null },
  { label: "Projeto", value: "projeto" },
  { label: "Vaga", value: "vaga" },
]

const BANDS = [
  ["light", "Papel branco", "light"],
  ["dark", "Preta", "dark"],
  ["band", "De cor", "band"],
  ["band-primary", "Principal", "band-primary"],
  ["band-emphasis", "Destaque", "band-emphasis"],
]

function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="flex flex-col gap-5">
      <h2 className="text-xl font-semibold">{title}</h2>
      {children}
    </section>
  )
}

export function Showcase({ theme, mode }: { theme: Theme; mode: Mode }) {
  const tokens = theme[mode]
  return (
    <TooltipProvider>
      <main className="flex min-w-0 flex-col gap-14 bg-background p-5 text-foreground sm:p-8 xl:p-12">
        <section
          aria-label="Exemplo do site"
          className="flex flex-col gap-10 rounded-2xl border p-6 sm:p-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="flex items-center text-xl font-medium tracking-tight">
              Ver
              <Asterisk className="ml-px size-3.5 text-emphasis" />
            </span>
            <Badge variant="outline">Exemplo com as suas cores</Badge>
          </div>
          <div className="flex max-w-2xl flex-col items-start gap-5">
            <p className="type-statement">
              From individual components to{" "}
              <span className="text-emphasis">
                complex product experiences.
              </span>
            </p>
            <p className="text-lg text-muted-foreground">
              Produtos complexos, design systems e agentes de IA.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button size="lg">
                Ver projetos
                <ArrowRightIcon data-icon="inline-end" />
              </Button>
              <Button size="lg" variant="outline">
                <MailIcon data-icon="inline-start" />
                Falar comigo
              </Button>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {PROJECTS.map(([name, text, tag]) => (
              <Card key={name}>
                <CardHeader>
                  <CardTitle>{name}</CardTitle>
                  <CardDescription>{text}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Badge variant="secondary">{tag}</Badge>
                </CardContent>
                <CardFooter>
                  <Button variant="ghost">
                    Abrir case
                    <ArrowUpRightIcon data-icon="inline-end" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>

        <Section title="Cores">
          <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 2xl:grid-cols-6">
            {GROUPS.flatMap((g) => g.tokens).map(([token, label]) => (
              <li key={token} className="flex flex-col gap-2">
                <div
                  className="h-16 rounded-lg border"
                  style={{ background: `var(--${token})` }}
                />
                <div className="flex flex-col text-sm">
                  <span className="font-medium">{label}</span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {toHex(tokens[token], tokens.background)}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Faixas">
          <p className="max-w-prose text-muted-foreground">
            O site é feito de faixas de cor. Cada faixa troca as cores de tudo o
            que está dentro dela.
          </p>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
            {BANDS.map(([name, label, band]) => (
              <div
                key={name}
                className={cn(
                  "flex flex-col items-start gap-4 rounded-2xl border bg-background p-5 text-foreground",
                  band
                )}
                style={
                  band === "light" || band === "dark"
                    ? (toVars(theme, band) as React.CSSProperties)
                    : undefined
                }
              >
                <p className="type-title">{label}</p>
                <p className="text-sm text-muted-foreground">Texto discreto</p>
                <Button size="pill-sm" variant="line">
                  Botão
                </Button>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Texto">
          <div className="flex flex-col gap-4">
            <p className="type-display">Título de página</p>
            <p className="type-statement">
              Título com <span className="text-emphasis">ênfase</span>
            </p>
            <p className="type-title">Título de card</p>
            <p className="type-label text-muted-foreground">Rótulo</p>
            <p className="type-condensed text-2xl">Etiqueta condensada</p>
            <p className="max-w-prose">
              Texto corrido, para contar o contexto, o problema e as decisões de
              cada projeto.
            </p>
            <p className="text-sm text-muted-foreground">
              Legenda e texto de apoio
            </p>
          </div>
        </Section>

        <Section title="Botões e etiquetas">
          <div className="flex flex-wrap items-center gap-3">
            <Button>Principal</Button>
            <Button variant="secondary">Secundário</Button>
            <Button variant="outline">Contorno</Button>
            <Button variant="line">Linha</Button>
            <Button variant="inverse">Inverso</Button>
            <Button variant="ghost">Discreto</Button>
            <Button variant="link">Link</Button>
            <Button variant="destructive">Apagar</Button>
            <Button disabled>Desativado</Button>
            <Button disabled>
              <Spinner data-icon="inline-start" />
              Enviando
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="xs">Mínimo</Button>
            <Button size="sm">Pequeno</Button>
            <Button>Normal</Button>
            <Button size="lg">Grande</Button>
            <Button size="pill-sm">Pílula pequena</Button>
            <Button size="pill">Pílula</Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Badge>Novo</Badge>
            <Badge variant="secondary">UX/UI</Badge>
            <Badge variant="outline">2026</Badge>
            <Badge variant="destructive">Erro</Badge>
          </div>
        </Section>

        <Section title="Cards">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {(["default", "plain", "secondary", "primary"] as const).map(
              (variant) => (
                <Card key={variant} size="lg" variant={variant}>
                  <CardHeader>
                    <CardTitle>{variant}</CardTitle>
                  </CardHeader>
                  <CardContent>Texto dentro do card.</CardContent>
                </Card>
              )
            )}
          </div>
        </Section>

        <div className="grid gap-14 xl:grid-cols-2 xl:gap-10">
          <Section title="Formulário">
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="nome">Nome</FieldLabel>
                <Input id="nome" placeholder="Seu nome" autoComplete="off" />
              </Field>
              <Field data-invalid>
                <FieldLabel htmlFor="email">E-mail</FieldLabel>
                <Input
                  id="email"
                  aria-invalid
                  defaultValue="nome@"
                  autoComplete="off"
                />
                <FieldError>Complete o e-mail.</FieldError>
              </Field>
              <Field>
                <FieldLabel htmlFor="assunto">Assunto</FieldLabel>
                <Select items={SUBJECTS}>
                  <SelectTrigger id="assunto">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {SUBJECTS.filter((s) => s.value).map((s) => (
                        <SelectItem key={s.value} value={s.value}>
                          {s.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>
              <Field>
                <FieldLabel htmlFor="mensagem">Mensagem</FieldLabel>
                <Textarea id="mensagem" placeholder="Conte sobre o projeto" />
                <FieldDescription>Até 500 caracteres.</FieldDescription>
              </Field>
              <Field orientation="horizontal">
                <Checkbox id="copia" defaultChecked />
                <FieldLabel htmlFor="copia">Receber uma cópia</FieldLabel>
              </Field>
              <Field orientation="horizontal">
                <Switch id="novidades" defaultChecked />
                <FieldLabel htmlFor="novidades">Receber novidades</FieldLabel>
              </Field>
            </FieldGroup>
          </Section>

          <Section title="Navegação">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="#projetos">Projetos</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Radicant</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <Tabs defaultValue="contexto">
              <TabsList>
                <TabsTrigger value="contexto">Contexto</TabsTrigger>
                <TabsTrigger value="processo">Processo</TabsTrigger>
                <TabsTrigger value="resultado">Resultado</TabsTrigger>
              </TabsList>
              <TabsContent value="contexto">O problema e o time.</TabsContent>
              <TabsContent value="processo">Da pesquisa à tela.</TabsContent>
              <TabsContent value="resultado">O que mudou.</TabsContent>
            </Tabs>
            <Accordion defaultValue={["papel"]}>
              <AccordionItem value="papel">
                <AccordionTrigger>Qual foi o meu papel?</AccordionTrigger>
                <AccordionContent>
                  Product design da primeira versão do app.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="ferramentas">
                <AccordionTrigger>Que ferramentas usei?</AccordionTrigger>
                <AccordionContent>Figma, código e testes.</AccordionContent>
              </AccordionItem>
            </Accordion>
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarFallback>VM</AvatarFallback>
              </Avatar>
              <span className="text-sm">Veronica Magno</span>
            </div>
          </Section>
        </div>

        <Separator />

        <div className="grid gap-14 xl:grid-cols-2 xl:gap-10">
          <Section title="Avisos e estados">
            <Alert>
              <InfoIcon />
              <AlertTitle>Case em construção</AlertTitle>
              <AlertDescription>As telas chegam em breve.</AlertDescription>
            </Alert>
            <Alert variant="destructive">
              <OctagonXIcon />
              <AlertTitle>A mensagem não foi enviada</AlertTitle>
              <AlertDescription>
                Confira a conexão e tente de novo.
              </AlertDescription>
            </Alert>
            <Progress value={64} aria-label="Progresso de leitura" />
            <div className="flex items-center gap-3">
              <Skeleton className="size-10 rounded-full" />
              <div className="flex flex-1 flex-col gap-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            </div>
          </Section>

          <Section title="Janelas e menus">
            <div className="flex flex-wrap gap-3">
              <Dialog>
                <DialogTrigger render={<Button variant="outline" />}>
                  Abrir janela
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Vamos conversar?</DialogTitle>
                    <DialogDescription>
                      Escreva para veronicamdemoraes@gmail.com.
                    </DialogDescription>
                  </DialogHeader>
                </DialogContent>
              </Dialog>
              <Sheet>
                <SheetTrigger render={<Button variant="outline" />}>
                  Abrir painel
                </SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle>Menu</SheetTitle>
                    <SheetDescription>
                      Bom para a navegação no celular.
                    </SheetDescription>
                  </SheetHeader>
                </SheetContent>
              </Sheet>
              <DropdownMenu>
                <DropdownMenuTrigger render={<Button variant="outline" />}>
                  Idioma
                  <ChevronDownIcon data-icon="inline-end" />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuGroup>
                    <DropdownMenuItem>English</DropdownMenuItem>
                    <DropdownMenuItem>Português</DropdownMenuItem>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
              <Tooltip>
                <TooltipTrigger render={<Button variant="outline" />}>
                  Passe o mouse
                </TooltipTrigger>
                <TooltipContent>Uma dica curta</TooltipContent>
              </Tooltip>
            </div>
            <Empty className="border">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <FolderOpenIcon />
                </EmptyMedia>
                <EmptyTitle>Nenhum projeto neste filtro</EmptyTitle>
                <EmptyDescription>Escolha outro tema.</EmptyDescription>
              </EmptyHeader>
            </Empty>
          </Section>
        </div>
      </main>
    </TooltipProvider>
  )
}
