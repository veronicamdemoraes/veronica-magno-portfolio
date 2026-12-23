// Todo o texto do site, em inglês e português. Veio do Portfólio V3.
// Marcação nos títulos: **destaque**, _ênfase em Brier_, {pill:nome} e | para quebra no desktop.

export type Lang = "en" | "pt"

export const LINKS = {
  email: "veronicamdemoraes@gmail.com",
  linkedin: "https://pt.linkedin.com/in/veronica-magno",
  resume: "https://pt.linkedin.com/in/veronica-magno",
}

const en = {
  doc: {
    home: "Veronica Magno — Product Designer",
    work: "Work — Veronica Magno",
    about: "About — Veronica Magno",
  },
  skip: "Skip to content",
  nav: {
    label: "Main navigation",
    home: "Home",
    work: "Work",
    about: "About",
    homeLabel: "Veronica Magno — home",
    language: "Language",
  },
  header: {
    city: "Florianópolis",
    clockLabel: "Local time in Florianópolis",
  },
  portfolioLabel: "Portfolio ’27 — pixels with purpose.",
  home: {
    title:
      "Hi, I’m **Vero** {pill:logo}| a **product designer**| making complex things **simple.**",
    sub: "I turn tangled problems into clear, friendly products. Big on systems, small on ego — from discovery to code.",
    foot: "(01) UI/UX · Design engineering — Product — Systems",
  },
  showcase: {
    label: "(02) Interface showcase",
    statement:
      "I design complex products that feel _simple_ — from user discovery to components ready for _code._",
    notifications: "Notification Center",
    agents: "AI agents",
    tokens: "Design system tokens",
    note: "Interfaces rebuilt with this site’s own components and fictional data.",
  },
  work: {
    title:
      "Projects where I **shaped** {pill:topo}| **systems** and led {pill:ui}| the design from **concept**| **to launch.**",
    foot: "(01) Selected projects — 2022–2023",
    sectionLabel: "Projects",
    filtersLabel: "Filter work",
    status: "{n} projects · click to open",
    statusOne: "1 project · click to open",
    highlights: "Highlights",
    viewImage: "View image",
    open: "Open",
    close: "Close",
  },
  filters: {
    all: "All",
    fintech: "Fintech",
    ds: "Design System",
  },
  about: {
    title:
      "Veronica is a **product designer,**| researcher and systems| thinker, based in {pill:portrait}| **Lisbon,** Portugal.",
    foot: "(01) About — Journey — Skills",
    heading: "About.",
    cardLabel: "Veronica Magno · Product Designer",
    cardTitle: "Let’s build products with real _magic_",
    courses: "Courses",
    bioLabel: "About me",
    bio: "Veronica is a product designer who makes complex products feel simple: design systems, data-dense flows and AI agents, from first sketch to code.",
    ctaLabel: "Got a project or a role?",
    ctaTitle: "Let’s talk",
    journey: "Journey",
    resume: "View my résumé",
    open: "Open to projects and roles in 2027",
    base: "Based in Portugal · now in Florianópolis, BR",
    marquee: ["Design systems", "AI", "Product"],
  },
  skills: {
    label: "(04) Skills",
    title: "Skills map",
    tag: "[ Relationship diagram ]",
    hint: "Hover or focus a node to see its connections.",
    groups: {
      strategy: "Strategy & systems",
      tools: "Tools",
      ai: "AI",
      b2b: "Data & B2B",
      ops: "Ops & collaboration",
    },
  },
  footer: {
    label: "Contact",
    lead: "Got a project, a role, or want to talk design systems and AI? I reply fast.",
    cta: "Get in touch",
    email: "Email",
    linkedin: "LinkedIn",
    resume: "Résumé",
    copy: "Copy email",
    copied: "Copied ✓",
    copyFail: "Select and copy",
    top: "Back to top",
    credit: "Designed and coded by Veronica Magno © 2027",
  },
  loader: {
    status: "Loading",
    note: "Product designer — UI/UX, systems & AI",
  },
  journey: [
    {
      role: "Lead Product Designer (prev. Senior)",
      org: "Optiml",
      place: "Portugal, remote",
      dates: "Jun 2024 – Jan 2027",
    },
    {
      role: "Product Designer, freelance",
      org: "Optiml",
      place: "Remote",
      dates: "Aug 2023 – Jun 2024",
    },
    {
      role: "UX/UI Designer",
      org: "radicant",
      place:
        "Set up the product’s design foundation at the start of the project",
      dates: "",
    },
  ],
}

