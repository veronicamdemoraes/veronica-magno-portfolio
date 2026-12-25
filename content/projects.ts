// Lista de projetos da Home, na ordem em que aparecem.
// Para criar outro, copie um bloco e troque textos e imagens. Só aparece o que existir:
// video + poster, ou preview (mini-interface de components/site/project-previews.tsx), ou nenhum dos dois.
// A página do projeto (/work/<id>) vem de content/cases.ts.
import type { Lang } from "@/content/site"
import { tidy } from "@/lib/tidy"

export type ProjectTag = "ai" | "saas" | "fintech" | "app" | "ds" | "web"

export type HighlightIcon =
  "route" | "fileDatabase" | "layers" | "target" | "eye" | "sparkles"

export type PreviewName = "portfolio" | "website"

export type ProjectText = {
  name: string
  short: string
  phrase: string
  keywords: string[]
  summary: string
  facts: { label: string; text: string }[]
  highlights?: { icon: HighlightIcon; title: string; text: string }[]
}

export type Project = {
  id: string
  tags: ProjectTag[]
  year?: string
  video?: string
  poster?: string
  /** Vídeo em 16:9. Sem isto, é quadrado. */
  wide?: boolean
  preview?: PreviewName
  /** Legenda da prévia só com o nome, sem categorias nem ano. */
  plainCaption?: boolean
  /** Link para fora do site. */
  link?: { href: string; label: string }
} & Record<Lang, ProjectText>

export const FILTERS: ("all" | ProjectTag)[] = [
  "all",
  "ai",
  "saas",
  "fintech",
  "app",
  "ds",
  "web",
]

