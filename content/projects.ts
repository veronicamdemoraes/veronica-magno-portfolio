// Projetos do portfólio. Para criar outro, copie um bloco e troque textos e imagens.
// Com `video` e `stepImages`, o projeto ganha página própria em /work/<id>.
// Com `preview`, ele mostra uma mini-interface de components/site/project-previews.tsx.
import type { Lang } from "@/content/site"
import { tidy } from "@/lib/tidy"

export type ProjectText = {
  phrase: string
  keywords: string[]
  summary: string
  facts: { label: string; text: string }[]
  highlights: { title: string; text: string }[]
}

export type ProjectTag = "ai" | "saas" | "fintech" | "ds" | "docs" | "web"

export type HighlightIcon =
  | "target"
  | "eye"
  | "layers"
  | "sparkles"
  | "bookSearch"
  | "workflow"
  | "route"
  | "bookType"
  | "fileDatabase"
  | "layoutDashboard"
  | "squareDashedSearch"
  | "wallpaper"

export type PreviewName =
  | "notifications"
  | "agents"
  | "website"
  | "tokens"
  | "strategy"
  | "helpcenter"
  | "portfolio"

export type Case = { video: string; poster: string; stepImages: string[] }

export type Project = {
  id: string
  name: string
  short: string
  year: string
  tags: ProjectTag[]
  highlightIcons: HighlightIcon[]
} & Record<Lang, ProjectText> &
  (Case | { preview: PreviewName })