export type Copy = typeof en

const pt: Copy = {
  doc: {
    home: "Veronica Magno — Product Designer",
    work: "Trabalhos — Veronica Magno",
    about: "Sobre — Veronica Magno",
  },
  skip: "Pular para o conteúdo",
  nav: {
    label: "Navegação principal",
    home: "Início",
    work: "Trabalhos",
    about: "Sobre",
    homeLabel: "Veronica Magno — início",
    language: "Idioma",
  },
  header: {
    city: "Florianópolis",
    clockLabel: "Hora local em Florianópolis",
  },
  portfolioLabel: "Portfólio ’27 — pixels com propósito.",
  home: {
    title:
      "Oi, eu sou a **Vero** {pill:logo}| **product designer**| que torna o complexo **simples.**",
    sub: "Transformo problemas emaranhados em produtos claros e amigáveis. Muito sistema, pouco ego — da descoberta ao código.",
    foot: "(01) UI/UX · Design engineering — Produto — Sistemas",
  },
  showcase: {
    label: "(02) Vitrine de interfaces",
    statement:
      "Desenho produtos complexos que parecem _simples_ — de descoberta com usuários a componentes prontos para _código._",
    notifications: "Central de notificações",
    agents: "Agentes de IA",
    tokens: "Tokens do design system",
    note: "Interfaces recriadas com os componentes deste site e dados fictícios.",
  },
  work: {
    title:
      "Projetos em que **desenhei** {pill:topo}| **sistemas** e liderei {pill:ui}| o design, do **conceito**| **ao lançamento.**",
    foot: "(01) Projetos selecionados — 2022–2023",
    sectionLabel: "Projetos",
    filtersLabel: "Filtrar trabalhos",
    status: "{n} projetos · clique para abrir",
    statusOne: "1 projeto · clique para abrir",
    highlights: "Destaques",
    viewImage: "Ver imagem",
    open: "Abrir",
    close: "Fechar",
  },
  filters: {
    all: "Todos",
    fintech: "Fintech",
    ds: "Design System",
  },
  about: {
    title:
      "Veronica é **product designer,**| pesquisadora e pensadora| de sistemas, baseada em {pill:portrait}| **Lisboa,** Portugal.",
    foot: "(01) Sobre — Trajetória — Competências",
    heading: "Sobre.",
    cardLabel: "Veronica Magno · Product Designer",
    cardTitle: "Vamos criar produtos com _magia_ de verdade",
    courses: "Cursos",
    bioLabel: "Sobre",
    bio: "Veronica é product designer e cria produtos complexos que parecem simples: design systems, fluxos densos em dados e agentes de IA, do primeiro rascunho ao código.",
    ctaLabel: "Tem um projeto ou uma vaga?",
    ctaTitle: "Fale comigo",
    journey: "Trajetória",
    resume: "Ver meu currículo",
    open: "Aberta a projetos e vagas em 2027",
    base: "Base em Portugal · agora em Florianópolis, BR",
    marquee: ["Design systems", "IA", "Produto"],
  },
  skills: {
    label: "(04) Competências",
    title: "Mapa de competências",
    tag: "[ Diagrama de relações ]",
    hint: "Passe o mouse ou o foco num nó para ver as conexões.",
    groups: {
      strategy: "Estratégia & sistemas",
      tools: "Ferramentas",
      ai: "IA",
      b2b: "Dados & B2B",
      ops: "Operações & colaboração",
    },
  },
  footer: {
    label: "Contato",
    lead: "Tem um projeto, uma vaga ou quer trocar ideia sobre design systems e IA? Respondo rápido.",
    cta: "Fale comigo",
    email: "E-mail",
    linkedin: "LinkedIn",
    resume: "Currículo",
    copy: "Copiar e-mail",
    copied: "Copiado ✓",
    copyFail: "Selecione e copie",
    top: "Voltar ao topo",
    credit: "Desenhado e programado por Veronica Magno © 2027",
  },
  loader: {
    status: "Carregando",
    note: "Product designer — UI/UX, sistemas e IA",
  },
  journey: [
    {
      role: "Lead Product Designer (antes Senior)",
      org: "Optiml",
      place: "Portugal, remoto",
      dates: "jun/2024 – jan/2027",
    },
    {
      role: "Product Designer, freelancer",
      org: "Optiml",
      place: "Remoto",
      dates: "ago/2023 – jun/2024",
    },
    {
      role: "UX/UI Designer",
      org: "radicant",
      place: "Montou a fundação de design do produto no início do projeto",
      dates: "",
    },
  ],
}

