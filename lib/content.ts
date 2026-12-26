/**
 * Single source of truth for all site copy and data.
 */
import type { Brand } from '@/components/icons'
import type { IconName } from '@/components/icons'

export const site = {
  name: 'Gustavo Sanchez',
  role: 'Full-stack AI Software Engineer',
  location: 'San Francisco, CA',
  url: 'https://www.gustavosanchez.dev',
  defaultTitle: 'Gustavo Sanchez · Full-stack AI Software Engineer',
  description: 'Full-stack AI Software Engineer in San Francisco. I build AI apps and ship them to production.',
  availability: 'Open to full-stack AI engineering roles',
  /** Formspree form that delivers contact messages to Gustavo's inbox (same form the previous site used). */
  contactEndpoint: 'https://formspree.io/f/xwkjerpe',
  copyright: '© 2026 Gustavo Sanchez · Built with Next.js',
}

export const nav = [
  ['About', '/'],
  ['Artifacts', '/artifacts'],
  ['Stack', '/stack'],
  ['Writing', '/writing'],
  ['Contact', '/contact'],
  ['Curriculum', '/curriculum'],
] as const

export type Social = { name: string; handle: string; icon: Brand; url: string }
export const socials: Social[] = [
  { name: 'LinkedIn', handle: 'gustavosanchezgalarza', icon: 'linkedin', url: 'https://www.linkedin.com/in/gustavosanchezgalarza/' },
  { name: 'GitHub', handle: 'gusanchefullstack', icon: 'github', url: 'https://github.com/gusanchefullstack' },
  { name: 'X', handle: '@gusanchedev', icon: 'x', url: 'https://x.com/gusanchedev' },
  { name: 'Bluesky', handle: 'gusanchedev.bsky.social', icon: 'bluesky', url: 'https://bsky.app/profile/gusanchedev.bsky.social' },
  { name: 'DEV', handle: '@gusanchedev', icon: 'devdotto', url: 'https://dev.to/gusanchedev' },
  { name: 'Frontend Mentor', handle: 'gusanchefullstack', icon: 'frontendmentor', url: 'https://www.frontendmentor.io/profile/gusanchefullstack' },
  { name: 'Master.dev', handle: 'gustavosanchezdev', icon: 'masterdev', url: 'https://master.dev/u/gustavosanchezdev/' },
]
export const devSocial = socials[4]

export const home = {
  overline: 'Portfolio / 01',
  headline: 'I build full-stack AI apps',
  headlineAccent: 'and ship them to production.',
  aboutLabel: 'About me',
  about: [
    'I’m a full-stack software engineer in San Francisco. I build and ship AI apps with Next.js, React, TypeScript and Node.js, mostly on Vercel. My work includes LLM APIs, AI agents with tool calling, and open-weight models like Gemma and gpt-oss. I started my career as a telecom engineer and spent the last several years in enterprise software sales at Microsoft and Genesys.',
    'I write specs before I write code, using GitHub Spec Kit. I use Claude Code and Cursor every day, and I review and test their output before it ships. I care about accessibility and privacy. From my years in sales, I’m used to working closely with Presales, Marketing, Customer Success and Engineering.',
    'I’m looking for a software engineering role where I can build and ship AI features in full-stack products.',
  ],
  stats: [
    ['20+', 'Software projects shipped in 2026'],
    ['6', 'AI products shipped: LLM agents, voice pipelines and open-weight models'],
    ['86%', 'Active learners on EnglishChunks.guru, my production AI coach'],
  ] as [string, string][],
}

export type ProcessStage = { id: string; label: string; brands: Brand[]; description: string; icon?: IconName }

/** "My process" diagram: spec → two parallel design tracks → build → verify → ship. */
export const process = {
  label: 'My process',
  title: 'From spec to production',
  spec: { id: '01 / Spec', label: 'Ideas / Specs', brands: ['github'], description: 'Turn the idea into a spec with GitHub Spec Kit.' } as ProcessStage,
  designs: [
    { id: '02A / Interface', label: 'Figma Design', brands: ['figma'], description: 'Map the user experience and design the interface.' },
    { id: '02B / Architecture', label: 'Systems Design', brands: [], icon: 'layers', description: 'Define the architecture, data flows, and interfaces.' },
  ] as ProcessStage[],
  delivery: [
    { id: '03 / Build', label: 'Claude Code', brands: ['claudecode', 'modelcontextprotocol'], description: 'Bring both designs together in code and review the implementation.' },
    { id: '04 / Verify', label: 'Test', brands: ['vitest'], description: 'Verify that the implementation behaves as intended.' },
    { id: '05 / Ship', label: 'Deployment in Production', brands: ['vercel', 'amazonaws', 'googlecloud'], description: 'Ship to Vercel, AWS, or Google Cloud.' },
  ] as ProcessStage[],
}