export const PROJECTS: Project[] = tidy<Project[]>([
  {
    id: "notifications",
    name: "Notification Center & Data Warnings",
    short: "Notification Center",
    year: "2026",
    tags: ["saas", "ds"],
    preview: "notifications",
    highlightIcons: ["target", "eye", "layers", "sparkles"],
    en: {
      phrase: "Collaboration and data quality in one place, without the noise.",
      keywords: ["B2BSaaS", "DesignSystem", "Collaboration"],
      summary:
        "I designed the platform’s notification center, tied to the new collaboration feature, and the data-quality warnings that surface what needs attention before it turns into a wrong decision.",
      facts: [
        {
          label: "Role",
          text: "Lead Product Designer",
        },
        {
          label: "Who it’s for",
          text: "Real estate portfolio analysts and managers working as a team on the same data.",
        },
      ],
      highlights: [
        {
          title: "One place.",
          text: "Mentions, team activity and data warnings gathered in one center, filterable by type.",
        },
        {
          title: "Warnings with context.",
          text: "Every warning says what happened, where, and what to do next.",
        },
        {
          title: "Visible priority.",
          text: "Severity levels built on tokens, consistent across the whole platform.",
        },
        {
          title: "Ready to grow.",
          text: "Components documented in the design system for new notification types.",
        },
      ],
    },
    pt: {
      phrase: "Colaboração e qualidade de dados no mesmo lugar, sem ruído.",
      keywords: ["SaaSB2B", "DesignSystem", "Colaboração"],
      summary:
        "Desenhei a central de notificações da plataforma, ligada ao novo recurso de colaboração, e os avisos de qualidade de dados que mostram o que precisa de atenção antes de virar uma decisão errada.",
      facts: [
        {
          label: "Papel",
          text: "Lead Product Designer",
        },
        {
          label: "Para quem",
          text: "Analistas e gestores de portfólio imobiliário que trabalham em equipe sobre os mesmos dados.",
        },
      ],
      highlights: [
        {
          title: "Um só lugar.",
          text: "Menções, atividade da equipe e avisos de dados reunidos numa central, com filtros por tipo.",
        },
        {
          title: "Aviso com contexto.",
          text: "Cada aviso diz o que aconteceu, onde e qual é o próximo passo.",
        },
        {
          title: "Prioridade visível.",
          text: "Níveis de severidade construídos com tokens, consistentes em toda a plataforma.",
        },
        {
          title: "Pronto para crescer.",
          text: "Componentes documentados no design system para novos tipos de notificação.",
        },
      ],
    },
  },
  {
    id: "agents",
    name: "Optiml Agents",
    short: "Optiml Agents",
    year: "2026",
    tags: ["ai"],
    preview: "agents",
    highlightIcons: ["target", "eye", "layers", "sparkles"],
    en: {
      phrase: "Giving the platform’s AI subagents a face and a voice.",
      keywords: ["AI", "Agents", "Characters"],
      summary:
        "I created the characters and visual language for the AI subagents, so each agent has a clear role and users understand who is working — and on what.",
      facts: [
        {
          label: "Role",
          text: "Lead Product Designer · Illustration",
        },
        {
          label: "Who it’s for",
          text: "Platform users who delegate analysis to AI agents.",
        },
      ],
      highlights: [
        {
          title: "Characters with a job.",
          text: "Each agent’s shape and colour tie to what it does — not just a mascot.",
        },
        {
          title: "Readable states.",
          text: "Thinking, working, done: progress is visible without opening anything.",
        },
        {
          title: "A system, not a one-off.",
          text: "Construction rules so new agents stay in the same family.",
        },
        {
          title: "Trust.",
          text: "A visual language that makes clear what is AI and what is data.",
        },
      ],
    },
    pt: {
      phrase: "Dando rosto e voz aos subagentes de IA da plataforma.",
      keywords: ["IA", "Agentes", "Personagens"],
      summary:
        "Criei os personagens e a linguagem visual dos subagentes de IA, para que cada agente tenha um papel claro e o usuário entenda quem está trabalhando — e no quê.",
      facts: [
        {
          label: "Papel",
          text: "Lead Product Designer · Ilustração",
        },
        {
          label: "Para quem",
          text: "Usuários da plataforma que delegam análises a agentes de IA.",
        },
      ],
      highlights: [
        {
          title: "Personagem com função.",
          text: "Cada agente tem forma e cor ligadas ao que faz, não só um mascote.",
        },
        {
          title: "Estados legíveis.",
          text: "Pensando, trabalhando, pronto: o usuário vê o progresso sem abrir nada.",
        },
        {
          title: "Sistema, não peça solta.",
          text: "Regras de construção para novos agentes manterem a mesma família.",
        },
        {
          title: "Confiança.",
          text: "Linguagem visual que deixa claro o que é IA e o que é dado.",
        },
      ],
    },
  },
  {
    id: "website",
    name: "Optiml.com",
    short: "Optiml.com",
    year: "2025",
    tags: ["web"],
    preview: "website",
    highlightIcons: ["target", "eye", "layers", "sparkles"],
    en: {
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
          title: "Scroll that explains.",
          text: "Each fold reveals one part of the platform, in the order it makes sense.",
        },
        {
          title: "Brand in motion.",
          text: "The new brand guideline applied to type, colour and animation.",
        },
        {
          title: "Agency handoff.",
          text: "Layout and motion specs so LAUDO could build it faithfully.",
        },
        {
          title: "One brand.",
          text: "The same visual language later carried into the product.",
        },
      ],
    },
    pt: {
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
          title: "Scroll que explica.",
          text: "Cada dobra revela uma parte da plataforma, na ordem em que faz sentido.",
        },
        {
          title: "Marca em movimento.",
          text: "O novo guia de marca aplicado em tipografia, cor e animação.",
        },
        {
          title: "Handoff para agência.",
          text: "Especificações de layout e motion para a LAUDO construir com fidelidade.",
        },
        {
          title: "Uma marca só.",
          text: "A mesma linguagem visual depois levada para dentro do produto.",
        },
      ],
    },
  },
  {
    id: "rebrand",
    name: "Design System Rebrand",
    short: "DS Rebrand",
    year: "2026",
    tags: ["ds"],
    preview: "tokens",
    highlightIcons: ["target", "eye", "layers", "sparkles"],
    en: {
      phrase: "The new brand guideline merged into the platform design system.",
      keywords: ["DesignSystem", "Tokens", "Rebrand"],
      summary:
        "I brought the website’s new brand guideline into the product design system: tokens, components and documentation reviewed, keeping the platform consistent through the transition.",
      facts: [
        {
          label: "Role",
          text: "Lead Product Designer",
        },
        {
          label: "Who it’s for",
          text: "Product and frontend teams building the platform.",
        },
      ],
      highlights: [
        {
          title: "Tokens first.",
          text: "The new brand enters through tokens, and components inherit the change.",
        },
        {
          title: "No-break transition.",
          text: "Old-to-new mapping to switch without visual regressions.",
        },
        {
          title: "Accessible by default.",
          text: "Colour pairs checked against WCAG 2.2 AA before becoming tokens.",
        },
        {
          title: "One source of truth.",
          text: "Figma and code speaking the same language, with docs alongside.",
        },
      ],
    },
    pt: {
      phrase: "O novo brand guideline fundido ao design system da plataforma.",
      keywords: ["DesignSystem", "Tokens", "Rebrand"],
      summary:
        "Levei o novo guia de marca do site para dentro do design system do produto: revisão de tokens, componentes e documentação, mantendo a plataforma consistente durante a transição.",
      facts: [
        {
          label: "Papel",
          text: "Lead Product Designer",
        },
        {
          label: "Para quem",
          text: "Times de produto e frontend que constroem a plataforma.",
        },
      ],
      highlights: [
        {
          title: "Tokens primeiro.",
          text: "A marca nova entra pelos tokens, e os componentes herdam a mudança.",
        },
        {
          title: "Transição sem quebra.",
          text: "Mapeamento do antigo para o novo para trocar sem regressões visuais.",
        },
        {
          title: "Acessível por padrão.",
          text: "Pares de cor conferidos contra WCAG 2.2 AA antes de virar token.",
        },
        {
          title: "Uma fonte de verdade.",
          text: "Figma e código falando a mesma língua, com documentação junto.",
        },
      ],
    },
  },
  {
    id: "strategy",
    name: "Strategy Templates",
    short: "Strategy Templates",
    year: "2026",
    tags: ["saas", "ai"],
    preview: "strategy",
    highlightIcons: ["target", "eye", "layers", "sparkles"],
    en: {
      phrase: "Strategies ready to start, configurable to decide.",
      keywords: ["B2BSaaS", "AI", "Settings"],
      summary:
        "I designed strategy templates and default-strategy settings, so analysts start from a reliable base instead of a blank screen.",
      facts: [
        {
          label: "Role",
          text: "Lead Product Designer",
        },
        {
          label: "Who it’s for",
          text: "Real estate investment analysts who build and compare strategies.",
        },
      ],
      highlights: [
        {
          title: "Fast start.",
          text: "Ready-made templates with the most common assumptions built in.",
        },
        {
          title: "Defaults in control.",
          text: "Clear default-strategy settings that are easy to adjust.",
        },
        {
          title: "Compare with confidence.",
          text: "Differences between strategies visible side by side.",
        },
        {
          title: "Scale.",
          text: "A structure that fits new strategy types without a redesign.",
        },
      ],
    },
    pt: {
      phrase: "Estratégias prontas para começar, configuráveis para decidir.",
      keywords: ["SaaSB2B", "IA", "Configuração"],
      summary:
        "Desenhei os templates de estratégia e as configurações de estratégia padrão, para que analistas partam de uma base confiável em vez de uma tela em branco.",
      facts: [
        {
          label: "Papel",
          text: "Lead Product Designer",
        },
        {
          label: "Para quem",
          text: "Analistas de investimento imobiliário que montam e comparam estratégias.",
        },
      ],
      highlights: [
        {
          title: "Começo rápido.",
          text: "Templates prontos que já trazem as premissas mais comuns.",
        },
        {
          title: "Padrão sob controle.",
          text: "Configurações de estratégia padrão claras e fáceis de ajustar.",
        },
        {
          title: "Comparar sem medo.",
          text: "Diferenças entre estratégias visíveis lado a lado.",
        },
        {
          title: "Escala.",
          text: "Estrutura que acomoda novos tipos de estratégia sem redesenho.",
        },
      ],
    },
  },
  {
    id: "helpcenter",
    name: "Help Center & Docs Infrastructure",
    short: "Help Center",
    year: "2025–26",
    tags: ["docs"],
    preview: "helpcenter",
    highlightIcons: ["target", "eye", "layers", "sparkles"],
    en: {
      phrase: "Documentation that updates alongside the product.",
      keywords: ["Docs", "Automation", "Tooling"],
      summary:
        "I set up the documentation infrastructure: GitBook ↔ GitHub sync, release-notes automation and the Help Center Drawer component, which brings help inside the platform.",
      facts: [
        {
          label: "Role",
          text: "Lead Product Designer · Docs & tooling",
        },
        {
          label: "Who it’s for",
          text: "Platform users and the internal teams shipping every release.",
        },
      ],
      highlights: [
        {
          title: "Docs as code.",
          text: "GitBook synced with GitHub, with review and history.",
        },
        {
          title: "No-rework releases.",
          text: "Release notes generated from what actually shipped.",
        },
        {
          title: "Help in context.",
          text: "The Help Center Drawer opens answers without leaving the screen.",
        },
        {
          title: "Fewer tickets.",
          text: "Designed so users can solve things themselves in the moment.",
        },
      ],
    },
    pt: {
      phrase: "Documentação que se atualiza junto com o produto.",
      keywords: ["Docs", "Automação", "Ferramentas"],
      summary:
        "Estruturei a infraestrutura de documentação: sincronização GitBook ↔ GitHub, automação de release notes e o componente Help Center Drawer, que traz a ajuda para dentro da plataforma.",
      facts: [
        {
          label: "Papel",
          text: "Lead Product Designer · Docs & tooling",
        },
        {
          label: "Para quem",
          text: "Usuários da plataforma e os times internos que publicam cada release.",
        },
      ],
      highlights: [
        {
          title: "Docs como código.",
          text: "GitBook sincronizado com o GitHub, com revisão e histórico.",
        },
        {
          title: "Release sem retrabalho.",
          text: "Notas de versão geradas a partir do que foi entregue.",
        },
        {
          title: "Ajuda no contexto.",
          text: "O Help Center Drawer abre a resposta sem sair da tela.",
        },
        {
          title: "Menos tickets.",
          text: "Pensado para o usuário se resolver sozinho no momento da dúvida.",
        },
      ],
    },
  },
  {
    id: "portfolio",
    name: "Portfolio Overview 3.0",
    short: "Portfolio Overview",
    year: "2025–26",
    tags: ["saas"],
    preview: "portfolio",
    highlightIcons: ["target", "eye", "layers", "sparkles"],
    en: {
      phrase:
        "The whole portfolio at a glance — with each asset’s building in 3D.",
      keywords: ["B2BSaaS", "DataViz", "3D"],
      summary:
        "I redesigned the real estate portfolio overview, with a 3D model of each asset’s building and its key indicators alongside.",
      facts: [
        {
          label: "Role",
          text: "Lead Product Designer",
        },
        {
          label: "Who it’s for",
          text: "Portfolio managers who need to understand many assets quickly.",
        },
      ],
      highlights: [
        {
          title: "Recognise, don’t read.",
          text: "The 3D building helps you find the asset before reading its name.",
        },
        {
          title: "The right numbers at hand.",
          text: "Key indicators next to every asset, no extra screen.",
        },
        {
          title: "Calm density.",
          text: "Lots of data with clear hierarchy and breathing room.",
        },
        {
          title: "From overview to detail.",
          text: "A direct path from the portfolio view into the asset.",
        },
      ],
    },
    pt: {
      phrase:
        "O portfólio inteiro num olhar — com o prédio de cada ativo em 3D.",
      keywords: ["SaaSB2B", "DataViz", "3D"],
      summary:
        "Redesenhei a visão geral do portfólio imobiliário, com um modelo 3D do prédio para cada ativo e os indicadores principais ao lado.",
      facts: [
        {
          label: "Papel",
          text: "Lead Product Designer",
        },
        {
          label: "Para quem",
          text: "Gestores de portfólio que precisam entender muitos ativos rápido.",
        },
      ],
      highlights: [
        {
          title: "Reconhecer, não ler.",
          text: "O prédio em 3D ajuda a achar o ativo antes de ler o nome.",
        },
        {
          title: "Números certos à mão.",
          text: "Indicadores principais ao lado de cada ativo, sem abrir outra tela.",
        },
        {
          title: "Densidade com calma.",
          text: "Muitos dados com hierarquia clara e respiro.",
        },
        {
          title: "Do geral ao detalhe.",
          text: "Um caminho direto da visão do portfólio para o ativo.",
        },
      ],
    },
  },
  {
    id: "radicant",
    name: "Sustainable banking app",
    short: "radicant app",
    year: "2022–23",
    tags: ["fintech", "ds"],
    video: "/videos/radicant-app.mp4",
    poster: "/videos/radicant-poster.jpg",
    stepImages: [
      "/photos/radicant/radicant-hl-benchmark-v2.jpg",
      "/photos/radicant/radicant-hl-architecture.jpg",
      "/photos/radicant/radicant-hl-wireframes.jpg",
      "/photos/radicant/radicant-hl-pockets-cards-v3.jpg",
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
    stepImages: [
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
])

/** Projetos com página própria. */
export const CASES = PROJECTS.filter(
  (p): p is Extract<Project, Case> => "video" in p
)
