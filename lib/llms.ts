/** Builds /llms.txt and /llms-full.txt (https://llmstxt.org) from the same content the site renders. */
import { getPosts } from './devto'
import { artifacts, contact, curriculum, experience, home, nav, process, site, socials, stack } from './content'

const u = (path: string) => `${site.url}${path === '/' ? '' : path}`
const header = () => [`# ${site.name}`, '', `> ${site.role} in ${site.location}. ${home.headline} ${home.headlineAccent}`, '', home.about[0], '']
const projects = () => artifacts.map(a => `- [${a.title}](${u(`/artifacts/${a.slug}`)}): ${a.descriptor}. ${a.summary} Key result: ${a.metric} ${a.label}.${a.live ? ` Live: ${a.live}.` : ''} Source: ${a.source}`)
const profiles = () => socials.map(s => `- [${s.name}](${s.url}): ${s.handle}`)

export function llmsTxt() {
  return [
    ...header(),
    '## Pages', '',
    ...nav.map(([label, href]) => `- [${label}](${u(href)})`),
    '', '## Projects', '', ...projects(),
    '', '## Profiles', '', ...profiles(),
    '', '## Resources', '',
    `- [Full context](${u('/llms-full.txt')}): About, process, experience, skills, education, projects and writing in one file.`,
    `- [Résumé (PDF)](${u(curriculum.pdf)})`,
    `- [Sitemap](${u('/sitemap.xml')})`, '',
  ].join('\n')
}

export async function llmsFullTxt() {
  const posts = await getPosts()
  return [
    ...header(),
    ...home.about.slice(1).flatMap(p => [p, '']),
    `## ${process.label}: ${process.title}`, '',
    ...[process.spec, ...process.designs, ...process.delivery].map(s => `- ${s.id} — ${s.label}: ${s.description}`),
    'The interface (Figma) and architecture (systems design) tracks run in parallel after the spec and come together in the build.', '',
    '## Summary', '', curriculum.intro, '', curriculum.summary, '',
    '## Experience', '',
    ...experience.flatMap(e => [`### ${e.role} (${e.period})`, [e.employers?.map(([c]) => c).join(', '), e.context].filter(Boolean).join(' · '), '', e.outcome, '']),
    '## Projects', '',
    ...artifacts.flatMap(a => [`### ${a.title} — ${a.descriptor}`, `${u(`/artifacts/${a.slug}`)}`, '', `- Challenge: ${a.challenge}`, `- Approach: ${a.approach}`, `- Outcome: ${a.summary}`, `- Proof: ${[`${a.metric} ${a.label}`, ...a.proof].join('; ')}`, `- Stack: ${a.tags.join(', ')}`, ...(a.live ? [`- Live: ${a.live}`] : []), `- Source: ${a.source}`, '']),
    '## Skills', '', ...stack.map(([group, , names]) => `- ${group}: ${names.join(', ')}`), '',
    '## Education & certifications', '', ...[...curriculum.education, ...curriculum.certifications].map(e => `- ${e}`), '',
    '## Writing', '', ...posts.map(p => `- [${p.title}](${u(`/writing/${p.slug}`)}) (${p.date})`), '',
    '## Contact', '', `${contact.availability}. Use the contact form at ${u('/contact')} or LinkedIn.`, '',
    '## Profiles', '', ...profiles(), '',
  ].join('\n')
}
