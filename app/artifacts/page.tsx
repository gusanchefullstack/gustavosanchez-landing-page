import type { Metadata } from 'next'
import { ArtifactCard } from '@/components/cards'
import { Page } from '@/components/ui'
import { artifacts } from '@/lib/content'

export const metadata: Metadata = { title: 'Artifacts' }

export default function ArtifactsPage() {
  return (
    <Page label="02 / Selected work" title="Artifacts" intro="Things I designed, built and shipped. Each one shows the problem, the decision and the evidence.">
      <div className="grid gap-5">{artifacts.map((a, i) => <ArtifactCard key={a.slug} artifact={a} index={i} />)}</div>
    </Page>
  )
}
