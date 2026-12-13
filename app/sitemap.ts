import type { MetadataRoute } from 'next'
import { artifacts, nav, site } from '@/lib/content'
import { getPosts } from '@/lib/devto'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = [...nav.map(([, href]) => href), ...artifacts.map(a => `/artifacts/${a.slug}`), ...(await getPosts()).map(p => `/writing/${p.slug}`)]
  return paths.map(path => ({ url: `${site.url}${path === '/' ? '' : path}`, changeFrequency: 'monthly', priority: path === '/' ? 1 : 0.7 }))
}