/** Demo video files in /public, with a 16:9 poster image */
export type ProjectVideo = { src: string; poster: string; captions: string; length: string }

export type Artifact = {
  slug: string
  title: string
  descriptor: string
  metric: string
  label: string
  summary: string
  proof: string[]
  tags: string[]
  /** undefined: no live link shown; '' : "Live · URL pending"; URL: Live link */
  live?: string
  /** caption/alt name for the screenshot */
  shot: string
  /** screenshot in /public */
  image: string
  /** demo video; its thumbnail replaces the screenshot on the project's card and case study */
  video?: ProjectVideo
  /** GitHub repository */
  source: string
  challenge: string
  approach: string
}

export const artifacts: Artifact[] = [
  {
    slug: 'englishchunks', image: '/projects/englishchunks-guru.png', source: 'https://github.com/gusanchefullstack/englishchunks.guru', title: 'EnglishChunks.guru', descriptor: 'AI speaking coach in production', metric: '0', label: 'recordings sent to third-party AI APIs',
    summary: 'A privacy-first daily English practice product with pronunciation scoring from self-hosted open-source speech models and personalized AI feedback.',
    proof: ['A1–C2 learner levels', '4 AI and speech systems orchestrated'], tags: ['AI', 'SDD', 'Next.js 16', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'Stripe'],
    live: 'https://englishchunks.guru', shot: 'Daily speaking practice',
    challenge: 'Help learners practice spoken English daily without asking them to send recordings to a third-party AI service.',
    approach: 'Use self-hosted open-source speech models for scoring and combine the results with personalized feedback for A1–C2 learners.',
  },
  {
    slug: 'campaign-budget-agent', image: '/projects/campaign-budget-agent.png', source: 'https://github.com/gusanchefullstack/campaign-budget-agent', title: 'Campaign Budget Agent', descriptor: 'AI ad-budget allocation agent', metric: '500/500', label: 'decisions passed the independent evaluator',
    summary: "An agent that decides where a client's next ad dollars go, and shows the evidence behind every dollar.",
    proof: ['37/37 reference plans matched exactly', '$0.026 model cost per request'], tags: ['AI', 'Python', 'Claude', 'Message Batches API', 'SQLite', 'LLM evaluation'],
    live: 'https://gusanchefullstack.github.io/campaign-budget-agent/', shot: 'Allocation overview',
    challenge: "Allocate ad budgets for 500 client requests across 30 brands for HackerRank Orchestrate (December 2026), using only the delivery, outcome and A/B-test evidence available by each request's cutoff date.",
    approach: "Claude makes the judgment calls and deterministic code handles the money. Claude parses each request and writes the rationale, a Python planner enforces eligibility, metric limits and spend caps, and an independent SQL evaluator re-derives every number. All 500 decisions ran through the Message Batches API for about $13, with each decision's evidence and step-by-step agent trace published in a Decision Explorer.",
  },
  {
    slug: 'budgety', image: '/projects/budgety.png', source: 'https://github.com/gusanchefullstack/budgety-fstack', title: 'Budgety', descriptor: 'AI-assisted personal budgeting', metric: '167/167', label: 'acceptance criteria verified by tests',
    summary: 'A multi-currency budgeting app that imports transactions from bank statements or the Plaid API (Sandbox for now), matches each transaction to your plan, and shows whether you will reach your savings goal.',
    proof: ['630+ automated tests', '5 AI agents with no database access'], tags: ['AI', 'SDD', 'Next.js 16', 'TypeScript', 'Claude', 'Plaid', 'PostgreSQL', 'Vitest'],
    live: 'https://budgety.gustavosanchez.dev', shot: 'Budget dashboard',
    video: { src: '/videos/budgety-demo.mp4', poster: '/videos/budgety-demo.jpg', captions: '/videos/budgety-demo.vtt', length: '4:35' },
    challenge: 'Take the tedious work out of keeping a budget across countries and currencies, without letting AI change financial records on its own.',
    approach: 'Five Claude agents read statements, draft budgets, suggest where transactions belong and write the weekly analysis. Code does the arithmetic, and nothing the AI reads or suggests changes a record until the user approves it. The agents run as separate services that receive text and return structured answers. Bank connections use the Plaid API, currently in Sandbox with test banks: Plaid Link connects up to five banks, access tokens are encrypted, and up to 12 months of transactions go through the same review step as statements. Every outside vendor has a fake version, so the full test suite runs without paying for AI calls.',
  },
  {
    slug: 'voice-profile-onboarding', image: '/projects/voice-profile-onboarding.png', source: 'https://github.com/gusanchefullstack/voice-profile-onboarding', title: 'Voice Profile Onboarding', descriptor: 'Voice AI onboarding experiment', metric: '−70%', label: 'voice cost per user ($0.53 → $0.16)',
    summary: 'A two-minute voice conversation replaces a long signup form and becomes a structured profile with nearby providers.',
    proof: ['2.0 min average call, down from 5.5', '25 location-aware suggestions per user'], tags: ['AI', 'Next.js 16', 'TypeScript', 'Claude', 'ElevenLabs', 'Google Maps', 'PostgreSQL'],
    shot: 'Voice profile',
    challenge: 'Capture a household profile without a long signup form, and keep the voice cost per user low.',
    approach: 'A conversational voice agent built with Claude and ElevenLabs captures the profile in a two-minute call and returns 25 location-matched provider recommendations through the Google Maps API. Optimizing prompt orchestration and turn-taking cut the cost per user from $0.53 to $0.16 and the average call from 5.5 to 2.0 minutes.',
  },
  {
    slug: 'idiomsmastergirl', image: '/projects/idioms-master-girl.png', source: 'https://github.com/gusanchefullstack/idioms-master-girl', title: 'IdiomsMasterGirl', descriptor: 'Local-first AI idiom coach', metric: '0', label: 'recordings leave the laptop',
    summary: 'A patient English practice partner with a local AI tutor and speech recognition, built for my wife.',
    proof: ['2 speech scores per attempt', '30-day progress chart and daily streak'], tags: ['AI', 'SDD', 'Next.js 16', 'TypeScript', 'Python', 'FastAPI', 'SQLite', 'Ollama'],
    shot: 'Daily idiom',
    challenge: 'Give an A2 English learner daily speaking practice with pronunciation feedback, without voice recordings ever leaving the laptop.',
    approach: 'An offline-capable app running local inference: Gemma 4 on Ollama for AI-graded sentence feedback, and faster-whisper with per-word confidence scoring for word-level pronunciation scores. Voice recordings never leave the machine.',
  },
  {
    slug: 'fx-checker', image: '/projects/fx-checker.png', source: 'https://github.com/gusanchefullstack/fsdev-foreign-exchange-checker', title: 'FX Checker', descriptor: 'Tested currency research tool', metric: '121', label: 'automated tests',
    summary: 'A currency converter that grew into a research tool with rate history, comparisons, favorites and CSV export.',
    proof: ['100 Lighthouse accessibility score', '5 years of rate history'], tags: ['SDD', 'React 19', 'TypeScript', 'Vitest', 'Testing Library'],
    live: 'https://fsdev-foreign-exchange-checker.vercel.app', shot: 'Currency dashboard',
    challenge: 'Turn a simple currency converter into a reliable research tool.',
    approach: 'A multi-currency converter with 5-year historical rates, shareable URL state, CSV export and an offline fallback, validated by 121 automated tests and a 100/100 Lighthouse accessibility score.',
  },
  {
    slug: 'jobpilot', image: '/projects/jobpilot.png', source: 'https://github.com/gusanchefullstack/jobpilot', title: 'JobPilot', descriptor: 'AI job-hunting agent', metric: '0–100', label: 'fit score per job',
    summary: 'An agent that finds jobs, scores each one against your profile, and researches the company for you.',
    proof: ['5-section company research dossier', '17 build-plan features shipped'], tags: ['AI', 'Next.js 16', 'TypeScript', 'OpenAI GPT-4o', 'Browserbase', 'Stagehand', 'PostHog'],
    shot: 'Job fit report',
    challenge: 'Make job hunting faster: find relevant roles, judge the fit, and research each company.',
    approach: 'The agent ingests IT job listings from the Adzuna API and scores fit from 0 to 100 against the candidate profile with GPT-4o, showing matched and missing skills. A Browserbase + Stagehand browsing agent then builds a 5-part company dossier: overview, tech stack, culture, role rationale and interview prep.',
  },
]

