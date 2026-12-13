import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArticleBody } from '@/components/article-body'
import { Meta, Shot } from '@/components/cards'
import { Page, Tags, TextLink } from '@/components/ui'
import { devSocial, getArtifact } from '@/lib/content'
import { getPost, getPosts } from '@/lib/devto'

// Everything on this page depends on the slug, and every slug is prerendered by
// generateStaticParams, so there is no shared shell worth streaming around it.
export const instant = false

export async function generateStaticParams() {
  return (await getPosts()).map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps<'/writing/[slug]'>): Promise<Metadata> {
  const p = await getPost((await params).slug)
  // DEV is the original: point search engines there to avoid duplicate content.
  return p ? { title: p.title, description: p.excerpt, alternates: { canonical: p.url } } : {}
}

export default async function ArticlePage({ params }: PageProps<'/writing/[slug]'>) {
  const post = await getPost((await params).slug)
  if (!post) notFound()
  const project = post.artifact ? getArtifact(post.artifact) : undefined
  return (
    <Page label="Writing / Article" title={post.title}>
      <article className="max-w-[68ch]">
        <Meta post={post} />
        <div className="mt-4 mb-8"><Tags items={post.tags} /></div>
        <ArticleBody markdown={post.markdown} />
        {project && (
          <figure className="my-10">
            <Shot name={project.title} variant={0} image={project.image} large />
            <figcaption className="mt-2 text-sm text-quiet">Figure 01 · {project.title}</figcaption>
          </figure>
        )}
        <div className="mt-8 flex flex-wrap gap-x-6">
          {project && <TextLink to={`/artifacts/${project.slug}`}>About the project</TextLink>}
          <TextLink to={post.url} external icon="external" brand={devSocial.icon}>Originally published on DEV</TextLink>
        </div>
      </article>
    </Page>
  )
}
