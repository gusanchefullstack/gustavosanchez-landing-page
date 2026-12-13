import type { Social } from '@/lib/content'
import { BrandMark, Icon } from './icons'
import { panel } from './ui'

export function SocialLink({ social, featured = false, compact = false }: { social: Social; featured?: boolean; compact?: boolean }) {
  if (compact) {
    return (
      <a href={social.url} target="_blank" rel="noreferrer" className="flex min-h-11 min-w-0 items-center gap-2 rounded-lg border border-line bg-tint px-2.5 py-1.5 text-sm font-bold leading-snug hover:border-accent">
        <span className="text-accent"><BrandMark brand={social.icon} size={17} /></span>
        <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">{social.name}<span className="sr-only"> · {social.handle}</span></span>
        <span className="text-accent"><Icon name="external" size={14} /></span>
      </a>
    )
  }
  return (
    <a href={social.url} target="_blank" rel="noreferrer" className={`${panel} flex min-h-11 items-center gap-3 px-4 hover:border-accent ${featured ? 'py-4' : 'py-2.5'}`}>
      <span className="inline-flex text-accent"><BrandMark brand={social.icon} size={featured ? 24 : 20} /></span>
      <span className="min-w-0 flex-1">
        <span className={`block font-bold ${featured ? 'text-lg' : 'text-sm'}`}>{social.name}</span>
        <span className="block [overflow-wrap:anywhere] text-sm text-quiet">{social.handle}</span>
      </span>
      <span className="text-accent"><Icon name="external" size={16} /></span>
    </a>
  )
}
