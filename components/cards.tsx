import Image from 'next/image'
import NextLink from 'next/link'
import { pad, type Artifact, type ProjectVideo } from '@/lib/content'
import type { Post } from '@/lib/devto'
import { VideoThumbnail } from './video-thumbnail'
import { Icon } from './icons'
import { Tags, TextLink, overline, panel, text } from './ui'

function LayerAiCube() {
  return (
    <g>
      <path d="M0-10 30 0 0 10-30 0Z" stroke="var(--decor)" strokeWidth="1" />
      <g filter="url(#exploded-cube-shadow)">
        <path d="M-22-17 0-10V7L-22 0Z" fill="var(--panel)" />
        <path d="M0-10 22-17V0L0 7Z" fill="var(--tint)" />
        <path d="M0-24 22-17 0-10-22-17Z" fill="var(--page)" />
      </g>
      <text transform="translate(11 -5) skewY(-18)" y="3.5" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)" stroke="none">AI</text>
    </g>
  )
}

const layers: { y: number; label: string; width?: number }[] = [{ y: 254, label: 'Infrastructure', width: 70 }, { y: 158, label: 'Application' }, { y: 62, label: 'Interface' }]

/** Hero artwork: interface, application and infrastructure layers, each with an AI cube at its center. */
export function Blueprint() {
  return (
    <figure className="relative mx-auto w-full max-w-[340px] self-center md:mx-0 md:justify-self-end">
      <svg role="img" aria-label="Three layers (interface, application and infrastructure), each with an AI cube at its center." viewBox="0 0 340 340" className="block aspect-square w-full font-sans" fill="none">
        <defs>
          <pattern id="exploded-grid" width="24" height="24" patternUnits="userSpaceOnUse" x="2" y="2">
            <rect width="24" height="24" fill="var(--page)" />
            <path d="M24 0H0V24" stroke="var(--line)" />
          </pattern>
          <filter id="exploded-layer-shadow" x="-15%" y="-20%" width="135%" height="150%" colorInterpolationFilters="sRGB">
            <feDropShadow dx="0" dy="4" stdDeviation="3" style={{ floodColor: 'var(--decor)', floodOpacity: 'var(--illustration-shadow-opacity)' }} />
          </filter>
          <filter id="exploded-cube-shadow" x="-25%" y="-25%" width="160%" height="175%" colorInterpolationFilters="sRGB">
            <feDropShadow dx="0" dy="2" stdDeviation="1.5" style={{ floodColor: 'var(--decor)', floodOpacity: 'var(--illustration-shadow-opacity)' }} />
          </filter>
        </defs>
        <rect x="2" y="2" width="336" height="336" fill="url(#exploded-grid)" stroke="var(--line)" />
        <path d="M2 18V2h16m304 0h16v16M2 322v16h16m304 0h16v-16" stroke="var(--accent)" strokeWidth="1.35" />
        <g stroke="var(--accent)" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          {layers.map(({ y, label, width }) => (
            <g key={label}>
              <path d={`M170 ${y - 30} 264 ${y}v24l-94 30-94-30v-24Z`} fill="url(#exploded-grid)" filter="url(#exploded-layer-shadow)" />
              <g transform={`translate(170 ${y})`}>
                <path d="m-94 0 94 30L94 0M0 30v24" />
                <text transform="translate(-47 27) skewY(18)" y="4" textAnchor="middle" fontSize="13" fontWeight="700" style={{ fontVariantCaps: 'all-small-caps' }} textLength={width} lengthAdjust={width ? 'spacingAndGlyphs' : undefined} stroke="none" fill="var(--accent)">{label}</text>
                <LayerAiCube />
              </g>
            </g>
          ))}
        </g>
      </svg>
    </figure>
  )
}