/** Writing comes from DEV (see lib/devto.ts). This maps a DEV article id to the project it is about. */
export const postProjects: Record<number, string> = {
  5163098: 'voice-profile-onboarding',
  4873706: 'englishchunks',
  4793875: 'idiomsmastergirl',
}

export const stack: [string, IconName, string[]][] = [
  ['Languages', 'code', ['TypeScript', 'JavaScript', 'Python']],
  ['Frontend', 'layers', ['React', 'Next.js', 'Vite', 'Tailwind CSS']],
  ['Backend', 'globe', ['Node.js', 'Express', 'FastAPI']],
  ['AI', 'spark', ['Claude Code', 'Cursor', 'Claude API', 'ElevenLabs', 'Ollama']],
  ['Data', 'data', ['PostgreSQL', 'Prisma', 'Drizzle', 'Neon', 'MongoDB']],
  ['Testing', 'check', ['Vitest', 'Testing Library', 'Playwright']],
  ['Tools & deploy', 'code', ['Git', 'GitHub', 'Vercel', 'Postman', 'Figma', 'VS Code']],
]

export type Experience = { period: string; role: string; context?: string; employers?: [string, Brand][]; outcome: string }
export const experience: Experience[] = [
  { period: 'Mar 2026 — now', role: 'Software Engineer (Independent)', context: 'San Francisco, CA', outcome: 'Architected and deployed 20+ full-stack and AI-native web applications with TypeScript, React, Next.js, Node.js, Python and PostgreSQL on Vercel, Render and Neon. Built production generative AI workflows (structured LLM outputs, tool-calling agents, browser automation and privacy-first speech-to-text) with spec-driven development, automated unit and E2E tests, and WCAG 2.2 AA audits.' },
  { period: '2017 — 2026', role: 'Sales Manager, Commercial · Sales Director, LATAM · Account Director', employers: [['Genesys', 'genesys']], context: 'Bogota, Colombia', outcome: 'Led cloud contact center (CCaaS) go-to-market teams of 5 account executives and 12+ partners, delivering $4.2M in bookings, 40+ new customers and a $19M ACV pipeline in FY26. Exceeded 100% of annual bookings quota every full fiscal year (FY23–FY25) and reached 157% in FY21, working closely with presales engineering and customer success.' },
  { period: '2008 — 2016', role: 'Account Executive & Solution Sales Professional', employers: [['Microsoft', 'microsoft']], context: 'Bogota, Colombia', outcome: 'Drove enterprise and public-sector adoption of Azure, Office 365 and unified communications, reaching up to 185% of quota and 3× Circle of Excellence Gold Club.' },
  { period: '1999 — 2008', role: 'Telecom and network engineer', employers: [['Ericsson', 'ericsson'], ['Damovo', 'damovo'], ['Getronics', 'getronics'], ['Telmex', 'telmex']], outcome: 'Multitenant IP-PBX platform with 3,000 seats.' },
]

