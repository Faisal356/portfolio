export const profile = {
  name: "Faisal Khan",
  role: "Senior Software Engineer",
  location: "Peshawar, Pakistan",
  email: "faisalafridi574@gmail.com",
  phone: "0333-1738878",
  phoneHref: "+923331738878",
  linkedin: "linkedin.com/in/faisalkhan23",
  linkedinUrl: "https://linkedin.com/in/faisalkhan23",
  github: "github.com/faisal574",
  githubUrl: "https://github.com/faisal574",
  resumeFile: "/resume.pdf",
  photo: "/profile.jpg",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const heroStats = [
  { num: "6+", label: "Years experience" },
  { num: "9", label: "Production platforms" },
  { num: "2", label: "Stacks — MERN / PERN" },
];

export const pillars = [
  {
    title: "Frontend craft",
    desc: "Component-driven architecture with Tailwind CSS, ShadCN UI and Radix primitives — typed end-to-end and built for reuse, not one-off pages.",
    icon: "code",
  },
  {
    title: "Full-stack ownership",
    desc: "MERN and PERN delivery — REST APIs, WebSockets and data models in Node/Express, MongoDB and PostgreSQL, driven by real product requirements.",
    icon: "server",
  },
  {
    title: "Built for scale",
    desc: "Streaming chat UIs, virtualized lists, indexed multi-parameter search, and dashboards rendering large regional datasets without dropping frames.",
    icon: "zap",
  },
  {
    title: "Team-minded",
    desc: "Mentoring junior engineers through code review and pairing, and setting the architecture standards teams build on.",
    icon: "users",
  },
] as const;

export const skillGroups = [
  {
    title: "Frontend",
    icon: "code",
    tags: [
      "React.js",
      "Next.js",
      "Vue.js",
      "TypeScript",
      "JavaScript ES6+",
      "Redux Toolkit",
      "Zustand",
      "Vuex",
      "React Query",
    ],
  },
  {
    title: "Backend",
    icon: "server",
    tags: ["Node.js", "Express.js", "REST APIs", "WebSockets", "Socket.io"],
  },
  {
    title: "Databases",
    icon: "database",
    tags: ["MongoDB", "Mongoose", "PostgreSQL", "Prisma", "Drizzle ORM"],
  },
  {
    title: "UI & Design",
    icon: "palette",
    tags: ["Tailwind CSS", "ShadCN UI", "HTML5", "CSS3", "Responsive Design", "Figma"],
  },
  {
    title: "Tools & Platforms",
    icon: "wrench",
    tags: ["Git", "GitHub", "CI/CD", "Vercel", "Stripe","Docker"],
  },
  {
    title: "AI Tooling",
    icon: "sparkles",
    tags: ["Claude Code", "OpenAI", "Anthropic"],
  },
] as const;

export const projects = [
  {
    title: "Majlis",
    tag: "Current",
    desc: "Real-time community platform with threaded discussions, nested voting and role-based moderation.",
    stack: ["Next.js", "TypeScript", "Zustand", "React Query", "ShadCN UI"],
    hue: "76,124,255",
  },
  {
    title: "Neptune",
    tag: "AI / MERN",
    desc: "AI chat app consuming OpenAI Whisper & TTS/STS, with waveform visualization and token-by-token streaming over SSE.",
    stack: ["React.js", "Redux Toolkit", "Node.js", "MongoDB", "SSE"],
    hue: "139,123,255",
  },
  {
    title: "Genihunt",
    tag: "PERN",
    desc: "High-performance company search with multi-parameter filtering, debounced inputs and virtualized results.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Express"],
    hue: "76,124,255",
  },
  {
    title: "ECOWAS Energy Dashboard",
    tag: "Data Viz",
    desc: "Regional energy datasets rendered as Sankey and flow charts, optimized for smooth interaction at scale.",
    stack: ["React.js", "D3.js", "PostgreSQL", "Tailwind"],
    hue: "125,211,252",
  },
  {
    title: "Sestranow",
    tag: "Vue / Realtime",
    desc: "Social media automation tool with a drag-and-drop scheduling calendar and live WebSocket status updates.",
    stack: ["Vue.js", "Vuex", "WebSockets"],
    hue: "139,123,255",
  },
  {
    title: "Rollout",
    tag: "Analytics",
    desc: "Digital advertising platform for campaign scheduling, budget management and analytics reporting.",
    stack: ["Vue.js", "TypeScript", "Recharts"],
    hue: "76,124,255",
  },
] as const;

export const experience = [
  {
    company: "Luminar Business Services",
    role: "Senior Frontend Software Engineer",
    date: "04/2025 — Present",
    current: true,
    bullets: [
      "Architected and led the frontend of Majlis, a real-time community platform built with Next.js, TypeScript, Tailwind CSS and ShadCN UI — threaded discussions, nested voting, role-based moderation.",
      "Implemented scalable state management: Zustand for UI state, React Query for server-state synchronization.",
      "Designed a reusable, accessible component library on ShadCN UI and Radix primitives using atomic, composition-based principles.",
      "Set frontend architecture standards — TypeScript strict mode, ESLint/Prettier, feature-based folder structure.",
      "Mentored junior developers through code review, pairing, and internal React/Next.js documentation.",
    ],
  },
  {
    company: "K2x.Tech",
    role: "Frontend Engineer",
    date: "10/2021 — 04/2025",
    current: false,
    bullets: [
      "Built Neptune, an AI chat app in React/TypeScript consuming OpenAI Whisper and TTS/STS APIs, with waveform visualization and a token-by-token streaming UI over SSE.",
      "Delivered Neptune's MERN backend — Node/Express REST API and SSE endpoints, MongoDB for conversation history, preferences and audio metadata.",
      "Built Genihunt, a high-performance company search platform (Next.js/TypeScript) with multi-parameter filtering, debounced inputs and virtualized lists, backed by a PERN stack with indexed search and server-side pagination.",
      "Built the ECOWAS Energy Dashboard — D3.js Sankey and flow charts in React, optimized with memoization and lazy loading, served by a Node/PostgreSQL API aggregating regional energy data.",
      "Engineered Sestranow (Vue.js social scheduling tool with drag-and-drop calendar and WebSocket status) and Rollout (Vue.js ad platform with Recharts analytics, typed end-to-end).",
    ],
  },
  {
    company: "NGEN",
    role: "Junior Frontend Engineer",
    date: "09/2020 — 09/2021",
    current: false,
    bullets: [
      "Built KPIFC CMS in Vue.js with multi-step approval workflows, RBAC-driven access control and dynamic forms.",
      "Developed a full e-commerce platform in Vue.js — product catalog, Vuex-powered cart, checkout, Stripe integration.",
      "Built DeviceX, a social sharing platform with real-time Socket.io chat, live Google Maps tracking and infinite scroll feeds.",
    ],
  },
];

export const education = {
  school: "University of Agriculture, Peshawar",
  degree: "B.S. Computer Science",
  location: "Peshawar, Pakistan",
};
