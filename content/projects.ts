// Cases do portfólio. Para criar outro, copie um bloco e troque textos, vídeo e imagens.
import type { Lang } from "@/content/site"

export type ProjectText = {
  phrase: string
  keywords: string[]
  summary: string
  facts: { label: string; text: string }[]
  highlights: { title: string; text: string }[]
}

export type ProjectTag = "fintech" | "ds"

export type HighlightIcon =
  | "bookSearch"
  | "workflow"
  | "route"
  | "bookType"
  | "fileDatabase"
  | "layoutDashboard"
  | "squareDashedSearch"
  | "wallpaper"

export type Project = {
  id: string
  name: string
  short: string
  year: string
  tags: ProjectTag[]
  video: string
  poster: string
  highlightImages: string[]
  highlightIcons: HighlightIcon[]
} & Record<Lang, ProjectText>

export const PROJECTS: Project[] = [
  {
    id: "radicant",
    name: "radicant — Sustainable Banking App",
    short: "radicant app",
    year: "2022–23",
    tags: ["fintech", "ds"],
    video: "/videos/radicant-app.mp4",
    poster: "/videos/radicant-poster.jpg",
    highlightImages: [
      "/photos/radicant/radicant-hl-benchmark-v2.jpg",
      "/photos/radicant/radicant-hl-pockets-cards-v3.jpg",
      "/photos/radicant/radicant-hl-architecture.jpg",
      "/photos/radicant/radicant-hl-wireframes.jpg",
    ],
    highlightIcons: ["bookSearch", "workflow", "route", "bookType"],
    en: {
      phrase: "A digital bank where every account shows its impact.",
      keywords: ["Fintech", "App", "Sustainability"],
      summary:
        "Radicant’s first banking app brings sustainability into everyday finance. Inspired by the UN’s Sustainable Development Goals, it helps customers understand the environmental impact of their spending and make more informed financial decisions.",
      facts: [
        {
          label: "Role & collaboration",
          text: "As the UX/UI Designer, I owned the research and design process, from fintech research to the final interface and design system. I collaborated with the product and engineering teams to refine the experience through development.",
        },
        {
          label: "Objective",
          text: "Make the environmental impact of everyday banking visible and help customers make informed financial choices.",
        },
      ],
      highlights: [
        {
          title: "Fintech research",
          text: "Researched fintech trends and usability patterns to inform the banking experience.",
        },
        {
          title: "Information architecture",
          text: "Defined the app’s navigation and structure around key banking tasks.",
        },
        {
          title: "Core flows",
          text: "Designed journeys for sign-in, account management, impact tracking and investing.",
        },
        {
          title: "UI & design system",
          text: "Turned wireframes into high fidelity interfaces and built a reusable design system.",
        },
      ],
    },
    pt: {
      phrase: "Um banco digital em que cada conta mostra o seu impacto.",
      keywords: ["Fintech", "App", "Sustentabilidade"],
      summary:
        "O primeiro app bancário da radicant traz a sustentabilidade para as finanças do dia a dia. Inspirado nos Objetivos de Desenvolvimento Sustentável da ONU, ajuda os clientes a entender o impacto ambiental dos seus gastos e a tomar decisões financeiras mais informadas.",
      facts: [
        {
          label: "Papel e colaboração",
          text: "Como UX/UI Designer, conduzi a pesquisa e o processo de design, da pesquisa em fintech à interface final e ao design system. Colaborei com os times de produto e engenharia para refinar a experiência durante o desenvolvimento.",
        },
        {
          label: "Objetivo",
          text: "Tornar visível o impacto ambiental das operações bancárias do dia a dia e ajudar os clientes a fazer escolhas financeiras informadas.",
        },
      ],
      highlights: [
        {
          title: "Pesquisa em fintech",
          text: "Pesquisei tendências de fintech e padrões de usabilidade para orientar a experiência bancária.",
        },
        {
          title: "Arquitetura de informação",
          text: "Defini a navegação e a estrutura do app em torno das principais tarefas bancárias.",
        },
        {
          title: "Fluxos principais",
          text: "Desenhei as jornadas de login, gestão da conta, acompanhamento do impacto e investimentos.",
        },
        {
          title: "UI & design system",
          text: "Transformei wireframes em interfaces de alta fidelidade e criei um design system reutilizável.",
        },
      ],
    },
  },
  {
    id: "mozart",
    name: "Mozart — Philip Morris International",
    short: "Mozart",
    year: "2022",
    tags: ["ds"],
    video: "/videos/mozart-app.mp4",
    poster: "/videos/mozart-poster.jpg",
    highlightImages: [
      "/photos/mozart/mozart-hl-understanding-data.jpg",
      "/photos/mozart/mozart-hl-complexity.jpg",
      "/photos/mozart/mozart-hl-product-exploration.jpg",
      "/photos/mozart/mozart-hl-visual-language.jpg",
    ],
    highlightIcons: [
      "fileDatabase",
      "layoutDashboard",
      "squareDashedSearch",
      "wallpaper",
    ],
    en: {
      phrase: "Complex product data, easy to find and understand.",
      keywords: ["Data platform", "Desktop"],
      summary:
        "Mozart is an internal platform designed to help Philip Morris International teams organize, explore, and understand complex data related to IQOS products. The platform brings structured product information into a more intuitive digital experience, making it easier for internal teams to find and interpret the data they need.",
      facts: [
        {
          label: "Role & collaboration",
          text: "As the Senior Experience Designer, I led the end-to-end design of Mozart, from understanding the business challenge and complex data structures to designing the final interface. I also created the design system to ensure consistency, scalability, and a cohesive experience across the platform.",
        },
        {
          label: "Objective",
          text: "Transform complex product data into a clear, accessible experience that helps internal teams identify and understand product information more efficiently.",
        },
      ],
      highlights: [
        {
          title: "Understanding the data",
          text: "Uncovered how product data was structured and where internal teams struggled to interpret it.",
        },
        {
          title: "Making complexity accessible",
          text: "Turned complex data structures into clear visual hierarchies that made information easier to navigate.",
        },
        {
          title: "Product exploration",
          text: "Designed interactions that helped teams discover, review, and understand IQOS product data.",
        },
        {
          title: "Building the visual language",
          text: "Created Mozart’s interface and design system to support a consistent and scalable platform.",
        },
      ],
    },
    pt: {
      phrase: "Dados complexos de produto, fáceis de encontrar e entender.",
      keywords: ["Plataforma de dados", "Desktop"],
      summary:
        "O Mozart é uma plataforma interna criada para ajudar os times da Philip Morris International a organizar, explorar e entender dados complexos dos produtos IQOS. A plataforma leva informações estruturadas de produto para uma experiência digital mais intuitiva, facilitando que os times internos encontrem e interpretem os dados de que precisam.",
      facts: [
        {
          label: "Papel e colaboração",
          text: "Como Senior Experience Designer, liderei o design do Mozart de ponta a ponta, do entendimento do desafio de negócio e das estruturas de dados complexas até a interface final. Também criei o design system para garantir consistência, escalabilidade e uma experiência coesa em toda a plataforma.",
        },
        {
          label: "Objetivo",
          text: "Transformar dados complexos de produto numa experiência clara e acessível, que ajude os times internos a identificar e entender as informações de produto com mais eficiência.",
        },
      ],
      highlights: [
        {
          title: "Entendendo os dados",
          text: "Descobri como os dados de produto estavam estruturados e onde os times internos tinham dificuldade para interpretá-los.",
        },
        {
          title: "Tornando o complexo acessível",
          text: "Transformei estruturas de dados complexas em hierarquias visuais claras, que deixaram as informações mais fáceis de navegar.",
        },
        {
          title: "Exploração de produto",
          text: "Desenhei interações que ajudaram os times a descobrir, revisar e entender os dados dos produtos IQOS.",
        },
        {
          title: "Construindo a linguagem visual",
          text: "Criei a interface e o design system do Mozart para sustentar uma plataforma consistente e escalável.",
        },
      ],
    },
  },
]