export const COPY: Record<Lang, Copy> = { en, pt }

export const COURSES = [
  {
    title: "AI Design System",
    school: "Memorisely",
  },
  {
    title: "AI Coding for Design Engineering",
    school: "Memorisely",
  },
  {
    title: "Advanced Figma: Auto Layout to Tokens",
    school: "Starter",
  },
  {
    title: "UX Design Fundamentals",
    school: "California Institute of the Arts",
  },
  {
    title:
      "Design Thinking for the Greater Good: Innovation in the Social Sector",
    school: "",
  },
  {
    title: "Ecodesign and Life Cycle Analysis",
    school: "Politécnico de Leiria",
  },
]

export const SKILLS = {
  center: {
    id: "core",
    label: "Design Strategy & Design Systems",
    x: 50,
    y: 50,
  },
  nodes: [
    {
      id: "research",
      label: "Research & Analytics",
      x: 18,
      y: 8,
      group: "strategy",
    },
    {
      id: "a11y",
      label: "Accessibility (WCAG 2.2 AA)",
      x: 50,
      y: 10,
      group: "strategy",
    },
    {
      id: "tokens",
      label: "Token-based Design Systems",
      x: 82,
      y: 8,
      group: "strategy",
    },
    {
      id: "figma",
      label: "Figma",
      x: 9,
      y: 30,
      group: "tools",
    },
    {
      id: "tooling",
      label: "Internal Tooling & Automation",
      x: 33,
      y: 30,
      group: "ops",
    },
    {
      id: "frontend",
      label: "Design ↔ Frontend Collaboration",
      x: 73,
      y: 30,
      group: "ops",
    },
    {
      id: "framer",
      label: "Framer",
      x: 10,
      y: 52,
      group: "tools",
    },
    {
      id: "claude",
      label: "Claude",
      x: 90,
      y: 52,
      group: "tools",
    },
    {
      id: "ai",
      label: "AI & Interaction Design",
      x: 22,
      y: 72,
      group: "ai",
    },
    {
      id: "docs",
      label: "Documentation & Help Centers",
      x: 77,
      y: 72,
      group: "ops",
    },
    {
      id: "prompt",
      label: "Prompt Engineering UX",
      x: 19,
      y: 92,
      group: "ai",
    },
    {
      id: "data",
      label: "Data & Analytics",
      x: 49,
      y: 88,
      group: "b2b",
    },
    {
      id: "b2b",
      label: "Enterprise B2B SaaS Workflows",
      x: 79,
      y: 92,
      group: "b2b",
    },
  ],
  edges: [
    ["research", "a11y"],
    ["a11y", "tokens"],
    ["tokens", "frontend"],
    ["figma", "framer"],
    ["figma", "tooling"],
    ["tooling", "claude"],
    ["frontend", "docs"],
    ["docs", "tooling"],
    ["ai", "prompt"],
    ["ai", "claude"],
    ["prompt", "data"],
    ["data", "b2b"],
    ["docs", "b2b"],
  ],
}