export const curriculum = {
  intro: 'AI Software Engineer · San Francisco, CA · U.S. Permanent Resident (no sponsorship required)',
  summary: 'AI and full-stack software engineer building and shipping production generative AI web applications with TypeScript, React, Next.js, Node.js, Python and PostgreSQL. Shipped 20+ applications in 2026 that use LLM APIs, structured outputs, tool-calling agents, voice AI pipelines and open-weight models, including a production AI speaking coach with 86% active user engagement and a voice agent that cut per-user inference costs by 70%. Combines hands-on, test-driven engineering with 17 years of enterprise cloud and SaaS experience at Microsoft and Genesys.',
  education: [
    'Master of Business Administration (MBA), EADA Business School (Spain) & CENTRUM PUCP (Peru)',
    'B.E., Electronic and Telecommunications Engineering, Universidad del Cauca, Colombia',
  ],
  certifications: [
    'AWS Certified AI Practitioner (2026) · AWS Certified Cloud Practitioner (2026) · Building Generative and Agentic AI Products, Stanford Continuing Studies (2026) · Google Cloud Digital Leader (2024) · Microsoft Azure Fundamentals',
    'Languages: English (professional), Spanish (native)',
  ],
  /** The downloadable résumé in /public */
  pdf: '/Gustavo-Sanchez-Resume.pdf',
}

export const contact = {
  title: 'Have a hard product problem?',
  formNote: 'Messages go straight to my inbox.',
  successMessage: 'Thanks, your message was sent. I’ll get back to you soon.',
  errorMessage: 'Sorry, your message could not be sent. Please try again, or reach me on LinkedIn.',
  intro: "I'm looking for a full-stack AI engineering role where product judgment and customer context count as much as careful delivery. Tell me what you are trying to ship.",
  availability: 'Open to full-time roles',
}

export const getArtifact = (slug: string) => artifacts.find(a => a.slug === slug)
export const pad = (n: number) => String(n).padStart(2, '0')
