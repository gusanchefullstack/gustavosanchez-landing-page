import type { Metadata } from 'next'
import { ArtifactCard } from '@/components/cards'
import { Page } from '@/components/ui'
import { artifacts } from '@/lib/content'
import { getWriteUps } from '@/lib/devto'

export const metadata: Metadata = { title: 'Artifacts' }

export default async function ArtifactsPage() {
  const writeUps = await getWriteUps()
  return (
    <Page label="02 / Selected work" title="Artifacts" intro="Projects I designed and shipped. Each one shows the problem, the decision I made and the evidence.">
      <div className="grid gap-5">{artifacts.map((a, i) => <ArtifactCard key={a.slug} artifact={a} index={i} writeUp={writeUps[a.slug]} />)}</div>
    </Page>
  )
}
