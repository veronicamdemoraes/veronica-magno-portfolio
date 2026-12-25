// Páginas de projeto (/work/<id>). Cada seção é uma lista de blocos, desenhados em
// components/site/case-blocks.tsx. Nas telas ("screens"), preencha `media` com uma imagem ou
// um vídeo .mp4 de public/; sem ela, aparece só o cartão de texto.
import type { Lang } from "@/content/site"
import { tidy } from "@/lib/tidy"

export type StepIcon =
  "pencil" | "layoutDashboard" | "squareDashedSearch" | "squarePlus" | "route"

export type CaseBlock =
  | { type: "heading" | "text"; text: string }
  | {
      type: "cards"
      columns: 3 | 4
      items: { title: string; text: string }[]
    }
  | { type: "stats"; items: { value: string; label: string }[] }
  | {
      type: "steps"
      items: { title: string; text: string; icon: StepIcon }[]
    }
  | {
      type: "screens"
      /** Telas em 16:9, duas por linha. */
      wide?: boolean
      items: { title: string; text: string; media?: string }[]
    }
  | {
      type: "compare"
      before: string
      after: string
      items: { before: string; after: string; agent: string; name: string }[]
    }
  | {
      type: "agents"
      ask: string
      items: { agent: string; name: string; text: string }[]
    }
  | {
      type: "flow"
      name: string
      description: string
      asks: { label: string; text: string }
      reads: { label: string; items: { name: string; note?: string }[] }
      steps: { who: string; text: string }[]
      loop: string
      result: string
    }

export type CaseSection = {
  title: string
  /** Texto com uma imagem ou vídeo ao lado. */
  intro?: CaseBlock[]
  media?: { src: string; alt: string }
  blocks: CaseBlock[]
}

export type CaseText = {
  kicker: string
  title: string
  tags: string[]
  intro: string
  facts: { label: string; text: string }[]
  sections: CaseSection[]
}

export type Case = {
  /** Vídeo da abertura. `edge`: parte limpa da borda, que preenche as laterais. */
  film?: { video: string; poster: string; edge: number }
  /** Sem os botões de seção na abertura e sem "Todos os projetos" no fim. */
  plain?: boolean
} & Record<Lang, CaseText>

