import NextLink from 'next/link'
import type { ReactNode } from 'react'
import { BrandMark, Icon, toolBrands, type Brand, type IconName } from './icons'

export const wrap = 'mx-auto w-full max-w-[1184px] px-6 md:px-8'
export const overline = 'text-sm font-semibold uppercase tracking-[0.16em]'
export const text = 'text-[17px] leading-[1.65] text-sub'
export const titleStyle = 'text-[clamp(2.65rem,6vw,4.75rem)] font-bold leading-[1.04] tracking-[-0.06em]'
/** Shared corner radius for cards, panels and buttons. */
export const cornerRadius = 'rounded-xl'
export const panel = `${cornerRadius} border border-line bg-panel`
export const fieldStyle = 'w-full rounded-lg border border-line bg-page px-4 py-3 text-[17px] text-ink placeholder:text-quiet focus:border-accent focus:outline-2 focus:outline-offset-2 focus:outline-accent aria-[invalid=true]:border-danger'
export const iconButton = `${cornerRadius} inline-flex size-11 shrink-0 cursor-pointer items-center justify-center border border-line text-accent hover:bg-tint`

// Pages use client-side navigation; files (e.g. /résumé.pdf) and external URLs are plain links.
const isInternal = (to: string) => to.startsWith('/') && !/\.[a-z0-9]+$/i.test(to.split('?')[0])

/** Inline text link with a trailing icon. Internal paths use client-side navigation. */
export function TextLink({ to, children, icon = 'arrow', external = false, brand }: { to: string; children: ReactNode; icon?: IconName; external?: boolean; brand?: Brand }) {
  const cls = 'inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-bold text-accent hover:underline'
  const content = <>{brand && <BrandMark brand={brand} size={16} />}{children}<Icon name={icon} size={17} /></>
  if (external || !isInternal(to)) {
    return <a href={to} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined} className={cls}>{content}</a>
  }
  return <NextLink href={to} className={cls}>{content}</NextLink>
}

export function buttonClass(variant: 'primary' | 'secondary' | 'ghost' = 'primary') {
  return `${cornerRadius} inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 px-5 py-2.5 text-sm font-bold transition-colors ${variant === 'primary' ? 'bg-accent text-onaccent hover:bg-ink hover:text-page' : variant === 'secondary' ? 'border border-line bg-page text-ink hover:border-accent hover:text-accent' : 'text-accent hover:bg-tint'}`
}

/** Link styled as a button. For click handlers use a <button className={buttonClass()}> in a client component. */
export function ButtonLink({ children, to, icon, variant = 'primary' }: { children: ReactNode; to: string; icon?: IconName; variant?: 'primary' | 'secondary' | 'ghost' }) {
  const content = <>{children}{icon && <Icon name={icon} size={18} />}</>
  if (isInternal(to)) return <NextLink href={to} className={buttonClass(variant)}>{content}</NextLink>
  return <a href={to} target="_blank" rel="noreferrer" className={buttonClass(variant)}>{content}</a>
}

export function Tag({ children, flag = false }: { children: string; flag?: boolean }) {
  const brand = toolBrands[children]
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.08em] ${flag ? 'border-accent bg-accent text-onaccent' : 'border-line bg-tint text-sub'}`}>
      {brand && <span className="inline-flex text-accent"><BrandMark brand={brand} size={13} /></span>}
      {children}
    </span>
  )
}

export function Tags({ items }: { items: string[] }) {
  return <div className="flex flex-wrap gap-2">{items.map(tag => <Tag key={tag} flag={tag === 'AI' || tag === 'SDD'}>{tag}</Tag>)}</div>
}

export function SectionHead({ id, title, link, to }: { id: string; title: string; link: string; to: string }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
      <div>
        <p className={`${overline} mb-2 text-accent`}>{id}</p>
        <h2 className="text-3xl font-bold tracking-[-0.04em] md:text-4xl">{title}</h2>
      </div>
      <TextLink to={to}>{link}</TextLink>
    </div>
  )
}

export function Page({ label, title, intro, children }: { label: string; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <main id="main" className={`${wrap} py-12 md:py-16`}>
      <div className="mb-8 max-w-[78ch] md:mb-10">
        <p className={`${overline} mb-4 flex items-center gap-3 text-accent`}><span className="h-px w-8 bg-accent" />{label}</p>
        <h1 className={titleStyle}>{title}</h1>
        {intro && <div className={`${text} mt-4 max-w-[68ch]`}>{intro}</div>}
      </div>
      {children}
    </main>
  )
}
