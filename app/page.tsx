import { ArtifactCard, Blueprint, PostCard } from '@/components/cards'
import { Portrait } from '@/components/portrait'
import { ProcessFlow } from '@/components/process-flow'
import { SectionHead, overline, text, titleStyle, wrap } from '@/components/ui'
import { artifacts, home, site } from '@/lib/content'
import { getPosts, getWriteUps } from '@/lib/devto'

export default async function AboutPage() {
  const writeUps = await getWriteUps()
  return (
    <main id="main" className={`${wrap} pt-12 pb-16 md:pt-16 md:pb-24`}>
      <section className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,30%)] lg:grid-cols-[1fr_340px] lg:gap-12">
        <div>
          <div className="mb-6">
            <p className={`${overline} flex items-center gap-3 text-accent`}><span className="h-px w-8 bg-accent" />{home.overline}</p>
          </div>
          <div className="flex items-center gap-4">
            <Portrait />
            <div>
              <p className="text-xl font-bold tracking-tight">{site.name}</p>
              <p className="mt-1 text-sm font-medium leading-relaxed text-sub">{site.role} <span className="px-0.5 text-accent">·</span> {site.location}</p>
            </div>
          </div>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-line bg-tint px-3 py-2 text-sm font-semibold text-accent"><span className="size-2 shrink-0 rounded-full bg-accent" />{site.availability}</div>
          <h1 className={`${titleStyle} mt-6 md:max-lg:text-[clamp(2.85rem,5.6vw,3.5rem)] lg:text-[clamp(3.6rem,5.2vw,4.75rem)]`}>{home.headline} <span className="text-accent">{home.headlineAccent}</span></h1>
        </div>
        <Blueprint />
      </section>
      <section className="mt-8 md:mt-9" aria-labelledby="about-title">
        <h2 id="about-title" className={`${overline} mb-3 text-accent`}>{home.aboutLabel}</h2>
        <div className={`${text} max-w-[68ch] space-y-4`}>
          {home.about.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        <ProcessFlow />
      </section>
      <section aria-label="Projects and impact in numbers" className="mt-9 grid divide-y divide-line rounded-xl border border-line bg-tint sm:grid-cols-3 sm:divide-x sm:divide-y-0 md:mt-10">
        {home.stats.map(([value, label]) => (
          <div key={value} className="px-6 py-5 md:px-8">
            <p className="text-4xl font-bold tracking-[-0.05em] text-accent md:text-[44px]">{value}</p>
            <p className="mt-1 text-sm font-semibold leading-relaxed text-sub">{label}</p>
          </div>
        ))}
      </section>
      <section className="mt-12 md:mt-16">
        <SectionHead id="01 / Selected work" title="Featured artifacts" link="See all artifacts" to="/artifacts" />
        <div className="grid gap-4 md:grid-cols-3">{artifacts.slice(0, 3).map((a, i) => <ArtifactCard key={a.slug} artifact={a} index={i} compact writeUp={writeUps[a.slug]} />)}</div>
      </section>
      <section className="mt-12 md:mt-16">
        <SectionHead id="02 / Field notes" title="Latest writing" link="Read all writing" to="/writing" />
        <div className="grid gap-4 md:grid-cols-2">{(await getPosts()).slice(0, 2).map(p => <PostCard key={p.slug} post={p} />)}</div>
      </section>
    </main>
  )
}