export const PROJECTS: Project[] = tidy<Project[]>([
  {
    id: "notifications",
    tags: ["ai", "saas", "ds"],
    year: "2026",
    plainCaption: true,
    en: {
      name: "Designing the AI-assisted experience",
      short: "Assistant, widgets & subagents",
      phrase:
        "Helping people learn a complex platform, bring in their data and know what needs them.",
      keywords: ["AI agents", "UX strategy", "AI widget design"],
      summary:
        "Optiml brings together complex real estate, financial and energy data. The Assistant introduces a conversational way to work with this information, helping users understand the platform, explore their data, compare strategies and prepare changes.\n\nThe goal is to help users learn as they work, reduce their reliance on external support and make more informed decisions while staying in control.",
      facts: [
        {
          label: "Role",
          text: "Design engineer",
        },
        {
          label: "Year",
          text: "2026",
        },
      ],
    },
    pt: {
      name: "Design da experiência assistida por IA",
      short: "Assistente, widgets e subagentes",
      phrase:
        "Ajudar pessoas a aprender uma plataforma complexa, trazer os seus dados e saber o que precisa delas.",
      keywords: [
        "Agentes de IA",
        "Estratégia de UX",
        "Design de widgets de IA",
      ],
      summary:
        "A Optiml reúne dados imobiliários, financeiros e de energia complexos. O Assistente traz um jeito conversacional de trabalhar com essas informações, ajudando os usuários a entender a plataforma, explorar os seus dados, comparar estratégias e preparar mudanças.\n\nO objetivo é ajudar os usuários a aprender enquanto trabalham, depender menos de suporte externo e tomar decisões mais informadas, sem perder o controle.",
      facts: [
        {
          label: "Papel",
          text: "Design engineer",
        },
        {
          label: "Ano",
          text: "2026",
        },
      ],
    },
  },
  {
    id: "rebrand",
    tags: ["ds", "ai"],
    year: "2024–2026",
    video: "/videos/ds-documentation.mp4",
    poster: "/videos/ds-documentation-poster.jpg",
    wide: true,
    plainCaption: true,
    en: {
      name: "Building a design system and making it AI-ready",
      short: "AI-ready design system",
      phrase: "A design system that people and AI tools can both use.",
      keywords: ["Design system", "Tokens", "AI"],
      summary:
        "I built the product design system, then updated it to be AI-ready: tokens, components and documentation organised so people and AI tools build with the same rules.\n\nThe goal is to give product and frontend teams one source of truth, where design decisions live in tokens and every change reaches the components.",
      facts: [
        {
          label: "Role",
          text: "Lead Product Designer",
        },
        {
          label: "Year",
          text: "2024–2026",
        },
      ],
    },
    pt: {
      name: "Criando um design system e preparando-o para IA",
      short: "AI-ready design system",
      phrase:
        "Um design system que pessoas e ferramentas de IA conseguem usar.",
      keywords: ["Design system", "Tokens", "IA"],
      summary:
        "Criei o design system do produto e depois o atualizei para ficar pronto para IA: tokens, componentes e documentação organizados para que pessoas e ferramentas de IA construam com as mesmas regras.\n\nO objetivo é dar aos times de produto e frontend uma única fonte de verdade, em que as decisões de design ficam nos tokens e cada mudança chega aos componentes.",
      facts: [
        {
          label: "Papel",
          text: "Lead Product Designer",
        },
        {
          label: "Ano",
          text: "2024–2026",
        },
      ],
    },
  },
  {
    id: "portfolio",
    tags: ["saas"],
    year: "2023–26",
    preview: "portfolio",
    en: {
      name: "From Raw Data to Real Decisions",
      short: "Optiml platform",
      phrase:
        "Helping real estate teams decide where to invest in their buildings.",
      keywords: ["B2B SaaS", "Data viz", "Real estate"],
      summary:
        "Optiml helps real estate teams decide where to invest in their buildings. From 2023 to 2026, I went from freelancer to Lead Product Designer, working on how people bring in their data, find their way and choose what to do next.",
      facts: [
        {
          label: "Role",
          text: "Lead Product Designer",
        },
        {
          label: "Who it’s for",
          text: "Real estate teams deciding where to invest in their buildings.",
        },
      ],
      highlights: [
        {
          icon: "route",
          title: "Finding Your Way · 2024–2026",
          text: "Rethinking navigation as the product grew.\n\nIncludes: information architecture, header consistency, persona-based navigation",
        },
        {
          icon: "fileDatabase",
          title: "Getting the Data In · 2024–2026",
          text: "Turning spreadsheets and documents into data people can trust.\n\nIncludes: asset and portfolio onboarding, Excel upload, map validation, unstructured documents",
        },
        {
          icon: "layers",
          title: "From One Building to a Whole Portfolio · 2023–2026",
          text: "Making dense information readable at every scale.\n\nIncludes: Asset Overview, Portfolio Overview, Data Passport",
        },
        {
          icon: "target",
          title: "Choosing What to Do Next · 2025–2026",
          text: "Helping teams compare options and build on the plan they already have.",
        },
      ],
    },
    pt: {
      name: "De dados brutos a decisões reais",
      short: "Optiml platform",
      phrase:
        "Ajudando times imobiliários a decidir onde investir nos seus prédios.",
      keywords: ["SaaS B2B", "Data viz", "Imobiliário"],
      summary:
        "A Optiml ajuda times imobiliários a decidir onde investir nos seus prédios. De 2023 a 2026, passei de freelancer a Lead Product Designer, trabalhando em como as pessoas trazem os seus dados, se orientam e escolhem o que fazer em seguida.",
      facts: [
        {
          label: "Papel",
          text: "Lead Product Designer",
        },
        {
          label: "Para quem",
          text: "Times imobiliários que decidem onde investir nos seus prédios.",
        },
      ],
      highlights: [
        {
          icon: "route",
          title: "Encontrar o caminho · 2024–2026",
          text: "Repensar a navegação à medida que o produto crescia.\n\nInclui: arquitetura de informação, consistência do cabeçalho, navegação por persona",
        },
        {
          icon: "fileDatabase",
          title: "Trazer os dados · 2024–2026",
          text: "Transformar planilhas e documentos em dados confiáveis.\n\nInclui: onboarding de ativos e portfólios, upload de Excel, validação no mapa, documentos não estruturados",
        },
        {
          icon: "layers",
          title: "De um prédio a um portfólio inteiro · 2023–2026",
          text: "Tornar informações densas legíveis em qualquer escala.\n\nInclui: Asset Overview, Portfolio Overview, Data Passport",
        },
        {
          icon: "target",
          title: "Escolher o próximo passo · 2025–2026",
          text: "Ajudar os times a comparar opções e partir do plano que já têm.",
        },
      ],
    },
  },
  {
    id: "decarbonization",
    tags: ["saas"],
    en: {
      name: "Simplifying decarbonization",
      short: "Simplifying decarbonization",
      phrase: "From overwhelming data to confident decisions.",
      keywords: ["Enterprise SaaS", "Real estate", "ESG"],
      summary:
        "Designing an enterprise SaaS for real estate investment strategy, turning an overwhelming data problem into a manageable, confident decision-making process. The software helps teams optimize capex planning and develop cost-effective, reliable, low-CO₂ investment strategies.",
      facts: [
        {
          label: "Who it’s for",
          text: "Fund managers, asset managers and ESG consultancies.",
        },
      ],
    },
    pt: {
      name: "Simplifying decarbonization",
      short: "Simplifying decarbonization",
      phrase: "De dados demais a decisões confiantes.",
      keywords: ["SaaS Enterprise", "Imobiliário", "ESG"],
      summary:
        "Design de um SaaS enterprise para estratégia de investimento imobiliário, que transforma um volume enorme de dados num processo de decisão claro e confiante. O software ajuda a otimizar o planejamento de capex e a criar estratégias de investimento econômicas, confiáveis e de baixo CO₂.",
      facts: [
        {
          label: "Para quem",
          text: "Gestores de fundos, gestores de ativos e consultorias de ESG.",
        },
      ],
    },
  },
  {
    id: "website",
    tags: ["web"],
    year: "2025",
    preview: "website",
    en: {
      name: "Creating a startup’s website and rebrand",
      short: "Optiml.com",
      phrase: "Optiml’s marketing website, told through scroll.",
      keywords: ["Website", "Motion", "Brand"],
      summary:
        "I designed Optiml’s marketing website, with scroll-driven animations that walk through the platform step by step. Built by the LAUDO agency.",
      facts: [
        {
          label: "Role",
          text: "Lead Product Designer · Web & motion design",
        },
        {
          label: "Who it’s for",
          text: "Real estate investors and managers meeting Optiml for the first time.",
        },
      ],
      highlights: [
        {
          icon: "target",
          title: "Scroll that explains.",
          text: "Each fold reveals one part of the platform, in the order it makes sense.",
        },
        {
          icon: "eye",
          title: "Brand in motion.",
          text: "The new brand guideline applied to type, colour and animation.",
        },
        {
          icon: "layers",
          title: "Agency handoff.",
          text: "Layout and motion specs so LAUDO could build it faithfully.",
        },
        {
          icon: "sparkles",
          title: "One brand.",
          text: "The same visual language later carried into the product.",
        },
      ],
    },
    pt: {
      name: "Criação do site e rebranding da startup",
      short: "Optiml.com",
      phrase: "O site de marketing da Optiml, contado pelo scroll.",
      keywords: ["Website", "Motion", "Marca"],
      summary:
        "Desenhei o website de marketing da Optiml, com animações guiadas pelo scroll que explicam a plataforma passo a passo. Desenvolvimento pela agência LAUDO.",
      facts: [
        {
          label: "Papel",
          text: "Lead Product Designer · Web & motion design",
        },
        {
          label: "Para quem",
          text: "Investidores e gestores imobiliários conhecendo a Optiml pela primeira vez.",
        },
      ],
      highlights: [
        {
          icon: "target",
          title: "Scroll que explica.",
          text: "Cada dobra revela uma parte da plataforma, na ordem em que faz sentido.",
        },
        {
          icon: "eye",
          title: "Marca em movimento.",
          text: "O novo guia de marca aplicado em tipografia, cor e animação.",
        },
        {
          icon: "layers",
          title: "Handoff para agência.",
          text: "Especificações de layout e motion para a LAUDO construir com fidelidade.",
        },
        {
          icon: "sparkles",
          title: "Uma marca só.",
          text: "A mesma linguagem visual depois levada para dentro do produto.",
        },
      ],
    },
  },
  {
    id: "radicant",
    tags: ["fintech", "app", "ds"],
    year: "2022–23",
    video: "/videos/radicant-app.mp4",
    poster: "/videos/radicant-poster.jpg",
    en: {
      name: "Sustainable banking app",
      short: "radicant app",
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
    },
    pt: {
      name: "Sustainable banking app",
      short: "radicant app",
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
    },
  },
  {
    id: "mozart",
    tags: ["ds"],
    year: "2022",
    video: "/videos/mozart-app.mp4",
    poster: "/videos/mozart-poster.jpg",
    en: {
      name: "Mozart — Philip Morris International",
      short: "Mozart",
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
    },
    pt: {
      name: "Mozart — Philip Morris International",
      short: "Mozart",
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
    },
  },
  {
    id: "smartcuff",
    tags: ["app"],
    link: {
      href: "https://play.google.com/store/apps/details?id=com.smartcuffs.app&hl=en",
      label: "Google Play",
    },
    en: {
      name: "SmartCuff",
      short: "SmartCuff",
      phrase: "Blood flow restriction training, guided from your phone.",
      keywords: ["Health & fitness", "App"],
      summary:
        "A health and fitness app that connects to SmartCuffs 4.0 devices, used for Blood Flow Restriction (BFR) training.",
      facts: [
        {
          label: "Who it’s for",
          text: "People who train with SmartCuffs 4.0.",
        },
      ],
    },
    pt: {
      name: "SmartCuff",
      short: "SmartCuff",
      phrase: "Treino com restrição de fluxo sanguíneo, guiado pelo celular.",
      keywords: ["Saúde & fitness", "App"],
      summary:
        "App de saúde e fitness que se conecta aos dispositivos SmartCuffs 4.0, usados no treino com restrição de fluxo sanguíneo (BFR).",
      facts: [
        {
          label: "Para quem",
          text: "Pessoas que treinam com os SmartCuffs 4.0.",
        },
      ],
    },
  },
  {
    id: "meallogix",
    tags: ["saas"],
    link: {
      href: "https://www.instagram.com/meallogix.co/",
      label: "Instagram",
    },
    en: {
      name: "Meallogix",
      short: "Meallogix",
      phrase: "SaaS and ERP for the meal-prep industry.",
      keywords: ["SaaS", "ERP"],
      summary:
        "Meallogix was a San Diego-based SaaS and ERP startup for the meal-prep industry.",
      facts: [
        {
          label: "Who it’s for",
          text: "Meal-prep businesses.",
        },
      ],
    },
    pt: {
      name: "Meallogix",
      short: "Meallogix",
      phrase: "SaaS e ERP para o mercado de refeições prontas.",
      keywords: ["SaaS", "ERP"],
      summary:
        "A Meallogix foi uma startup de San Diego que criou um SaaS e ERP para o mercado de refeições prontas (meal prep).",
      facts: [
        {
          label: "Para quem",
          text: "Empresas de refeições prontas.",
        },
      ],
    },
  },
  {
    id: "mars",
    tags: ["fintech", "app"],
    en: {
      name: "MARS",
      short: "MARS",
      phrase: "Investing in artists the way you invest in stocks.",
      keywords: ["Investing", "App", "Concept"],
      summary: "A concept for a stock app to invest in artists.",
      facts: [
        {
          label: "Who it’s for",
          text: "People who want to invest in artists.",
        },
      ],
    },
    pt: {
      name: "MARS",
      short: "MARS",
      phrase: "Investir em artistas como se investe em ações.",
      keywords: ["Investimentos", "App", "Conceito"],
      summary: "Conceito de um app de ações para investir em artistas.",
      facts: [
        {
          label: "Para quem",
          text: "Pessoas que querem investir em artistas.",
        },
      ],
    },
  },
  {
    id: "bmw",
    tags: ["app"],
    link: {
      href: "https://play.google.com/store/apps/details?id=de.bmw.connected.mobile20.row&hl=en",
      label: "Google Play",
    },
    en: {
      name: "My BMW app & car panel exploration",
      short: "My BMW app",
      phrase: "From the phone to the car panel.",
      keywords: ["Automotive", "App", "Car panel"],
      summary:
        "An exploration of the My BMW app and the car panel. My BMW is BMW’s free smartphone hub for iOS and Android that connects to compatible vehicles.",
      facts: [
        {
          label: "Who it’s for",
          text: "Drivers of compatible BMW vehicles.",
        },
      ],
    },
    pt: {
      name: "My BMW app & car panel exploration",
      short: "My BMW app",
      phrase: "Do celular ao painel do carro.",
      keywords: ["Automotivo", "App", "Painel do carro"],
      summary:
        "Exploração do app My BMW e do painel do carro. O My BMW é o app gratuito da BMW para iOS e Android que se conecta aos veículos compatíveis.",
      facts: [
        {
          label: "Para quem",
          text: "Motoristas de veículos BMW compatíveis.",
        },
      ],
    },
  },
  {
    id: "political-awareness",
    tags: ["web"],
    en: {
      name: "Political awareness websites",
      short: "Political awareness websites",
      phrase: "Political topics, made easier to understand.",
      keywords: ["Websites", "Politics", "Social impact"],
      summary:
        "Designing political awareness websites that present public issues in a clear, accessible way.",
      facts: [
        {
          label: "Who it’s for",
          text: "People who want to better understand political issues.",
        },
      ],
    },
    pt: {
      name: "Sites de conscientização política",
      short: "Political awareness websites",
      phrase: "Temas políticos, mais fáceis de entender.",
      keywords: ["Websites", "Política", "Impacto social"],
      summary:
        "Design de sites de conscientização política, que apresentam temas públicos de forma clara e acessível.",
      facts: [
        {
          label: "Para quem",
          text: "Pessoas que querem entender melhor temas políticos.",
        },
      ],
    },
  },
])
