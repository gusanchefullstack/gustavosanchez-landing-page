import type { MetadataRoute } from 'next'
import { site } from '@/lib/content'

// Search engines, AI assistants and agents are all welcome. LLM-readable summaries: /llms.txt and /llms-full.txt
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${site.url}/sitemap.xml` }
}