export const CASES: Record<string, Case> = tidy<Record<string, Case>>({
  notifications: {
    plain: true,
    en: {
      kicker: "Optiml",
      title: "Designing the AI-assisted experience.",
      tags: ["AI agents", "UX strategy", "AI widget design"],
      intro:
        "Optiml brings together complex real estate, financial and energy data. The Assistant introduces a conversational way to work with this information, helping users understand the platform, explore their data, compare strategies and prepare changes.\n\nThe goal is to help users learn as they work, reduce their reliance on external support and make more informed decisions while staying in control.",
      facts: [
        {
          label: "My role",
          text: "Design engineer",
        },
        {
          label: "Team",
          text: "Design team",
        },
        {
          label: "What I built",
          text: "AI-assisted navigation, nine agent characters and notifications to keep collaborative workflows moving.",
        },
        {
          label: "Year",
          text: "2026",
        },
        {
          label: "Tools",
          text: "Claude, GitHub, Figma",
        },
      ],
      sections: [
        {
          title: "Problem",
          blocks: [
            {
              type: "heading",
              text: "There’s a lot to learn before making a decision.",
            },
            {
              type: "text",
              text: "Optiml brings together a vast amount of building, financial and energy data. But knowing how to work with all this information takes time. Users need to understand industry-specific concepts, interpret results and explore different investment scenarios, often relying on analysts or consultants for guidance.",
            },
            {
              type: "text",
              text: "We saw an opportunity to use AI to help people learn as they work. What if users could simply ask what a metric means, explore their data or get help building a strategy? The idea was to make the platform easier to understand and give users more independence in their day-to-day decisions.",
            },
          ],
        },
        {
          title: "Approach",
          intro: [
            {
              type: "heading",
              text: "Learning through conversation",
            },
            {
              type: "text",
              text: "In 2024, I led the design of Optiml’s first guided tours. They helped users get familiar with the platform, but learning doesn’t stop after onboarding. Questions come up naturally as people work with their data.",
            },
            {
              type: "text",
              text: "With the AI boom, in 2026, the Assistant introduced a different way of learning. Users could ask what Green CapEx means, understand a calculation or compare investment strategies using their own data, without interrupting their work.",
            },
            {
              type: "heading",
              text: "Bringing AI into the workflow",
            },
            {
              type: "text",
              text: "Rather than creating a separate space for AI, we designed the Assistant to sit alongside the user’s work. Users can reference a specific asset, strategy or document directly in the conversation, without having to explain the entire context.",
            },
            {
              type: "text",
              text: "We also explored how AI could simplify data-heavy tasks, such as creating assets from multiple documents. Users could review extracted information, identify missing data and complete their assets at their own pace.",
            },
            {
              type: "text",
              text: "When working with financial and building data, accuracy matters. We designed a review process where users can inspect, adjust or discard AI-generated proposals before applying changes. The principle was simple: AI assists, people decide.",
            },
          ],
          media: {
            src: "/videos/ai-chat.mp4",
            alt: "The Optiml Assistant: someone asks for a summary of a building, and the answer lists its floors, energy use, contracts and value.",
          },
          blocks: [
            {
              type: "heading",
              text: "From Figma to pull request",
            },
            {
              type: "steps",
              items: [
                {
                  title: "1. Design in Figma",
                  text: "I designed the screens and flows in Figma, where the idea first took shape.",
                  icon: "pencil",
                },
                {
                  title: "2. Prototype with Claude",
                  text: "I turned the designs into a working prototype with Claude, built directly in code.",
                  icon: "layoutDashboard",
                },
                {
                  title: "3. Test with users",
                  text: "Tested the prototype with users, fixing usability issues and refining the design with current AI interface patterns.",
                  icon: "squareDashedSearch",
                },
                {
                  title: "4. Open a pull request",
                  text: "I pushed the code to the GitHub repository and opened a pull request.",
                  icon: "squarePlus",
                },
                {
                  title: "5. Hand over to development",
                  text: "Engineering picked it up from the pull request, starting from real code as well as the design.",
                  icon: "route",
                },
              ],
            },
          ],
        },
        {
          title: "Making AI activity understandable",
          blocks: [
            {
              type: "heading",
              text: "Subagents to split the work",
            },
            {
              type: "text",
              text: "As the platform introduced specialised agents, we needed to make their roles and activities easier to understand. I designed nine agent characters to give each a recognisable identity and explored how users could follow their progress.",
            },
            {
              type: "text",
              text: "I also proposed separating conversations, data sources and activity history, giving each a clear place within the experience.",
            },
            {
              type: "text",
              text: "These concepts were developed in collaboration with product, engineering and another product designer.",
            },
            {
              type: "compare",
              before: "Today",
              after: "With agents",
              items: [
                {
                  before: "Rebuild plans in Excel",
                  after: "Plans update themselves",
                  agent: "asset",
                  name: "Asset plan editor",
                },
                {
                  before: "Chase approvals by email",
                  after: "Just review and confirm",
                  agent: "compliance",
                  name: "Compliance checker",
                },
                {
                  before: "Build committee packs by hand",
                  after: "The pack is ready and sent",
                  agent: "report",
                  name: "Report writer",
                },
              ],
            },
            {
              type: "agents",
              ask: "We may buy this building. What rent could it bring in, and what work does it need?",
              items: [
                {
                  agent: "portfolio",
                  name: "Optiml agent",
                  text: "Splits the request between four specialists: purchase, rent, building work and budget.",
                },
                {
                  agent: "deal",
                  name: "Deal screener",
                  text: "Takes a first look at the purchase and points out what needs a closer check.",
                },
                {
                  agent: "rent",
                  name: "Rent modeller",
                  text: "Works through the rent roll to estimate the rental income.",
                },
                {
                  agent: "retrofit",
                  name: "Retrofit planner",
                  text: "Suggests the improvements the building needs, and when to do them.",
                },
                {
                  agent: "budget",
                  name: "Budget allocator",
                  text: "Shows where the budget could go first, so the team can decide.",
                },
              ],
            },
          ],
        },
        {
          title: "Screens",
          blocks: [
            {
              type: "screens",
              wide: true,
              items: [
                {
                  title: "The Assistant",
                  text: "Describe a building in one sentence. The Assistant drafts it, and you review it before it’s created.",
                  media: "/videos/ai-assistant.mp4",
                },
                {
                  title: "Widget builder",
                  text: "Say what you want to see. AI picks the data and the chart, and you check it before adding it to the dashboard.",
                  media: "/videos/ai-widget-builder.mp4",
                },
                {
                  title: "Subagents at work",
                  text: "Agents work in the background and show every hand-off. When something doesn’t match, they stop and ask you.",
                  media: "/videos/ai-subagents.mp4",
                },
                {
                  title: "Notifications that reach people outside",
                  text: "When a change needs approval, the Assistant drafts the email and connects to Gmail. You check it and send it, and the plan shows who it’s waiting for.",
                  media: "/videos/ai-email-approval.mp4",
                },
              ],
            },
          ],
        },
      ],
    },
    pt: {
      kicker: "Optiml",
      title: "Design da experiência assistida por IA.",
      tags: ["Agentes de IA", "Estratégia de UX", "Design de widgets de IA"],
      intro:
        "A Optiml reúne dados imobiliários, financeiros e de energia complexos. O Assistente traz um jeito conversacional de trabalhar com essas informações, ajudando os usuários a entender a plataforma, explorar os seus dados, comparar estratégias e preparar mudanças.\n\nO objetivo é ajudar os usuários a aprender enquanto trabalham, depender menos de suporte externo e tomar decisões mais informadas, sem perder o controle.",
      facts: [
        {
          label: "Meu papel",
          text: "Design engineer",
        },
        {
          label: "Time",
          text: "Time de design",
        },
        {
          label: "O que eu fiz",
          text: "Navegação com apoio de IA, nove personagens de agentes e notificações para manter os fluxos colaborativos em andamento.",
        },
        {
          label: "Ano",
          text: "2026",
        },
        {
          label: "Ferramentas",
          text: "Claude, GitHub, Figma",
        },
      ],
      sections: [
        {
          title: "Problema",
          blocks: [
            {
              type: "heading",
              text: "Há muito para aprender antes de tomar uma decisão.",
            },
            {
              type: "text",
              text: "A Optiml reúne uma enorme quantidade de dados de prédios, financeiros e de energia. Mas saber trabalhar com toda essa informação leva tempo. Os usuários precisam entender conceitos específicos do setor, interpretar resultados e explorar diferentes cenários de investimento, muitas vezes dependendo da orientação de analistas ou consultores.",
            },
            {
              type: "text",
              text: "Vimos uma oportunidade de usar a IA para ajudar as pessoas a aprender enquanto trabalham. E se os usuários pudessem simplesmente perguntar o que uma métrica significa, explorar os seus dados ou ter ajuda para montar uma estratégia? A ideia era deixar a plataforma mais fácil de entender e dar aos usuários mais independência nas decisões do dia a dia.",
            },
          ],
        },
        {
          title: "Abordagem",
          intro: [
            {
              type: "heading",
              text: "Aprender pela conversa",
            },
            {
              type: "text",
              text: "Em 2024, liderei o design dos primeiros tours guiados da Optiml. Eles ajudaram os usuários a se familiarizar com a plataforma, mas o aprendizado não termina no onboarding. As perguntas surgem naturalmente enquanto as pessoas trabalham com os seus dados.",
            },
            {
              type: "text",
              text: "Com o boom da IA, em 2026, o Assistente trouxe um jeito diferente de aprender. Os usuários podiam perguntar o que é Green CapEx, entender um cálculo ou comparar estratégias de investimento com os seus próprios dados, sem interromper o trabalho.",
            },
            {
              type: "heading",
              text: "Trazer a IA para o fluxo de trabalho",
            },
            {
              type: "text",
              text: "Em vez de criar um espaço separado para a IA, desenhamos o Assistente para ficar ao lado do trabalho do usuário. Dá para mencionar um ativo, uma estratégia ou um documento específico direto na conversa, sem precisar explicar todo o contexto.",
            },
            {
              type: "text",
              text: "Também exploramos como a IA poderia simplificar tarefas com muitos dados, como criar ativos a partir de vários documentos. Os usuários podiam revisar as informações extraídas, identificar dados que faltavam e completar os seus ativos no próprio ritmo.",
            },
            {
              type: "text",
              text: "Quando se trabalha com dados financeiros e de prédios, a precisão importa. Desenhamos um processo de revisão em que os usuários podem inspecionar, ajustar ou descartar as propostas geradas pela IA antes de aplicar as mudanças. O princípio era simples: a IA ajuda, as pessoas decidem.",
            },
          ],
          media: {
            src: "/videos/ai-chat.mp4",
            alt: "O Assistente da Optiml: alguém pede o resumo de um prédio, e a resposta traz andares, consumo de energia, contratos e valor.",
          },
          blocks: [
            {
              type: "heading",
              text: "Do Figma ao pull request",
            },
            {
              type: "steps",
              items: [
                {
                  title: "1. Desenhar no Figma",
                  text: "Desenhei as telas e os fluxos no Figma, onde a ideia ganhou forma.",
                  icon: "pencil",
                },
                {
                  title: "2. Prototipar com o Claude",
                  text: "Transformei o design em um protótipo funcional com o Claude, feito direto em código.",
                  icon: "layoutDashboard",
                },
                {
                  title: "3. Testar com usuários",
                  text: "Testei o protótipo com usuários, corrigindo problemas de usabilidade e refinando o design com padrões atuais de interfaces com IA.",
                  icon: "squareDashedSearch",
                },
                {
                  title: "4. Abrir o pull request",
                  text: "Enviei o código para o repositório no GitHub e abri um pull request.",
                  icon: "squarePlus",
                },
                {
                  title: "5. Passar para o desenvolvimento",
                  text: "A engenharia continuou a partir do pull request, com código real além do design.",
                  icon: "route",
                },
              ],
            },
          ],
        },
        {
          title: "Tornando a atividade da IA compreensível",
          blocks: [
            {
              type: "heading",
              text: "Subagentes para dividir o trabalho",
            },
            {
              type: "text",
              text: "Quando a plataforma passou a ter agentes especializados, precisávamos deixar as suas funções e atividades mais fáceis de entender. Desenhei nove personagens para dar a cada agente uma identidade reconhecível e explorei como os usuários poderiam acompanhar o seu progresso.",
            },
            {
              type: "text",
              text: "Também propus separar as conversas, as fontes de dados e o histórico de atividades, dando a cada um um lugar claro na experiência.",
            },
            {
              type: "text",
              text: "Esses conceitos foram desenvolvidos em colaboração com produto, engenharia e outra pessoa de product design.",
            },
            {
              type: "compare",
              before: "Hoje",
              after: "Com os agentes",
              items: [
                {
                  before: "Refazer planos no Excel",
                  after: "Os planos se atualizam sozinhos",
                  agent: "asset",
                  name: "Asset plan editor",
                },
                {
                  before: "Correr atrás de aprovações por e-mail",
                  after: "Só revisar e confirmar",
                  agent: "compliance",
                  name: "Compliance checker",
                },
                {
                  before: "Montar o material do comitê à mão",
                  after: "Material pronto e enviado",
                  agent: "report",
                  name: "Report writer",
                },
              ],
            },
            {
              type: "agents",
              ask: "Talvez a gente compre este prédio. Quanto ele pode render em aluguel e de que obras precisa?",
              items: [
                {
                  agent: "portfolio",
                  name: "Optiml agent",
                  text: "Divide o pedido entre quatro especialistas: compra, aluguel, obras e orçamento.",
                },
                {
                  agent: "deal",
                  name: "Deal screener",
                  text: "Faz uma primeira análise da compra e aponta o que precisa de mais atenção.",
                },
                {
                  agent: "rent",
                  name: "Rent modeller",
                  text: "Analisa a lista de aluguéis para estimar a renda.",
                },
                {
                  agent: "retrofit",
                  name: "Retrofit planner",
                  text: "Sugere as melhorias de que o prédio precisa, e quando fazer cada uma.",
                },
                {
                  agent: "budget",
                  name: "Budget allocator",
                  text: "Mostra para onde o orçamento pode ir primeiro, para a equipe decidir.",
                },
              ],
            },
          ],
        },
        {
          title: "Telas",
          blocks: [
            {
              type: "screens",
              wide: true,
              items: [
                {
                  title: "O Assistente",
                  text: "Descreva um prédio em uma frase. O Assistente prepara o rascunho e você revisa antes de criar.",
                  media: "/videos/ai-assistant.mp4",
                },
                {
                  title: "Criador de widgets",
                  text: "Diga o que quer ver. A IA escolhe os dados e o gráfico, e você confere antes de colocar no dashboard.",
                  media: "/videos/ai-widget-builder.mp4",
                },
                {
                  title: "Subagentes em ação",
                  text: "Os agentes trabalham em segundo plano e mostram cada passagem de tarefa. Quando algo não bate, eles param e perguntam.",
                  media: "/videos/ai-subagents.mp4",
                },
                {
                  title: "Notificações que chegam a quem está fora",
                  text: "Quando uma mudança precisa de aprovação, o Assistente escreve o e-mail e se conecta ao Gmail. Você confere e envia, e o plano mostra quem falta responder.",
                  media: "/videos/ai-email-approval.mp4",
                },
              ],
            },
          ],
        },
      ],
    },
  },
  rebrand: {
    plain: true,
    en: {
      kicker: "Optiml",
      title: "Building a design system and making it AI-ready.",
      tags: ["Design system", "Tokens", "AI"],
      intro:
        "I built Optiml’s design system from scratch in 2024, creating the foundations for a consistent and scalable product.\n\nAs the platform grew, I expanded the token system, refined the visual identity and evolved the component library. More recently, I adapted the system for AI-assisted workflows, keeping design, documentation and the codebase aligned so designers, developers and AI tools can build from the same foundations.",
      facts: [
        {
          label: "My role",
          text: "Lead product designer",
        },
        {
          label: "Team",
          text: "Design and frontend team",
        },
        {
          label: "What I built",
          text: "Design tokens, components, documentation and the mapping from the old system to the new one. I also created skills and plugins, so everything Claude builds is checked against the design system and the content rules.",
        },
        {
          label: "Year",
          text: "2024–2026",
        },
        {
          label: "Tools",
          text: "Figma, Claude, GitBook",
        },
      ],
      sections: [
        {
          title: "Problem",
          blocks: [
            {
              type: "heading",
              text: "Outgrowing our component library",
            },
            {
              type: "text",
              text: "Our original UI was built on Ant Design. As the product evolved, we found ourselves limited by the library’s flexibility and increasingly reliant on customisations. Together with the engineering team, we explored alternatives that would give us more control over the UI and make the system easier to extend and maintain.",
            },
            {
              type: "text",
              text: "AI raised the stakes. When tools can help build interfaces, they need rules they can read. What lives only in a designer’s head, or in a Figma file nobody explained, is something an AI tool can only guess.",
            },
            {
              type: "heading",
              text: "Making data easier to understand",
            },
            {
              type: "text",
              text: "Optiml is a data-heavy platform, with complex tables, charts, financial metrics and energy calculations. The challenge was to establish consistent patterns for presenting information clearly, helping users understand and interact with data without overwhelming them.",
            },
            {
              type: "heading",
              text: "Keeping design and code in sync",
            },
            {
              type: "text",
              text: "As the team and product grew, maintaining consistency became increasingly challenging. New components, exceptions and design decisions could easily create differences between Figma and the actual product. The system needed to evolve alongside the codebase rather than become a separate library that required constant manual updates.",
            },
            {
              type: "heading",
              text: "Designing for the age of AI",
            },
            {
              type: "text",
              text: "With AI becoming part of our workflow, a new challenge emerged: how could we make sure that AI-generated interfaces followed our design system?",
            },
            {
              type: "text",
              text: "There were many ways to connect design tokens, components, documentation and the codebase through AI skills. Finding an approach that worked for our team, reduced maintenance and kept everything up to date became part of the design challenge itself.",
            },
          ],
        },
        {
          title: "Approach",
          intro: [
            {
              type: "text",
              text: "Built from scratch in 2024, before AI became part of our design workflow, the design system lived in Figma libraries and documentation, connecting tokens, icons and components.",
            },
            {
              type: "text",
              text: "I set up a scalable token system based on shadcn/ui and React Native Reusables, designed to adapt across screen sizes. As the platform grew, so did the system: expanding our tokens, refining the visual identity, reorganising component libraries and keeping design and code in sync.",
            },
            {
              type: "heading",
              text: "Tokens first",
            },
            {
              type: "text",
              text: "I started with the decisions, before the components. Colour, type, spacing and radius live in tokens, and each component takes its values from them. Change the token, and every component follows.",
            },
            {
              type: "text",
              text: "Tailwind CSS becomes the single source of truth for styling, spacing, colours and responsive behaviour.",
            },
            {
              type: "heading",
              text: "Changing the system without breaking the product",
            },
            {
              type: "text",
              text: "The product was already in use, so we couldn’t replace everything at once. The frontend team and I planned and made the change together, on a four-month timeline split into small steps, one at a time.",
            },
            {
              type: "text",
              text: "I mapped the old styles to the new tokens, one by one, so we could make the switch without visual regressions. Working side by side with frontend, step by step, was how we avoided breaking the repository or the product, and kept this work from overloading the team.",
            },
          ],
          media: {
            src: "/photos/design-system/components-overview.webp",
            alt: "Overview of the design system in Figma: toggle, button and alert specs, core colours, typography, scale, border radius and tags.",
          },
          blocks: [],
        },
        {
          title: "Making it AI-ready",
          blocks: [
            {
              type: "text",
              text: "The challenge was not just building a design system, but keeping it alive as the product evolved. With AI becoming part of our design workflow, we needed a reliable way to ensure that generated interfaces followed the same standards as the existing product.",
            },
            {
              type: "text",
              text: "I created a dedicated GitHub repository, bringing together design tokens, components and documentation, and connected it to Claude Code. The idea was to give both people and AI tools a shared reference that could evolve alongside the product.",
            },
            {
              type: "flow",
              name: "build-a-screen",
              description: "Builds a working screen from a description.",
              asks: {
                label: "Someone says",
                text: "Build a settings page for notification preferences.",
              },
              reads: {
                label: "Reads",
                items: [
                  {
                    name: "Component rules",
                  },
                  {
                    name: "Design tokens",
                  },
                  {
                    name: "Content guidelines",
                    note: "when needed",
                  },
                  {
                    name: "Icon library",
                    note: "when needed",
                  },
                  {
                    name: "Screen checks",
                  },
                  {
                    name: "Product libraries",
                  },
                  {
                    name: "Your project",
                  },
                ],
              },
              steps: [
                {
                  who: "You",
                  text: "Describe the screen and which product it is for.",
                },
                {
                  who: "Claude",
                  text: "Plans the layout from existing patterns, before any styling.",
                },
                {
                  who: "Claude",
                  text: "Builds it with real components and tokens, noting why each token was chosen.",
                },
                {
                  who: "Check",
                  text: "Runs the screen checks. Claude fixes what they flag.",
                },
              ],
              loop: "Fix and check again",
              result: "A working prototype that already follows the system.",
            },
            {
              type: "flow",
              name: "build-a-screen",
              description: "The same skill, for a flow with several steps.",
              asks: {
                label: "Someone says",
                text: "Build an asset onboarding steps page.",
              },
              reads: {
                label: "Reads",
                items: [
                  {
                    name: "Component rules",
                  },
                  {
                    name: "Design tokens",
                  },
                  {
                    name: "Content guidelines",
                    note: "when needed",
                  },
                  {
                    name: "Icon library",
                    note: "when needed",
                  },
                  {
                    name: "Screen checks",
                  },
                  {
                    name: "Product libraries",
                  },
                  {
                    name: "Your project",
                  },
                ],
              },
              steps: [
                {
                  who: "You",
                  text: "List the steps for adding an asset and the details each one asks for.",
                },
                {
                  who: "Claude",
                  text: "Plans the order of the steps and how people move between them.",
                },
                {
                  who: "Claude",
                  text: "Builds each step with real form components, including empty and error states.",
                },
                {
                  who: "Check",
                  text: "Runs the screen checks on every step. Claude fixes what they flag.",
                },
              ],
              loop: "Fix and check again",
              result: "A clickable onboarding flow, ready to test with users.",
            },
            {
              type: "heading",
              text: "Prototyping with the real design system",
            },
            {
              type: "text",
              text: "I developed a set of skills and a shared Claude plugin that allows the product team to prototype using existing components, explore design patterns and ask questions about the system without having to start from scratch.",
            },
            {
              type: "heading",
              text: "Building, checking and correcting",
            },
            {
              type: "text",
              text: "Rather than relying on designers to manually review every AI-generated screen, I built automated checks that run in the background.",
            },
            {
              type: "text",
              text: "Claude builds a screen, checks its components, tokens, spacing and copy against our guidelines, and corrects inconsistencies before checking again.",
            },
            {
              type: "text",
              text: "This gives the team more freedom to experiment without compromising the consistency of the product.",
            },
          ],
        },
        {
          title: "Screens",
          blocks: [
            {
              type: "screens",
              wide: true,
              items: [
                {
                  title: "Tokens",
                  text: "Colour, type, spacing and radius, named by what they do.",
                  media: "/photos/design-system/tokens.webp",
                },
                {
                  title: "Components",
                  text: "The parts teams use every day, with their variants and states.",
                  media: "/videos/ds-components.mp4",
                },
                {
                  title: "Old to new",
                  text: "The mapping that guided the switch from the previous styles.",
                },
                {
                  title: "Documentation",
                  text: "What each part is for and when to use it, written for people and AI tools.",
                },
              ],
            },
          ],
        },
      ],
    },
    pt: {
      kicker: "Optiml",
      title: "Criando um design system e preparando-o para IA.",
      tags: ["Design system", "Tokens", "IA"],
      intro:
        "Criei o design system da Optiml do zero em 2024, estabelecendo as bases para um produto consistente e escalável.\n\nÀ medida que a plataforma crescia, ampliei o sistema de tokens, refinei a identidade visual e evoluí a biblioteca de componentes. Mais recentemente, adaptei o sistema para fluxos de trabalho assistidos por IA, mantendo design, documentação e código alinhados para que designers, devs e ferramentas de IA possam construir a partir das mesmas bases.",
      facts: [
        {
          label: "Meu papel",
          text: "Lead product designer",
        },
        {
          label: "Time",
          text: "Time de design e frontend",
        },
        {
          label: "O que eu fiz",
          text: "Design tokens, componentes, documentação e o mapeamento do sistema antigo para o novo. Também criei skills e plugins, para que tudo o que o Claude constrói seja conferido com o design system e as regras de conteúdo.",
        },
        {
          label: "Ano",
          text: "2024–2026",
        },
        {
          label: "Ferramentas",
          text: "Figma, Claude, GitBook",
        },
      ],
      sections: [
        {
          title: "Problema",
          blocks: [
            {
              type: "heading",
              text: "Quando a biblioteca de componentes ficou pequena",
            },
            {
              type: "text",
              text: "A nossa interface original foi construída com o Ant Design. À medida que o produto evoluía, a pouca flexibilidade da biblioteca nos limitava, e dependíamos cada vez mais de customizações. Junto com o time de engenharia, exploramos alternativas que nos dessem mais controle sobre a interface e deixassem o sistema mais fácil de ampliar e manter.",
            },
            {
              type: "text",
              text: "A IA aumentou a importância disso. Quando ferramentas ajudam a construir interfaces, elas precisam de regras que consigam ler. O que vive só na cabeça de quem desenhou, ou num arquivo do Figma sem explicação, uma ferramenta de IA só pode adivinhar.",
            },
            {
              type: "heading",
              text: "Deixar os dados mais fáceis de entender",
            },
            {
              type: "text",
              text: "A Optiml é uma plataforma com muitos dados: tabelas e gráficos complexos, métricas financeiras e cálculos de energia. O desafio era estabelecer padrões consistentes para apresentar as informações com clareza, ajudando os usuários a entender os dados e a interagir com eles sem se sentirem sobrecarregados.",
            },
            {
              type: "heading",
              text: "Manter design e código em sincronia",
            },
            {
              type: "text",
              text: "À medida que o time e o produto cresciam, manter a consistência ficava cada vez mais difícil. Novos componentes, exceções e decisões de design podiam facilmente criar diferenças entre o Figma e o produto real. O sistema precisava evoluir junto com o código, em vez de virar uma biblioteca separada que exigisse atualizações manuais constantes.",
            },
            {
              type: "heading",
              text: "Design na era da IA",
            },
            {
              type: "text",
              text: "Com a IA entrando no nosso fluxo de trabalho, surgiu um novo desafio: como garantir que as interfaces geradas por IA seguissem o nosso design system?",
            },
            {
              type: "text",
              text: "Havia muitas formas de conectar design tokens, componentes, documentação e código por meio de skills de IA. Encontrar uma abordagem que funcionasse para o nosso time, reduzisse a manutenção e mantivesse tudo atualizado virou parte do próprio desafio de design.",
            },
          ],
        },
        {
          title: "Abordagem",
          intro: [
            {
              type: "text",
              text: "Criado do zero em 2024, antes de a IA fazer parte do nosso fluxo de design, o design system vivia em bibliotecas do Figma e na documentação, conectando tokens, ícones e componentes.",
            },
            {
              type: "text",
              text: "Montei um sistema de tokens escalável, baseado em shadcn/ui e React Native Reusables, pensado para se adaptar a diferentes tamanhos de tela. A plataforma cresceu, e o sistema cresceu junto: ampliamos os tokens, refinamos a identidade visual, reorganizamos as bibliotecas de componentes e mantivemos design e código em sincronia.",
            },
            {
              type: "heading",
              text: "Tokens primeiro",
            },
            {
              type: "text",
              text: "Comecei pelas decisões, antes dos componentes. Cor, tipografia, espaço e raio ficam nos tokens, e cada componente tira deles os seus valores. Muda o token, e todos os componentes acompanham.",
            },
            {
              type: "text",
              text: "O Tailwind CSS passa a ser a única fonte de verdade para estilos, espaçamento, cores e comportamento responsivo.",
            },
            {
              type: "heading",
              text: "Mudar o sistema sem quebrar o produto",
            },
            {
              type: "text",
              text: "O produto já estava em uso, então não dava para trocar tudo de uma vez. O time de frontend e eu planejamos e fizemos a mudança juntos, em um cronograma de quatro meses dividido em etapas pequenas, uma de cada vez.",
            },
            {
              type: "text",
              text: "Mapeei os estilos antigos para os novos tokens, um a um, para fazer a troca sem regressões visuais. Trabalhar lado a lado com o frontend, etapa por etapa, foi o jeito de não quebrar o repositório nem o produto, e de não sobrecarregar o time com esse trabalho.",
            },
          ],
          media: {
            src: "/photos/design-system/components-overview.webp",
            alt: "Visão geral do design system no Figma: especificações de toggle, botão e alerta, cores, tipografia, escala, raio das bordas e etiquetas.",
          },
          blocks: [],
        },
        {
          title: "Preparando para IA",
          blocks: [
            {
              type: "text",
              text: "O desafio não era só criar um design system, mas mantê-lo vivo enquanto o produto evoluía. Com a IA entrando no nosso fluxo de design, precisávamos de um jeito confiável de garantir que as interfaces geradas seguissem os mesmos padrões do produto existente.",
            },
            {
              type: "text",
              text: "Criei um repositório dedicado no GitHub, reunindo design tokens, componentes e documentação, e o conectei ao Claude Code. A ideia era dar às pessoas e às ferramentas de IA uma referência em comum, que pudesse evoluir junto com o produto.",
            },
            {
              type: "flow",
              name: "build-a-screen",
              description:
                "Constrói uma tela funcional a partir de uma descrição.",
              asks: {
                label: "Alguém diz",
                text: "Crie uma página de configurações para as preferências de notificação.",
              },
              reads: {
                label: "Consulta",
                items: [
                  {
                    name: "Regras dos componentes",
                  },
                  {
                    name: "Design tokens",
                  },
                  {
                    name: "Diretrizes de conteúdo",
                    note: "quando preciso",
                  },
                  {
                    name: "Biblioteca de ícones",
                    note: "quando preciso",
                  },
                  {
                    name: "Verificações de tela",
                  },
                  {
                    name: "Bibliotecas do produto",
                  },
                  {
                    name: "O seu projeto",
                  },
                ],
              },
              steps: [
                {
                  who: "Você",
                  text: "Descreve a tela e diz para qual produto ela é.",
                },
                {
                  who: "Claude",
                  text: "Planeja o layout a partir de padrões existentes, antes de qualquer estilo.",
                },
                {
                  who: "Claude",
                  text: "Constrói com componentes e tokens reais, anotando por que escolheu cada token.",
                },
                {
                  who: "Verificação",
                  text: "Roda as verificações de tela. O Claude corrige o que elas apontam.",
                },
              ],
              loop: "Corrige e confere de novo",
              result: "Um protótipo funcional que já segue o sistema.",
            },
            {
              type: "flow",
              name: "build-a-screen",
              description: "A mesma skill, para um fluxo com várias etapas.",
              asks: {
                label: "Alguém diz",
                text: "Crie uma página com as etapas de onboarding de um ativo.",
              },
              reads: {
                label: "Consulta",
                items: [
                  {
                    name: "Regras dos componentes",
                  },
                  {
                    name: "Design tokens",
                  },
                  {
                    name: "Diretrizes de conteúdo",
                    note: "quando preciso",
                  },
                  {
                    name: "Biblioteca de ícones",
                    note: "quando preciso",
                  },
                  {
                    name: "Verificações de tela",
                  },
                  {
                    name: "Bibliotecas do produto",
                  },
                  {
                    name: "O seu projeto",
                  },
                ],
              },
              steps: [
                {
                  who: "Você",
                  text: "Lista as etapas para adicionar um ativo e os dados que cada uma pede.",
                },
                {
                  who: "Claude",
                  text: "Planeja a ordem das etapas e como as pessoas passam de uma para outra.",
                },
                {
                  who: "Claude",
                  text: "Constrói cada etapa com componentes de formulário reais, incluindo estados vazios e de erro.",
                },
                {
                  who: "Verificação",
                  text: "Roda as verificações de tela em cada etapa. O Claude corrige o que elas apontam.",
                },
              ],
              loop: "Corrige e confere de novo",
              result:
                "Um fluxo de onboarding clicável, pronto para testar com usuários.",
            },
            {
              type: "heading",
              text: "Prototipar com o design system real",
            },
            {
              type: "text",
              text: "Desenvolvi um conjunto de skills e um plugin do Claude compartilhado, que permite ao time de produto prototipar com os componentes existentes, explorar padrões de design e tirar dúvidas sobre o sistema sem precisar começar do zero.",
            },
            {
              type: "heading",
              text: "Construir, conferir e corrigir",
            },
            {
              type: "text",
              text: "Em vez de depender de designers para revisar manualmente cada tela gerada por IA, criei verificações automáticas que rodam em segundo plano.",
            },
            {
              type: "text",
              text: "O Claude constrói uma tela, confere componentes, tokens, espaçamento e textos com as nossas diretrizes e corrige as inconsistências antes de conferir de novo.",
            },
            {
              type: "text",
              text: "Isso dá ao time mais liberdade para experimentar sem comprometer a consistência do produto.",
            },
          ],
        },
        {
          title: "Telas",
          blocks: [
            {
              type: "screens",
              wide: true,
              items: [
                {
                  title: "Tokens",
                  text: "Cor, tipografia, espaço e raio, com nomes que dizem o que fazem.",
                  media: "/photos/design-system/tokens.webp",
                },
                {
                  title: "Componentes",
                  text: "As peças que os times usam todo dia, com variantes e estados.",
                  media: "/videos/ds-components.mp4",
                },
                {
                  title: "Do antigo para o novo",
                  text: "O mapeamento que guiou a troca dos estilos anteriores.",
                },
                {
                  title: "Documentação",
                  text: "Para que serve cada peça e quando usar, escrito para pessoas e ferramentas de IA.",
                },
              ],
            },
          ],
        },
      ],
    },
  },
  radicant: {
    film: {
      video: "/videos/radicant-app.mp4",
      poster: "/videos/radicant-poster.jpg",
      edge: 0.055,
    },
    en: {
      kicker: "radicant",
      title: "radicant. A banking app that shows its impact.",
      tags: ["Fintech", "App", "Sustainability"],
      intro:
        "radicant is a digital bank inspired by the UN’s Sustainable Development Goals. Its first app brings everyday banking and investing together, with the environmental impact shown next to the money. I designed that first version, from fintech research to the final interface and its design system.",
      facts: [
        {
          label: "Role",
          text: "UX/UI Designer",
        },
        {
          label: "Team",
          text: "With product and engineering",
        },
        {
          label: "Timeline",
          text: "Nov 2022 to May 2023",
        },
        {
          label: "Platform",
          text: "Mobile app",
        },
      ],
      sections: [
        {
          title: "Problem",
          blocks: [
            {
              type: "heading",
              text: "Banking apps show what you spend, not what it does to the planet",
            },
            {
              type: "text",
              text: "Open a banking app and you find balances, transactions and charts. The environmental effect of that money lives somewhere else, if it appears at all. radicant wanted to bring the two together, so customers could understand the impact of their spending and make more informed financial decisions.",
            },
            {
              type: "text",
              text: "The hard part was adding that layer without making everyday banking heavier.",
            },
            {
              type: "cards",
              columns: 4,
              items: [
                {
                  title: "Impact is out of sight",
                  text: "Balances and charts are everywhere. The footprint behind them is rarely shown.",
                },
                {
                  title: "The goals feel abstract",
                  text: "It’s hard to connect 17 global goals to a card payment or a fund.",
                },
                {
                  title: "Banking comes first",
                  text: "People open the app to pay, transfer or check a balance. That has to stay quick.",
                },
                {
                  title: "Investing adds weight",
                  text: "Performance, strategy and allocation bring numbers that few people read every day.",
                },
              ],
            },
          ],
        },
        {
          title: "Approach",
          blocks: [
            {
              type: "heading",
              text: "Put the impact where the money already is",
            },
            {
              type: "text",
              text: "The design follows three rules. Impact sits beside the amount, so nobody has to go looking for it. Everyday tasks stay at the top of the screen, within reach. And every screen is built from the same parts, so paying, saving and investing read as one product.",
            },
            {
              type: "text",
              text: "The starting point was research into fintech trends and usability patterns, with products like Nubank, Revolut, Wise and Alpian as references. What people already know stays familiar, and the new part gets the attention.",
            },
            {
              type: "stats",
              items: [
                {
                  value: "17",
                  label: "UN goals that inspired the bank",
                },
                {
                  value: "4",
                  label: "Core flows: sign-in, account, impact and investing",
                },
                {
                  value: "11",
                  label: "Topics mapped across the app’s main areas",
                },
              ],
            },
          ],
        },
        {
          title: "Procedure",
          blocks: [
            {
              type: "heading",
              text: "From a fintech benchmark to a reusable design system",
            },
            {
              type: "text",
              text: "I owned the research and design process, and worked with product and engineering to refine the experience through development. Each step narrowed the next one.",
            },
            {
              type: "cards",
              columns: 3,
              items: [
                {
                  title: "1. Research",
                  text: "Fintech trends and usability patterns, compared across four banking products, to learn which habits people already have.",
                },
                {
                  title: "2. Map",
                  text: "The app’s navigation and structure, organised around key banking tasks: overview, allocation, portfolio and settings.",
                },
                {
                  title: "3. Flows",
                  text: "The journeys for sign-in, account management, impact tracking and investing, drawn before any interface.",
                },
                {
                  title: "4. Wireframes",
                  text: "Grey screens to test hierarchy first: what comes on top, what sits in a tab and what can wait.",
                },
                {
                  title: "5. Interface",
                  text: "Wireframes turned into high-fidelity screens, with one visual language for money and for impact.",
                },
                {
                  title: "6. Refine",
                  text: "Adjustments with product and engineering during development, and a design system to keep the parts consistent.",
                },
              ],
            },
            {
              type: "stats",
              items: [
                {
                  value: "4",
                  label: "Banking products in the benchmark",
                },
                {
                  value: "7 months",
                  label: "From November 2022 to May 2023",
                },
                {
                  value: "1",
                  label: "Design system behind every screen",
                },
              ],
            },
          ],
        },
        {
          title: "Impact in view",
          blocks: [
            {
              type: "heading",
              text: "The footprint sits next to the franc",
            },
            {
              type: "text",
              text: "Each transaction carries its CO₂ value under the amount, so the effect of a payment is read in the same glance as its price. There’s no separate report to open and nothing new to learn.",
            },
            {
              type: "text",
              text: "In investing, the SDG score sums up how a portfolio relates to the goals, on a scale from −100 to +100. Below it, a chart breaks down which goals the invested companies contribute to.",
            },
            {
              type: "cards",
              columns: 4,
              items: [
                {
                  title: "CO₂ per payment",
                  text: "A value in kilos under every transaction, from a flight to a dinner.",
                },
                {
                  title: "Monthly footprint",
                  text: "The month’s total, split by travel, food, shopping and other.",
                },
                {
                  title: "SDG score",
                  text: "One number for the whole portfolio, from −100 to +100.",
                },
                {
                  title: "Sustain tab",
                  text: "Impact has its own place in the main menu, next to accounts and investing.",
                },
              ],
            },
          ],
        },
        {
          title: "Screens",
          blocks: [
            {
              type: "heading",
              text: "Each screen answers one question",
            },
            {
              type: "text",
              text: "How much do I have, where did it go, what did it cost the planet, and is my money growing? Every screen takes one of those questions, puts the answer on top and leaves the detail below.",
            },
            {
              type: "screens",
              items: [
                {
                  title: "Account",
                  text: "The balance comes first, with pay, transfer and scan right under it. Activity, upcoming payments, cards and pockets are one tap away.",
                },
                {
                  title: "Your footprint",
                  text: "The month’s CO₂ as a single figure, the categories behind it and the option to offset it.",
                },
                {
                  title: "Pockets",
                  text: "Savings split by goal. A ring around each icon shows how close it is to the target.",
                },
                {
                  title: "Cards",
                  text: "The card, its status and four quick actions: freeze, PIN, limits and security.",
                },
                {
                  title: "Payment",
                  text: "One field after another, with the available amount and the execution date next to where they matter.",
                },
                {
                  title: "Performance",
                  text: "The chart, the time range and the investment strategy, with its risk level in plain words.",
                },
                {
                  title: "SDG score",
                  text: "The score as a gauge, followed by the goals the invested companies contribute to and the share of each one.",
                },
              ],
            },
          ],
        },
        {
          title: "Under the hood",
          blocks: [
            {
              type: "cards",
              columns: 3,
              items: [
                {
                  title: "One header for every account",
                  text: "Account name, balance and actions always sit in the same place, so switching accounts never means relearning the screen.",
                },
                {
                  title: "Tabs before menus",
                  text: "Related content stays in a row of tabs under the balance, so people move sideways, not in and out of pages.",
                },
                {
                  title: "Three main places",
                  text: "Account, impact and investing share one floating bar that stays within thumb reach.",
                },
                {
                  title: "Colour with a job",
                  text: "Deep green for the brand and the main action, light surfaces for reading, and warm tones only for categories.",
                },
                {
                  title: "Swiss by default",
                  text: "Amounts follow the local format, with CHF, the apostrophe and smaller decimals, so long numbers stay easy to scan.",
                },
                {
                  title: "Reusable parts",
                  text: "Buttons, tabs, cards and list rows come from the same design system, ready for the next feature.",
                },
              ],
            },
          ],
        },
        {
          title: "Reflection",
          blocks: [
            {
              type: "heading",
              text: "Impact works best when it feels ordinary",
            },
            {
              type: "text",
              text: "The most useful decision was also the simplest one: put the CO₂ value under the price. It needs no explanation, it doesn’t judge anyone and it shows up exactly when people are thinking about their money.",
            },
            {
              type: "text",
              text: "Designing a first version also taught me to protect the basics. A bank can only ask people to care about something new once paying, saving and checking a balance work without thinking.",
            },
          ],
        },
      ],
    },
    pt: {
      kicker: "radicant",
      title: "radicant. Um app de banco que mostra o seu impacto.",
      tags: ["Fintech", "App", "Sustentabilidade"],
      intro:
        "A radicant é um banco digital inspirado nos Objetivos de Desenvolvimento Sustentável da ONU. O primeiro app junta as finanças do dia a dia e os investimentos, com o impacto ambiental ao lado do dinheiro. Desenhei essa primeira versão, da pesquisa em fintech à interface final e ao design system.",
      facts: [
        {
          label: "Papel",
          text: "UX/UI Designer",
        },
        {
          label: "Time",
          text: "Com produto e engenharia",
        },
        {
          label: "Período",
          text: "Nov 2022 a mai 2023",
        },
        {
          label: "Plataforma",
          text: "App mobile",
        },
      ],
      sections: [
        {
          title: "Problema",
          blocks: [
            {
              type: "heading",
              text: "Apps de banco mostram o que você gasta, não o efeito disso no planeta",
            },
            {
              type: "text",
              text: "Abra um app de banco e você encontra saldos, transações e gráficos. O efeito ambiental desse dinheiro fica em outro lugar, quando aparece. A radicant queria juntar os dois, para que os clientes entendessem o impacto dos seus gastos e tomassem decisões financeiras mais informadas.",
            },
            {
              type: "text",
              text: "O difícil era somar essa camada sem deixar o banco do dia a dia mais pesado.",
            },
            {
              type: "cards",
              columns: 4,
              items: [
                {
                  title: "O impacto não aparece",
                  text: "Saldos e gráficos estão em todo lugar. A pegada por trás deles quase nunca é mostrada.",
                },
                {
                  title: "Os objetivos são abstratos",
                  text: "É difícil ligar 17 objetivos globais a uma compra no cartão ou a um fundo.",
                },
                {
                  title: "O banco vem primeiro",
                  text: "As pessoas abrem o app para pagar, transferir ou ver o saldo. Isso tem de continuar rápido.",
                },
                {
                  title: "Investir pesa mais",
                  text: "Desempenho, estratégia e alocação trazem números que pouca gente lê todo dia.",
                },
              ],
            },
          ],
        },
        {
          title: "Abordagem",
          blocks: [
            {
              type: "heading",
              text: "Colocar o impacto onde o dinheiro já está",
            },
            {
              type: "text",
              text: "O design segue três regras. O impacto fica ao lado do valor, para ninguém precisar procurar. As tarefas do dia a dia ficam no topo da tela, ao alcance. E todas as telas usam as mesmas peças, para que pagar, guardar e investir pareçam um produto só.",
            },
            {
              type: "text",
              text: "O ponto de partida foi uma pesquisa sobre tendências de fintech e padrões de usabilidade, com produtos como Nubank, Revolut, Wise e Alpian como referência. O que as pessoas já conhecem continua familiar, e a parte nova recebe a atenção.",
            },
            {
              type: "stats",
              items: [
                {
                  value: "17",
                  label: "Objetivos da ONU que inspiraram o banco",
                },
                {
                  value: "4",
                  label:
                    "Fluxos principais: login, conta, impacto e investimentos",
                },
                {
                  value: "11",
                  label: "Temas mapeados nas áreas principais do app",
                },
              ],
            },
          ],
        },
        {
          title: "Processo",
          blocks: [
            {
              type: "heading",
              text: "De um benchmark de fintechs a um design system reutilizável",
            },
            {
              type: "text",
              text: "Conduzi a pesquisa e o processo de design, e trabalhei com produto e engenharia para refinar a experiência durante o desenvolvimento. Cada etapa reduziu as dúvidas da seguinte.",
            },
            {
              type: "cards",
              columns: 3,
              items: [
                {
                  title: "1. Pesquisar",
                  text: "Tendências de fintech e padrões de usabilidade, comparados em quatro produtos bancários, para saber que hábitos as pessoas já têm.",
                },
                {
                  title: "2. Mapear",
                  text: "A navegação e a estrutura do app, organizadas em torno das principais tarefas: visão geral, alocação, portfólio e ajustes.",
                },
                {
                  title: "3. Fluxos",
                  text: "As jornadas de login, gestão da conta, acompanhamento do impacto e investimentos, desenhadas antes da interface.",
                },
                {
                  title: "4. Wireframes",
                  text: "Telas em cinza para testar primeiro a hierarquia: o que fica no topo, o que vai numa aba e o que pode esperar.",
                },
                {
                  title: "5. Interface",
                  text: "Wireframes transformados em telas de alta fidelidade, com uma só linguagem visual para o dinheiro e para o impacto.",
                },
                {
                  title: "6. Refinar",
                  text: "Ajustes com produto e engenharia durante o desenvolvimento, e um design system para manter as peças consistentes.",
                },
              ],
            },
            {
              type: "stats",
              items: [
                {
                  value: "4",
                  label: "Produtos bancários no benchmark",
                },
                {
                  value: "7 meses",
                  label: "De novembro de 2022 a maio de 2023",
                },
                {
                  value: "1",
                  label: "Design system por trás de todas as telas",
                },
              ],
            },
          ],
        },
        {
          title: "Impacto à vista",
          blocks: [
            {
              type: "heading",
              text: "A pegada fica ao lado do franco",
            },
            {
              type: "text",
              text: "Cada transação traz o valor de CO₂ embaixo da quantia, então o efeito de um pagamento é lido no mesmo olhar que o preço. Não há relatório separado para abrir nem nada novo para aprender.",
            },
            {
              type: "text",
              text: "Nos investimentos, o score ODS resume a relação do portfólio com os objetivos, numa escala de −100 a +100. Embaixo, um gráfico mostra para quais objetivos as empresas investidas contribuem.",
            },
            {
              type: "cards",
              columns: 4,
              items: [
                {
                  title: "CO₂ por pagamento",
                  text: "Um valor em quilos embaixo de cada transação, de um voo a um jantar.",
                },
                {
                  title: "Pegada do mês",
                  text: "O total do mês, dividido em viagem, comida, compras e outros.",
                },
                {
                  title: "Score ODS",
                  text: "Um número para o portfólio inteiro, de −100 a +100.",
                },
                {
                  title: "Aba de impacto",
                  text: "O impacto tem lugar próprio no menu principal, ao lado de contas e investimentos.",
                },
              ],
            },
          ],
        },
        {
          title: "Telas",
          blocks: [
            {
              type: "heading",
              text: "Cada tela responde a uma pergunta",
            },
            {
              type: "text",
              text: "Quanto eu tenho, para onde foi, quanto custou ao planeta e o meu dinheiro está crescendo? Cada tela pega uma dessas perguntas, põe a resposta no topo e deixa o detalhe embaixo.",
            },
            {
              type: "screens",
              items: [
                {
                  title: "Conta",
                  text: "O saldo vem primeiro, com pagar, transferir e escanear logo abaixo. Atividade, próximos pagamentos, cartões e pockets ficam a um toque.",
                },
                {
                  title: "Sua pegada",
                  text: "O CO₂ do mês num número só, as categorias por trás dele e a opção de compensar.",
                },
                {
                  title: "Pockets",
                  text: "Economias separadas por objetivo. Um anel em volta de cada ícone mostra quanto falta para a meta.",
                },
                {
                  title: "Cartões",
                  text: "O cartão, o seu status e quatro ações rápidas: congelar, PIN, limites e segurança.",
                },
                {
                  title: "Pagamento",
                  text: "Um campo depois do outro, com o valor disponível e a data de execução perto de onde importam.",
                },
                {
                  title: "Desempenho",
                  text: "O gráfico, o período e a estratégia de investimento, com o nível de risco em palavras simples.",
                },
                {
                  title: "Score ODS",
                  text: "O score num medidor, seguido dos objetivos para os quais as empresas investidas contribuem e do peso de cada um.",
                },
              ],
            },
          ],
        },
        {
          title: "Por dentro",
          blocks: [
            {
              type: "cards",
              columns: 3,
              items: [
                {
                  title: "Um topo para todas as contas",
                  text: "Nome da conta, saldo e ações ficam sempre no mesmo lugar, então trocar de conta não obriga a reaprender a tela.",
                },
                {
                  title: "Abas antes de menus",
                  text: "O conteúdo relacionado fica numa linha de abas embaixo do saldo, e a pessoa anda para o lado sem entrar e sair de páginas.",
                },
                {
                  title: "Três lugares principais",
                  text: "Conta, impacto e investimentos dividem uma barra flutuante, ao alcance do polegar.",
                },
                {
                  title: "Cor com função",
                  text: "Verde profundo para a marca e a ação principal, superfícies claras para ler e tons quentes só para as categorias.",
                },
                {
                  title: "Suíço por padrão",
                  text: "Os valores seguem o formato local, com CHF, apóstrofo e centavos menores, para números longos serem fáceis de ler.",
                },
                {
                  title: "Peças reutilizáveis",
                  text: "Botões, abas, cartões e linhas de lista vêm do mesmo design system, prontos para a próxima função.",
                },
              ],
            },
          ],
        },
        {
          title: "Reflexão",
          blocks: [
            {
              type: "heading",
              text: "O impacto funciona melhor quando parece normal",
            },
            {
              type: "text",
              text: "A decisão mais útil foi também a mais simples: pôr o valor de CO₂ embaixo do preço. Não precisa de explicação, não julga ninguém e aparece justo quando a pessoa está pensando no seu dinheiro.",
            },
            {
              type: "text",
              text: "Desenhar uma primeira versão também me ensinou a proteger o básico. Um banco só pode pedir atenção para algo novo quando pagar, guardar e ver o saldo já funcionam sem pensar.",
            },
          ],
        },
      ],
    },
  },
  mozart: {
    film: {
      video: "/videos/mozart-app.mp4",
      poster: "/videos/mozart-poster.jpg",
      edge: 0.028,
    },
    en: {
      kicker: "Mozart",
      title: "Mozart. Complex product data, easy to find and understand.",
      tags: ["DataPlatform", "Desktop"],
      intro:
        "Mozart is an internal platform that helps Philip Morris International teams organise, explore and understand complex data about IQOS products. I led its design end to end, from the business challenge and the data structures to the final interface, and created the design system behind it.",
      facts: [
        {
          label: "Role",
          text: "Senior Experience Designer",
        },
        {
          label: "Team",
          text: "Merkle DACH, for PMI",
        },
        {
          label: "Timeline",
          text: "2022",
        },
        {
          label: "Platform",
          text: "Internal desktop platform",
        },
      ],
      sections: [
        {
          title: "Problem",
          blocks: [
            {
              type: "heading",
              text: "The data was there. Finding it and reading it was the problem",
            },
            {
              type: "text",
              text: "Every IQOS product carries a chain of information: the device, what it’s made of, the firmware it runs, how that firmware is configured and whether it was approved. Internal teams depended on that chain, but struggled to interpret how its parts were connected.",
            },
            {
              type: "text",
              text: "Mozart had to make those structures readable without hiding the detail that experts need.",
            },
            {
              type: "cards",
              columns: 4,
              items: [
                {
                  title: "Everything is connected",
                  text: "Products, devices, firmware and releases depend on each other, and one change affects the rest.",
                },
                {
                  title: "IDs say very little",
                  text: "Records are identified by long codes that mean nothing without their context.",
                },
                {
                  title: "Status decides the work",
                  text: "A version can be pending, approved, failed or rejected, and each one asks for a different action.",
                },
                {
                  title: "Order matters",
                  text: "When a device matches more than one condition, priority decides which firmware wins.",
                },
              ],
            },
          ],
        },
        {
          title: "Approach",
          blocks: [
            {
              type: "heading",
              text: "Understand the data model first, then design the screens",
            },
            {
              type: "text",
              text: "The design follows three rules. The structure of the product mirrors the structure of the data, so the menu makes sense to the people who know it. Status always comes before detail. And every record shows its context, so an ID is never alone on the screen.",
            },
            {
              type: "text",
              text: "Mapping the data came first: what exists, how it relates and which field identifies it. That map became the base for the navigation, the tables and the names used in the interface.",
            },
            {
              type: "stats",
              items: [
                {
                  value: "7",
                  label: "Entities in the data map",
                },
                {
                  value: "7",
                  label: "Relationships between them",
                },
                {
                  value: "3",
                  label: "Domains: hardware, firmware and release pipeline",
                },
              ],
            },
          ],
        },
        {
          title: "Procedure",
          blocks: [
            {
              type: "heading",
              text: "From raw structures to one consistent platform",
            },
            {
              type: "text",
              text: "I led the work end to end, and each step answered one question before the next one started: what is this data, who needs it, and what do they do with it?",
            },
            {
              type: "cards",
              columns: 3,
              items: [
                {
                  title: "1. Understand",
                  text: "The business challenge, how product data was structured and where internal teams had trouble interpreting it.",
                },
                {
                  title: "2. Map",
                  text: "Entities, relationships and key fields in one view, to agree on what each thing is and what it’s called.",
                },
                {
                  title: "3. Prioritise",
                  text: "Complex structures turned into clear visual hierarchies: what to see first, what to compare and what to open.",
                },
                {
                  title: "4. Explore",
                  text: "Interactions to discover, review and understand product data, from a single device to every configuration.",
                },
                {
                  title: "5. Design",
                  text: "The final interface, with the same logic for navigation, tables, forms and review across the platform.",
                },
                {
                  title: "6. Systemise",
                  text: "A design system with the components, states and colours needed to keep Mozart consistent as it grows.",
                },
              ],
            },
            {
              type: "stats",
              items: [
                {
                  value: "4",
                  label: "Review states, visible from the dashboard",
                },
                {
                  value: "3",
                  label: "Steps to set up a firmware configuration",
                },
                {
                  value: "1",
                  label: "Design system for the whole platform",
                },
              ],
            },
          ],
        },
        {
          title: "Status first",
          blocks: [
            {
              type: "heading",
              text: "Know where every version stands before opening it",
            },
            {
              type: "text",
              text: "The dashboard opens with four numbers, one for each review state, with a ring that shows its share of the total. The question most people arrive with is answered before the first click.",
            },
            {
              type: "text",
              text: "The same four states follow the data everywhere. They use one label and one colour in tables, cards, notifications and detail pages, so a status is recognised without being read.",
            },
            {
              type: "cards",
              columns: 4,
              items: [
                {
                  title: "Approved",
                  text: "Reviewed and ready for its environment and release date.",
                },
                {
                  title: "Pending review",
                  text: "Waiting for someone, with a counter in the menu so it isn’t forgotten.",
                },
                {
                  title: "Failed",
                  text: "Stopped by a technical issue, with the reason on the card.",
                },
                {
                  title: "Rejected",
                  text: "Reviewed and sent back, with who decided and when.",
                },
              ],
            },
          ],
        },
        {
          title: "Screens",
          blocks: [
            {
              type: "heading",
              text: "One place for each job",
            },
            {
              type: "text",
              text: "Some people need the overview, others need one device, and others need to configure and approve. Each screen serves one of those jobs, and they all share the same frame.",
            },
            {
              type: "screens",
              items: [
                {
                  title: "Dashboard",
                  text: "Review states, the latest configurations and the release calendar, side by side.",
                },
                {
                  title: "Device Checker",
                  text: "Enter a device ID and see everything Mozart knows about it: general data, materials, activity and firmware.",
                },
                {
                  title: "Firmware configuration",
                  text: "Every version in one table, with search, filters and a tab for what’s waiting for review.",
                },
                {
                  title: "Prioritisation",
                  text: "Conditions are dragged into order. They’re checked from top to bottom, and the first match decides the firmware.",
                },
                {
                  title: "Release calendar",
                  text: "Release days are marked on the month, with the next releases, times and environments listed below.",
                },
                {
                  title: "Notifications",
                  text: "New, deleted and approved versions, each with its firmware number, product ID and time.",
                },
                {
                  title: "Design system",
                  text: "Buttons, statuses, alerts, cards, menus and steppers, documented together so new screens start from the same parts.",
                },
              ],
            },
          ],
        },
        {
          title: "Under the hood",
          blocks: [
            {
              type: "cards",
              columns: 3,
              items: [
                {
                  title: "A sidebar that stays",
                  text: "Reporting on top, profile below. The dark sidebar keeps every section in the same place on every page.",
                },
                {
                  title: "Search by ID",
                  text: "Firmware and product IDs can be searched from any screen, because that’s how teams talk about them.",
                },
                {
                  title: "Colour plus label",
                  text: "Every status has a colour and a word, so meaning never depends on colour alone.",
                },
                {
                  title: "Steps for long tasks",
                  text: "Details, configuration and preview. A stepper shows what’s done and what’s left before anything is sent.",
                },
                {
                  title: "Cards for decisions",
                  text: "Version, device, author and date in one card, with the next action right below them.",
                },
                {
                  title: "Messages that help",
                  text: "Alerts say what happened in plain words, whether a code is invalid or a group was updated.",
                },
              ],
            },
          ],
        },
        {
          title: "Reflection",
          blocks: [
            {
              type: "heading",
              text: "Clarity starts before the interface",
            },
            {
              type: "text",
              text: "The map of the data did more for Mozart than any single screen. Once it was clear what each thing was and how it related to the rest, many interface decisions almost made themselves.",
            },
            {
              type: "text",
              text: "It also showed me that simple doesn’t mean less. Experts need the detail. The work is to decide what comes first, and to make the rest easy to reach.",
            },
          ],
        },
      ],
    },
    pt: {
      kicker: "Mozart",
      title:
        "Mozart. Dados complexos de produto, fáceis de encontrar e entender.",
      tags: ["PlataformaDeDados", "Desktop"],
      intro:
        "O Mozart é uma plataforma interna que ajuda os times da Philip Morris International a organizar, explorar e entender dados complexos dos produtos IQOS. Liderei o design de ponta a ponta, do desafio de negócio e das estruturas de dados à interface final, e criei o design system por trás dela.",
      facts: [
        {
          label: "Papel",
          text: "Senior Experience Designer",
        },
        {
          label: "Time",
          text: "Merkle DACH, para a PMI",
        },
        {
          label: "Período",
          text: "2022",
        },
        {
          label: "Plataforma",
          text: "Plataforma interna, desktop",
        },
      ],
      sections: [
        {
          title: "Problema",
          blocks: [
            {
              type: "heading",
              text: "Os dados existiam. Encontrar e entender é que era o problema",
            },
            {
              type: "text",
              text: "Cada produto IQOS carrega uma cadeia de informações: o dispositivo, do que ele é feito, o firmware que usa, como esse firmware é configurado e se foi aprovado. Os times internos dependiam dessa cadeia, mas tinham dificuldade para interpretar como as partes se ligavam.",
            },
            {
              type: "text",
              text: "O Mozart precisava deixar essas estruturas legíveis sem esconder o detalhe de que os especialistas precisam.",
            },
            {
              type: "cards",
              columns: 4,
              items: [
                {
                  title: "Tudo está ligado",
                  text: "Produtos, dispositivos, firmware e lançamentos dependem uns dos outros, e uma mudança afeta o resto.",
                },
                {
                  title: "IDs dizem pouco",
                  text: "Os registros são identificados por códigos longos, que não significam nada sem contexto.",
                },
                {
                  title: "O status decide o trabalho",
                  text: "Uma versão pode estar pendente, aprovada, com falha ou rejeitada, e cada caso pede uma ação.",
                },
                {
                  title: "A ordem importa",
                  text: "Quando um dispositivo atende a mais de uma condição, a prioridade decide qual firmware vale.",
                },
              ],
            },
          ],
        },
        {
          title: "Abordagem",
          blocks: [
            {
              type: "heading",
              text: "Entender primeiro o modelo de dados, depois desenhar as telas",
            },
            {
              type: "text",
              text: "O design segue três regras. A estrutura do produto espelha a estrutura dos dados, para o menu fazer sentido a quem os conhece. O status vem sempre antes do detalhe. E todo registro mostra o seu contexto, para um ID nunca aparecer sozinho na tela.",
            },
            {
              type: "text",
              text: "O mapa dos dados veio antes: o que existe, como se relaciona e que campo identifica cada coisa. Ele virou a base da navegação, das tabelas e dos nomes usados na interface.",
            },
            {
              type: "stats",
              items: [
                {
                  value: "7",
                  label: "Entidades no mapa de dados",
                },
                {
                  value: "7",
                  label: "Relações entre elas",
                },
                {
                  value: "3",
                  label: "Domínios: hardware, firmware e fluxo de lançamento",
                },
              ],
            },
          ],
        },
        {
          title: "Processo",
          blocks: [
            {
              type: "heading",
              text: "De estruturas brutas a uma plataforma consistente",
            },
            {
              type: "text",
              text: "Liderei o trabalho de ponta a ponta, e cada etapa respondeu a uma pergunta antes de a próxima começar: que dados são esses, quem precisa deles e o que faz com eles?",
            },
            {
              type: "cards",
              columns: 3,
              items: [
                {
                  title: "1. Entender",
                  text: "O desafio de negócio, como os dados de produto estavam estruturados e onde os times internos tinham dificuldade para interpretá-los.",
                },
                {
                  title: "2. Mapear",
                  text: "Entidades, relações e campos principais numa visão só, para combinar o que é cada coisa e como se chama.",
                },
                {
                  title: "3. Priorizar",
                  text: "Estruturas complexas transformadas em hierarquias visuais claras: o que ver primeiro, o que comparar e o que abrir.",
                },
                {
                  title: "4. Explorar",
                  text: "Interações para descobrir, revisar e entender os dados, de um único dispositivo a todas as configurações.",
                },
                {
                  title: "5. Desenhar",
                  text: "A interface final, com a mesma lógica de navegação, tabelas, formulários e revisão em toda a plataforma.",
                },
                {
                  title: "6. Sistematizar",
                  text: "Um design system com os componentes, estados e cores para manter o Mozart consistente enquanto cresce.",
                },
              ],
            },
            {
              type: "stats",
              items: [
                {
                  value: "4",
                  label: "Estados de revisão, visíveis no dashboard",
                },
                {
                  value: "3",
                  label: "Etapas para configurar um firmware",
                },
                {
                  value: "1",
                  label: "Design system para a plataforma toda",
                },
              ],
            },
          ],
        },
        {
          title: "Status primeiro",
          blocks: [
            {
              type: "heading",
              text: "Saber em que pé está cada versão antes de abrir",
            },
            {
              type: "text",
              text: "O dashboard abre com quatro números, um para cada estado de revisão, com um anel que mostra a sua parte do total. A pergunta com que a maioria chega é respondida antes do primeiro clique.",
            },
            {
              type: "text",
              text: "Os mesmos quatro estados acompanham os dados em todo lugar. Usam um só rótulo e uma só cor em tabelas, cartões, notificações e páginas de detalhe, e o status é reconhecido sem precisar ser lido.",
            },
            {
              type: "cards",
              columns: 4,
              items: [
                {
                  title: "Aprovado",
                  text: "Revisado e pronto para o seu ambiente e data de lançamento.",
                },
                {
                  title: "Em revisão",
                  text: "À espera de alguém, com um contador no menu para não ser esquecido.",
                },
                {
                  title: "Com falha",
                  text: "Parado por um problema técnico, com o motivo no cartão.",
                },
                {
                  title: "Rejeitado",
                  text: "Revisado e devolvido, com quem decidiu e quando.",
                },
              ],
            },
          ],
        },
        {
          title: "Telas",
          blocks: [
            {
              type: "heading",
              text: "Um lugar para cada tarefa",
            },
            {
              type: "text",
              text: "Algumas pessoas precisam da visão geral, outras de um dispositivo, e outras de configurar e aprovar. Cada tela atende a uma dessas tarefas, e todas têm a mesma estrutura.",
            },
            {
              type: "screens",
              items: [
                {
                  title: "Dashboard",
                  text: "Estados de revisão, últimas configurações e calendário de lançamentos, lado a lado.",
                },
                {
                  title: "Device Checker",
                  text: "Digite o ID de um dispositivo e veja tudo o que o Mozart sabe dele: dados gerais, materiais, atividade e firmware.",
                },
                {
                  title: "Configuração de firmware",
                  text: "Todas as versões numa tabela, com busca, filtros e uma aba para o que espera revisão.",
                },
                {
                  title: "Priorização",
                  text: "As condições são arrastadas para a ordem certa. São verificadas de cima para baixo, e a primeira que bate decide o firmware.",
                },
                {
                  title: "Calendário de lançamentos",
                  text: "Os dias de lançamento ficam marcados no mês, com os próximos, horários e ambientes listados embaixo.",
                },
                {
                  title: "Notificações",
                  text: "Versões novas, apagadas e aprovadas, cada uma com número do firmware, ID do produto e hora.",
                },
                {
                  title: "Design system",
                  text: "Botões, status, alertas, cartões, menus e etapas documentados juntos, para telas novas partirem das mesmas peças.",
                },
              ],
            },
          ],
        },
        {
          title: "Por dentro",
          blocks: [
            {
              type: "cards",
              columns: 3,
              items: [
                {
                  title: "Um menu que não sai do lugar",
                  text: "Relatórios em cima, perfil embaixo. A barra lateral escura mantém cada seção no mesmo lugar em todas as páginas.",
                },
                {
                  title: "Busca por ID",
                  text: "IDs de firmware e de produto podem ser buscados de qualquer tela, porque é assim que os times falam deles.",
                },
                {
                  title: "Cor mais rótulo",
                  text: "Todo status tem uma cor e uma palavra, então o significado nunca depende só da cor.",
                },
                {
                  title: "Etapas para tarefas longas",
                  text: "Detalhes, configuração e prévia. As etapas mostram o que foi feito e o que falta antes de enviar.",
                },
                {
                  title: "Cartões para decidir",
                  text: "Versão, dispositivo, autor e data num cartão só, com a próxima ação logo abaixo.",
                },
                {
                  title: "Mensagens que ajudam",
                  text: "Os alertas dizem o que aconteceu em palavras simples, seja um código inválido ou um grupo atualizado.",
                },
              ],
            },
          ],
        },
        {
          title: "Reflexão",
          blocks: [
            {
              type: "heading",
              text: "A clareza começa antes da interface",
            },
            {
              type: "text",
              text: "O mapa dos dados fez mais pelo Mozart do que qualquer tela sozinha. Quando ficou claro o que era cada coisa e como se ligava ao resto, muitas decisões de interface quase se tomaram sozinhas.",
            },
            {
              type: "text",
              text: "Também me mostrou que simples não quer dizer menos. Especialistas precisam do detalhe. O trabalho é decidir o que vem primeiro e deixar o resto fácil de alcançar.",
            },
          ],
        },
      ],
    },
  },
})