/** Product screenshot in the design's browser-window frame. Without `image`, shows the illustrative mini-visual (`variant` 0–5). With `video`, the demo's thumbnail takes the screenshot's place. */
export function Shot({ name, variant, image, video, large = false }: { name: string; variant: number; image?: string; video?: ProjectVideo; large?: boolean }) {
  const sizes = large ? '(min-width: 1024px) 768px, 100vw' : '(min-width: 768px) 420px, 100vw'
  return (
    <figure className={`relative flex items-center justify-center overflow-hidden rounded-lg border border-line bg-tint p-5 ${large ? 'min-h-[260px] sm:min-h-[390px] sm:p-12' : 'min-h-[190px]'}`} aria-label={image ? undefined : `${name} illustrative screenshot placeholder`}>
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_right,var(--line)_1px,transparent_1px),linear-gradient(to_bottom,var(--line)_1px,transparent_1px)] bg-[size:20px_20px] opacity-50" />
      <div className={`relative w-full overflow-hidden rounded-lg border border-line bg-page shadow-xl ${large ? 'max-w-3xl' : 'max-w-[420px]'}`}>
        <div className="flex items-center gap-1.5 border-b border-line px-3 py-2.5 text-quiet">
          <i className="size-1.5 rounded-full bg-accent" /><i className="size-1.5 rounded-full bg-decor" /><i className="size-1.5 rounded-full bg-line" />
          <span className="ml-auto truncate pl-3 text-xs font-semibold">{image ? name : 'UI PREVIEW'}</span>
        </div>
        {video ? (
          <VideoThumbnail name={name} video={video} sizes={sizes} />
        ) : image ? (
          <Image src={image} alt={`${name} screenshot`} width={1440} height={900} sizes={sizes} className="aspect-[16/10] w-full object-cover object-top" />
        ) : (
          <div className={`grid gap-3 p-4 ${large ? 'sm:p-8' : ''}`}>
            <p className="break-words text-sm font-bold text-ink">{name}</p>
            <div className="flex h-14 items-center justify-center gap-1 rounded-md border border-line bg-tint px-3 text-accent" aria-hidden="true">
              {variant === 0 || variant === 2
                ? [9, 17, 12, 28, 37, 23, 32, 14, 23, 33, 19, 12, 24, 14, 8].map((h, i) => <span key={i} className="w-[3px] rounded-full bg-accent" style={{ height: `${variant === 2 ? Math.max(7, h - i) : h}px` }} />)
                : variant === 1
                  ? [15, 34, 24, 43, 29, 39, 45].map((h, i) => <span key={i} className="mb-1 w-3 self-end rounded-t bg-accent last:bg-decor" style={{ height: h }} />)
                  : variant === 4
                    ? <svg viewBox="0 0 180 48" className="h-full w-full" fill="none"><path d="m0 38 21-8 18 3 24-18 19 8 19-8 19-2 13 8 23-15 24-2" stroke="currentColor" strokeWidth="2" /></svg>
                    : variant === 5
                      ? <><Icon name="check" /><div className="ml-2 h-2 w-2/3 rounded-full bg-line"><div className="h-full w-4/5 rounded-full bg-accent" /></div></>
                      : <><Icon name="document" /><div className="ml-2 grid w-2/3 gap-2"><span className="h-1.5 w-full rounded-full bg-accent" /><span className="h-1.5 w-3/5 rounded-full bg-decor" /></div></>}
            </div>
            <div className="h-2 w-2/3 rounded-full bg-line" />
            <div className="h-2 w-2/5 rounded-full bg-line" />
          </div>
        )}
      </div>
    </figure>
  )
}

/** `writeUp`: URL slug of the project's DEV post, from getWriteUps(). */
export function ArtifactCard({ artifact: a, index, compact = false, writeUp }: { artifact: Artifact; index: number; compact?: boolean; writeUp?: string }) {
  const href = `/artifacts/${a.slug}`
  return (
    <article className={`${panel} min-w-0 ${compact ? 'flex flex-col p-5 md:p-6' : 'grid items-start gap-6 p-5 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:p-6 lg:grid-cols-[1.45fr_1fr] lg:gap-8 lg:p-8'}`}>
      {!compact && <div className="md:col-start-2 md:row-start-1"><Shot name={a.title} variant={index} image={a.image} video={a.video} /></div>}
      <div className={`flex flex-col ${compact ? 'h-full' : 'md:col-start-1 md:row-start-1'}`}>
        {compact && <p className={`${overline} mb-5 flex items-center justify-between text-quiet`}><span>/{pad(index + 1)}</span><Icon name="code" size={18} /></p>}
        <p className="text-4xl leading-none font-bold tracking-tight text-accent">{a.metric}</p>
        <p className="mt-2 text-sm font-semibold text-sub">{a.label}</p>
        <h3 className={`${compact ? 'mt-5 text-xl' : 'mt-6 text-2xl'} font-bold tracking-tight`}>
          <NextLink className="inline-flex min-h-11 items-center gap-2 hover:text-accent" href={href}>
            {!compact && <span className="text-sm text-accent">{pad(index + 1)} /</span>}{a.title}
          </NextLink>
        </h3>
        <p className="text-sm text-quiet">{a.descriptor}</p>
        {!compact && (
          <>
            <p className={`${text} my-4`}>{a.summary}</p>
            <Tags items={a.tags} />
            <ul className="mt-5 grid gap-2 text-sm font-semibold text-sub">{a.proof.map(p => <li key={p} className="flex gap-2"><Icon name="check" size={17} />{p}</li>)}</ul>
          </>
        )}
        <div className="mt-auto flex flex-wrap gap-x-5 pt-3">
          <TextLink to={href}>Case study</TextLink>
          {!compact && (
            <>
              {a.live ? <TextLink to={a.live} external icon="external">Live</TextLink> : a.live === '' && <span className="self-center text-sm text-quiet">Live · URL pending</span>}
              <TextLink to={a.source} external icon="external">Source</TextLink>
              {writeUp && <TextLink to={`/writing/${writeUp}`}>Write-up</TextLink>}
            </>
          )}
        </div>
      </div>
    </article>
  )
}

export function Meta({ post }: { post: Post }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-quiet">
      <span>{post.date}</span><span aria-hidden="true">·</span>
      <span className="inline-flex items-center gap-1.5"><Icon name="clock" size={15} />{post.minutes} min read</span>
    </p>
  )
}

export function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  const href = `/writing/${post.slug}`
  return (
    <article className={`rounded-xl border border-line ${featured ? 'bg-tint p-6 sm:p-8' : 'bg-panel p-5 sm:p-6'}`}>
      {featured && <p className={`${overline} mb-4 text-accent`}>Featured post</p>}
      <Meta post={post} />
      <h3 className={`${featured ? 'text-2xl sm:text-3xl' : 'text-xl'} mt-3 font-bold leading-tight tracking-tight`}>
        <NextLink className="inline-flex min-h-11 items-center hover:text-accent" href={href}>{post.title}</NextLink>
      </h3>
      <p className="mt-3 mb-4 text-sm leading-relaxed text-quiet">{post.excerpt}</p>
      <Tags items={post.tags} />
      <div className="mt-2"><TextLink to={href}>Read</TextLink></div>
    </article>
  )
}
