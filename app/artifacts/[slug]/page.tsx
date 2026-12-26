import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Shot } from '@/components/cards'
import { ButtonLink, Page, Tags, TextLink, panel, text } from '@/components/ui'
import { artifacts, getArtifact, pad } from '@/lib/content'

// Everything on this page depends on the slug, and every slug is prerendered by
// generateStaticParams, so there is no shared shell worth streaming around it.
export const instant = false

export function generateStaticParams() {
  return artifacts.map(a => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: PageProps<'/artifacts/[slug]'>): Promise<Metadata> {
  const a = getArtifact((await params).slug)
  return a ? { title: a.title, description: a.summary } : {}
}

export default async function ArtifactPage({ params }: PageProps<'/artifacts/[slug]'>) {
  const a = getArtifact((await params).slug)
  if (!a) notFound()
  const index = artifacts.indexOf(a)
  const next = artifacts[(index + 1) % artifacts.length]
  return (
    <Page label={`Artifacts / ${pad(index + 1)}`} title={a.title} intro={a.descriptor}>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div><p className="text-5xl font-bold tracking-tight text-accent">{a.metric}</p><p className="mt-2 text-sub">{a.label}</p></div>
        <div className="flex flex-wrap gap-3">
          {a.live && <ButtonLink to={a.live} icon="external">Live demo</ButtonLink>}
          <ButtonLink to={a.source} variant="secondary" icon="code">Browse source</ButtonLink>
        </div>
      </div>
      <Shot name={a.title} variant={index} image={a.image} video={a.video} large />
      <div className="mt-10 grid max-w-[68ch] gap-8">
        {[['Challenge', a.challenge], ['Approach', a.approach], ['Outcome', a.summary]].map(([heading, copy]) => (
          <section key={heading}><h2 className="mb-2 text-2xl font-bold">{heading}</h2><p className={text}>{copy}</p></section>
        ))}
      </div>
      <section className="mt-10">
        <h2 className="mb-4 text-2xl font-bold">Proof</h2>
        <div className="grid gap-3 sm:grid-cols-3">{[`${a.metric} ${a.label}`, ...a.proof].map(proof => <p key={proof} className={`${panel} p-5 font-semibold text-accent`}>{proof}</p>)}</div>
      </section>
      <section className="my-9"><h2 className="mb-4 text-2xl font-bold">Stack</h2><Tags items={a.tags} /></section>
      <div className="flex flex-wrap justify-between gap-3 border-t border-line pt-4">
        <TextLink to="/artifacts">All artifacts</TextLink>
        <TextLink to={`/artifacts/${next.slug}`}>Next artifact</TextLink>
      </div>
    </Page>
  )
}
