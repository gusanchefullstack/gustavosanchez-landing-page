import type { Metadata } from 'next'
import { PostCard } from '@/components/cards'
import { Page } from '@/components/ui'
import { devSocial } from '@/lib/content'
import { getPosts } from '@/lib/devto'

export const metadata: Metadata = { title: 'Writing' }

export default async function WritingPage() {
  const posts = await getPosts()
  return (
    <Page label="04 / Field notes" title="Writing" intro={<>Notes on building AI products. Also published on <a className="font-bold text-accent underline" href={devSocial.url}>DEV</a>.</>}>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p, i) => (
          <div key={p.slug} className={`grid min-w-0 ${i === 0 ? 'md:col-span-full' : i === posts.length - 1 ? 'md:max-lg:col-span-full' : ''}`}>
            <PostCard post={p} featured={i === 0} />
          </div>
        ))}
      </div>
    </Page>
  )
}
