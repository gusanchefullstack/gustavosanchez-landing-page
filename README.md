# gustavosanchez.dev

Personal site of Gustavo Sanchez, full-stack AI software engineer. Live at [gustavosanchez.dev](https://www.gustavosanchez.dev).

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Cache Components), React 19, TypeScript
- Tailwind CSS 4, Raleway via `next/font`
- Writing pulled from [DEV](https://dev.to/gusanchedev) and rendered with `react-markdown`
- Contact form via [Formspree](https://formspree.io)
- Hosted on [Vercel](https://vercel.com)

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm run start
```

All copy lives in `lib/content.ts`; blog posts are edited on DEV and refresh on the site within an hour.
