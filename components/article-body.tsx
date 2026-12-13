import Markdown, { type Components } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Icon } from './icons'
import { panel, text } from './ui'

/** DEV liquid tags ({% github %}, {% embed %}, {% youtube %}) have no markdown equivalent: turn them into link cards. */
function liquidToLinks(markdown: string) {
  return markdown.replace(/\{%\s*(github|embed|youtube|link)\s+(\S+)[^%]*%\}/g, (_, kind: string, target: string) => {
    let url = target
    if (kind === 'github' && !/^https?:/.test(target)) url = `https://github.com/${target}`
    if (kind === 'youtube' && !/^https?:/.test(target)) url = `https://youtu.be/${target}`
    return `\n\n[${embedLabel(url)}](${url} "embed")\n\n`
  })
}

function embedLabel(url: string) {
  const { hostname, pathname } = new URL(url)
  if (/youtu\.?be/.test(hostname)) return 'Watch the video on YouTube'
  if (hostname === 'github.com') return `GitHub · ${pathname.replace(/^\//, '').replace(/\/$/, '')}`
  return url.replace(/^https?:\/\//, '')
}

const components: Components = {
  h1: ({ children }) => <h2 className="mt-10 mb-3 text-3xl font-bold tracking-tight">{children}</h2>,
  h2: ({ children }) => <h2 className="mt-10 mb-3 text-3xl font-bold tracking-tight">{children}</h2>,
  h3: ({ children }) => <h3 className="mt-8 mb-3 text-xl font-bold">{children}</h3>,
  h4: ({ children }) => <h4 className="mt-6 mb-2 text-lg font-bold">{children}</h4>,
  p: ({ children }) => <p className={`${text} my-4`}>{children}</p>,
  ul: ({ children }) => <ul className={`${text} my-4 list-disc space-y-1.5 pl-6 marker:text-accent`}>{children}</ul>,
  ol: ({ children }) => <ol className={`${text} my-4 list-decimal space-y-1.5 pl-6 marker:text-accent`}>{children}</ol>,
  blockquote: ({ children }) => <blockquote className="my-6 border-l-2 border-accent py-1 pl-5 italic [&>p]:my-2">{children}</blockquote>,
  hr: () => <hr className="my-10 border-line" />,
  a: ({ href = '', title, children }) => {
    const external = /^https?:/.test(href)
    if (title === 'embed') {
      return (
        <a href={href} target="_blank" rel="noreferrer" className={`${panel} not-italic flex min-h-11 items-center gap-3 px-4 py-3 text-base font-bold text-ink hover:border-accent`}>
          <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">{children}</span>
          <span className="text-accent"><Icon name="external" size={16} /></span>
        </a>
      )
    }
    return <a href={href} title={title} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} className="font-semibold text-accent underline underline-offset-2 [overflow-wrap:anywhere]">{children}</a>
  },
  // eslint-disable-next-line @next/next/no-img-element -- remote images hosted on DEV/GitHub, sizes unknown
  img: ({ src, alt }) => <img src={typeof src === 'string' ? src : undefined} alt={alt ?? ''} loading="lazy" className="my-6 w-full rounded-lg border border-line" />,
  pre: ({ children }) => <pre className={`${panel} my-5 overflow-x-auto p-4 text-sm leading-relaxed text-accent [&_code]:bg-transparent [&_code]:p-0`}>{children}</pre>,
  code: ({ children }) => <code className="rounded bg-tint px-1.5 font-mono text-[0.9em] text-accent">{children}</code>,
  table: ({ children }) => <div className="my-6 overflow-x-auto"><table className="w-full border-collapse text-left text-sm text-sub">{children}</table></div>,
  th: ({ children }) => <th className="border-b border-line px-3 py-2 font-bold text-ink">{children}</th>,
  td: ({ children }) => <td className="border-b border-line px-3 py-2 align-top">{children}</td>,
}

/** Renders a DEV post's markdown with the site's typography. */
export function ArticleBody({ markdown }: { markdown: string }) {
  return <Markdown remarkPlugins={[remarkGfm]} components={components}>{liquidToLinks(markdown)}</Markdown>
}
