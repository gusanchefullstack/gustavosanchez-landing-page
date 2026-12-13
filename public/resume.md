# Gustavo Sanchez

AI Software Engineer | Full-Stack (TypeScript, React, Next.js, Node.js, Python)

San Francisco, CA · U.S. Permanent Resident (No Sponsorship Required)

[gustavosanchez.dev](https://www.gustavosanchez.dev/#contact) · [github.com/gusanchefullstack](https://github.com/gusanchefullstack) · [linkedin.com/in/gustavosanchezgalarza](https://www.linkedin.com/in/gustavosanchezgalarza)

> Text version of the PDF résumé: https://www.gustavosanchez.dev/Gustavo-Sanchez-Resume.pdf

## Summary

AI and Full-Stack Software Engineer building and shipping production generative AI web applications with TypeScript, React, Next.js, Node.js, Python, and PostgreSQL. Shipped 20+ applications in 2026 featuring LLM APIs, structured outputs, tool-calling agents, voice AI pipelines, and open-weight models—including a production AI speaking coach with 86% active user engagement and a voice agent that cut per-user inference costs by 70%. Combines hands-on, test-driven engineering with 17 years of enterprise cloud and SaaS experience at Microsoft and Genesys.

## Technical Skills

**AI & LLMs:** Generative AI, LLM APIs (Anthropic Claude, Google Gemini, OpenAI), AI Agents & Tool Calling, Multi-Agent Systems (Google ADK), Structured Output, LLM Evals, Model Context Protocol (MCP), Open-Weight & Local Models (Gemma, Ollama), Voice AI & STT (NVIDIA Parakeet, wav2vec2, faster-whisper, Silero VAD, ElevenLabs)

**Languages & Frameworks:** TypeScript, JavaScript, Python, SQL, React, Next.js, Vite, Node.js, Express.js, FastAPI, REST APIs

**Data, Auth & Payments:** PostgreSQL, MongoDB, SQLite, Prisma, Zod, JWT Authentication, Stripe

**Quality, Cloud & Tooling:** Vitest, React Testing Library, Playwright, WCAG 2.2 AA (axe, Lighthouse), AWS, Vercel, Render, Neon, DigitalOcean, Git/GitHub, Claude Code, Cursor, Spec-Driven Development

## Engineering Experience

### Software Engineer (Independent)

San Francisco, CA | Mar 2026 – Present

- Architected and deployed 20+ full-stack and AI-native web applications using TypeScript, React, Next.js, Node.js, Python, and PostgreSQL across Vercel, Render, and Neon.
- Engineered production generative AI workflows—including structured LLM outputs, tool-calling agents, browser automation, and privacy-first speech-to-text pipelines—prioritizing latency, cost efficiency, and evaluation reliability.
- Enforced software quality through spec-driven development (GitHub Spec Kit), automated unit and E2E test suites (Vitest, React Testing Library, Playwright), and WCAG 2.2 AA accessibility audits.

## Featured AI & Full-Stack Projects

### EnglishChunks.guru — Production AI Speaking Coach

[englishchunks.guru](https://englishchunks.guru/) · [code](https://github.com/gusanchefullstack/englishchunks.guru)

*Next.js, TypeScript, Python, FastAPI, PostgreSQL, Stripe*

- Launched a subscription-based AI language coach serving A1–C2 learners, achieving 86% active engagement (19 active learners out of 22 registered users) through daily speaking and writing feedback loops.
- Engineered a privacy-first speech-to-text pipeline (Silero VAD, NVIDIA Parakeet, wav2vec2) that processes audio without transmitting voice recordings to third-party AI APIs.
- Integrated open-weight LLM inference (Gemma) for learner evaluations, ElevenLabs for text-to-speech audio, and automated AI content-library audits to maintain pedagogical quality.

### Campaign Budget Agent — AI Ad-Budget Allocation Agent

[decision explorer](https://gusanchefullstack.github.io/campaign-budget-agent/) · [code](https://github.com/gusanchefullstack/campaign-budget-agent)

*Python, Claude API (Message Batches), SQLite, LLM evaluation*

- Built an AI agent for HackerRank Orchestrate (December 2026) that allocated ad budgets for 500 client requests across 30 brands, using only delivery, outcome, and A/B-test evidence available by each request's cutoff date.
- Separated judgment from money: Claude parses requests and writes rationales, while a deterministic Python planner enforces eligibility, metric limits, and spend caps; an independent SQL evaluator re-derived every number (500/500 passed, 37/37 reference plans matched).
- Ran all 500 decisions through the Message Batches API for about $13 in model calls ($0.026 per request), publishing each decision's evidence and step-by-step agent trace in a Decision Explorer.

### Voice Profile Onboarding — Real-Time Voice AI Agent

[code](https://github.com/gusanchefullstack/voice-profile-onboarding)

*Next.js, TypeScript, Claude API, ElevenLabs, Google Maps API, PostgreSQL*

- Prototyped a conversational voice agent that captures household profiles in a 2-minute call and returns 25 location-matched provider recommendations via Google Maps API.
- Slashed unit voice costs by 70% ($0.53 to $0.16 per user) and cut average call duration by 64% (5.5 to 2.0 minutes) by optimizing prompt orchestration and turn-taking flow.

### JobPilot — Autonomous Job-Hunting & Research Agent

[code](https://github.com/gusanchefullstack/jobpilot)

*Next.js, TypeScript, OpenAI GPT-4o, Browserbase, Stagehand, PostHog*

- Created an autonomous agent that ingests IT job listings via the Adzuna API and scores role fit (0–100) against candidate profiles using GPT-4o, surfacing matched and missing skills.
- Automated company intelligence using a Browserbase + Stagehand web-browsing agent that extracts public company data into a 5-part dossier (overview, tech stack, culture, role rationale, and interview prep).

### IdiomsMasterGirl — Local-First AI Idiom Coach

[code](https://github.com/gusanchefullstack/idioms-master-girl)

*Next.js, TypeScript, Python, FastAPI, SQLite, Ollama*

- Designed an offline-capable daily English practice app delivering word-level pronunciation scoring and AI-graded sentence feedback for A2 learners.
- Deployed local inference using Gemma 4 (Ollama) and faster-whisper with per-word confidence scoring, guaranteeing zero data egress for user voice recordings.

### FX Checker — Foreign Exchange Analytics App

[live demo](https://fsdev-foreign-exchange-checker.vercel.app/) · [code](https://github.com/gusanchefullstack/fsdev-foreign-exchange-checker)

*React, TypeScript, Vitest, React Testing Library*

- Delivered a multi-currency converter featuring 5-year historical rates, shareable URL state, CSV export, and offline fallback.
- Validated reliability and usability with 121 automated tests and a 100/100 Lighthouse accessibility score.

## Prior Enterprise Experience

### Genesys

Bogota, Colombia | 2017 – 2026

*Sales Manager, Commercial (2025–2026) | Sales Director, LATAM (2022–2025) | Account Director (2017–2022)*

- Directed commercial cloud contact center (CCaaS) go-to-market teams across 5 account executives and 12+ partners, delivering $4.2M in bookings, 40+ new customers, and a $19M ACV pipeline in FY26.
- Exceeded 100% of annual bookings quota every full fiscal year (FY23–FY25) and reached 157% of quota in FY21, partnering closely with presales engineering and customer success teams across banking, telecom, and healthcare.

### Microsoft

Bogota, Colombia | 2008 – 2016

*Account Executive & Solution Sales Professional*

- Drove enterprise and public-sector adoption of Azure, Office 365, and unified communications, achieving up to 185% of quota and earning 3x Circle of Excellence Gold Club recognition.

## Education & Certifications

**Master of Business Administration (MBA)** — EADA Business School (Spain) & CENTRUM PUCP (Peru)

**B.E., Electronic and Telecommunications Engineering** — Universidad del Cauca, Colombia

**Certifications:** [AWS Certified AI Practitioner](https://www.credly.com/badges/d2ab32e8-eb2e-4993-a51c-03eb8194b60d/public_url) (2026) | [AWS Certified Cloud Practitioner](https://www.credly.com/badges/a1bd5121-934e-4c51-86f2-e1b2ae272d0c/public_url) (2026) | [Building Generative and Agentic AI Products — Stanford Continuing Studies](https://www.verix.io/credential/0841fdf8-94e8-4120-aefe-429089e9106e) (2026) | [Google Cloud Digital Leader](https://www.credly.com/badges/8c368784-8810-48ff-bcd4-a62745958942/public_url) (2024) | [Microsoft Azure Fundamentals](https://www.credly.com/badges/a8285c18-9b20-4dcc-81e2-9762458b20ab/public_url)

**Languages:** English (Professional), Spanish (Native)
