import { cacheLife, cacheTag } from 'next/cache'
import { postProjects, site } from './content'

/** DEV (dev.to) is the source of truth for the Writing section. */
const DEV_USERNAME = 'gusanchedev'
const API = 'https://dev.to/api'

export type Post = {
  id: number
  /** URL slug on this site: DEV's slug without its random suffix */
  slug: string
  title: string
  /** e.g. "Dec 2, 2026" */
  date: string
  published: string
  minutes: number
  tags: string[]
  excerpt: string
  /** canonical post on DEV */
  url: string
  cover: string | null
  /** slug of the project the post is about, if any */
  artifact?: string
}

export type FullPost = Post & { markdown: string }

type DevListItem = {
  id: number; slug: string; title: string; description: string; published_at: string
  reading_time_minutes: number; tag_list: string[]; url: string; cover_image: string | null
}
type DevArticle = Omit<DevListItem, 'tag_list'> & { tags: string[]; body_markdown: string }

async function dev<T>(path: string): Promise<T> {
  const res = await fetch(`${API}${path}`, { headers: { Accept: 'application/vnd.forem.api-v1+json', 'User-Agent': site.url } })
  if (!res.ok) throw new Error(`DEV API ${path} responded ${res.status}`)
  return res.json() as Promise<T>
}

const localSlug = (devSlug: string) => devSlug.replace(/-[a-z0-9]{2,6}$/, '')
const formatDate = (iso: string) => new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

function toPost(a: DevListItem | DevArticle, tags: string[]): Post {
  return {
    id: a.id, slug: localSlug(a.slug), title: a.title, date: formatDate(a.published_at), published: a.published_at,
    minutes: a.reading_time_minutes, tags, excerpt: a.description, url: a.url, cover: a.cover_image, artifact: postProjects[a.id],
  }
}

/** All published DEV posts, newest first. Refreshed hourly. */
export async function getPosts(): Promise<Post[]> {
  'use cache'
  cacheLife('hours')
  cacheTag('devto')
  const list = await dev<DevListItem[]>(`/articles?username=${DEV_USERNAME}&per_page=100`)
  return list.map(a => toPost(a, a.tag_list)).sort((a, b) => b.published.localeCompare(a.published))
}

/** One post with its full markdown, or undefined if no post has this slug. */
export async function getPost(slug: string): Promise<FullPost | undefined> {
  'use cache'
  cacheLife('hours')
  cacheTag('devto')
  const match = (await getPosts()).find(p => p.slug === slug)
  if (!match) return undefined
  const a = await dev<DevArticle>(`/articles/${match.id}`)
  return { ...toPost(a, a.tags), markdown: a.body_markdown }
}

/** Project slug → URL slug of its newest DEV write-up (from postProjects in content.ts). */
export async function getWriteUps(): Promise<Record<string, string>> {
  const writeUps: Record<string, string> = {}
  for (const post of await getPosts()) if (post.artifact && !writeUps[post.artifact]) writeUps[post.artifact] = post.slug
  return writeUps
}
