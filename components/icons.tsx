import brandMarks from '@/lib/brand-marks.json'

export const paths = {
  sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  moon: 'M20.5 14A8.7 8.7 0 0 1 10 3.5 8.8 8.8 0 1 0 20.5 14Z',
  menu: 'M4 7h16M4 12h16M4 17h16', close: 'm6 6 12 12M18 6 6 18', external: 'M6 18 18 6M8 6h10v10', arrow: 'M4 12h15m-6-6 6 6-6 6', download: 'M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7', copy: 'M8 8h12v12H8zM16 4H4v12', check: 'm5 12 4 4L19 6', code: 'm8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18',
  globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2c-5 5-5 15 0 20 5-5 5-15 0-20Z', document: 'M5 3h9l5 5v13H5zM14 3v6h5M8 13h8m-8 4h8',
  clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-5v5l3 2', pin: 'M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Zm-5 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  linkedin: 'M5 10v9M5 5v.1M10 19v-9m0 4a4 4 0 0 1 8 0v5M3 3h18v18H3z', github: 'M8 20v-3c-3 0-3-1-4-2m12 5v-3c0-1-.4-1.5-1-2 4-.5 5-2.8 5-5 0-1.3-.5-2.4-1.3-3.2.2-1 .2-2.1-.3-3-1.4 0-2.7.8-3.3 1.2a12 12 0 0 0-6.2 0C8.3 4.6 7 3.8 5.6 3.8c-.5.9-.5 2-.3 3C4.5 7.6 4 8.7 4 10c0 2.2 1 4.5 5 5-.6.5-1 1-1 2',
  x: 'M4 4h4l12 16h-4L4 4Zm16 0-7 8m-2 2-7 6', bluesky: 'M12 11C9 5 3 2 3 7c0 5 2 6 6 6-5 1-5 5-2 6 3 1 5-4 5-5 0 1 2 6 5 5 3-1 3-5-2-6 4 0 6-1 6-6 0-5-6-2-9 4Z',
  dev: 'M2 5h20v14H2zM5 9v6h1l2-1v-4L6 9H5Zm8 0h-2v6h2m-2-3h2m3-3 2 6 2-6', mentor: 'M13 4v12m3-8 5 3-5 3M3 13c1 4 5 7 12 7', master: 'M4 19V5l8 9 8-9v14',
  user: 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-2c0-4 16-4 16 0v2', layers: 'm12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5',
  spark: 'M12 2c0 6 4 10 10 10-6 0-10 4-10 10 0-6-4-10-10-10 6 0 10-4 10-10Z', data: 'M20 6c0 2-4 3-8 3S4 8 4 6s4-3 8-3 8 1 8 3ZM4 6v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0',
} as const

export type IconName = keyof typeof paths

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
      <path d={paths[name]} />
    </svg>
  )
}

export type Brand = keyof typeof brandMarks

export const toolBrands: Partial<Record<string, Brand>> = {
  TypeScript: 'typescript', JavaScript: 'javascript', Python: 'python', React: 'react', 'React 19': 'react',
  'Next.js': 'nextdotjs', 'Next.js 16': 'nextdotjs', nextjs: 'nextdotjs', Vite: 'vite', 'Tailwind CSS': 'tailwindcss',
  'Node.js': 'nodedotjs', Express: 'express', FastAPI: 'fastapi', 'Claude Code': 'claudecode', Cursor: 'cursor',
  Claude: 'claude', 'Claude API': 'claude', ElevenLabs: 'elevenlabs', Ollama: 'ollama', PostgreSQL: 'postgresql',
  Prisma: 'prisma', Drizzle: 'drizzle', Neon: 'neon', MongoDB: 'mongodb', Vitest: 'vitest',
  'Testing Library': 'testinglibrary', Playwright: 'playwright', Git: 'git', GitHub: 'github', Vercel: 'vercel',
  Postman: 'postman', Figma: 'figma', 'VS Code': 'visualstudiocode', Stripe: 'stripe', SQLite: 'sqlite',
  'Google Maps': 'googlemaps', 'OpenAI GPT-4o': 'openai', Browserbase: 'browserbase', Stagehand: 'stagehand', PostHog: 'posthog',
}

export function BrandMark({ brand, size = 20 }: { brand: Brand; size?: number }) {
  const mark = brandMarks[brand]
  if ('mask' in mark) {
    return <span aria-hidden="true" className="inline-block shrink-0 bg-current" style={{ width: size, height: size, mask: `url("${mark.mask}") center / contain no-repeat` }} />
  }
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox={mark.viewBox} fill="currentColor" className="shrink-0">
      {mark.paths.map((path, i) => (
        <path key={i} d={path} fillRule={brand === 'browserbase' || brand === 'stagehand' ? 'evenodd' : undefined} />
      ))}
    </svg>
  )
}
