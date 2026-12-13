import type { Metadata } from 'next'
import { BrandMark } from '@/components/icons'
import { ButtonLink, Page, Tags, TextLink, panel, text } from '@/components/ui'
import { artifacts, curriculum, experience, site, stack } from '@/lib/content'

export const metadata: Metadata = { title: 'Curriculum' }

export default function CurriculumPage() {
  return (
    <Page label="06 / Curriculum" title={site.name} intro={curriculum.intro}>
      <div className="mb-6 flex justify-end print:hidden"><ButtonLink to={curriculum.pdf} icon="download">Download PDF</ButtonLink></div>
      <div className={`${panel} p-5 sm:p-8 print:border-0 print:bg-white print:p-0 print:text-black`}>
        <section className="mb-8"><h2 className="mb-3 text-2xl font-bold">Summary</h2><p className={`${text} max-w-[68ch] print:text-black`}>{curriculum.summary}</p></section>
        <section className="mb-8">
          <h2 className="mb-3 text-2xl font-bold">Experience</h2>
          {experience.map(({ period, role, employers, context, outcome }) => (
            <div key={role} className="grid gap-2 border-t border-line py-4 sm:grid-cols-[145px_1fr]">
              <p className="text-sm font-bold text-accent print:text-black">{period}</p>
              <div>
                <h3 className="text-lg font-bold">{role}</h3>
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-semibold text-quiet print:text-black">
                  {employers?.map(([company, brand]) => <span key={company} className="inline-flex items-center gap-1.5"><span className="inline-flex text-accent print:text-black"><BrandMark brand={brand} size={16} /></span>{company}</span>)}
                  {context && <span>{employers && '· '}{context}</span>}
                </div>
                <p className={`${text} mt-2 print:text-black`}>{outcome}</p>
              </div>
            </div>
          ))}
        </section>
        <section className="mb-8"><h2 className="mb-2 text-2xl font-bold">Featured projects</h2><ul>{artifacts.slice(0, 3).map(a => <li key={a.slug}><TextLink to={`/artifacts/${a.slug}`}>{a.title}</TextLink></li>)}</ul></section>
        <section className="mb-8"><h2 className="mb-3 text-2xl font-bold">Skills</h2><div className="grid gap-4">{stack.map(([group, , names]) => <div key={group}><h3 className="mb-2 text-sm font-bold">{group}</h3><Tags items={names} /></div>)}</div></section>
        <section>
          <h2 className="mb-3 text-2xl font-bold">Education &amp; certifications</h2>
          <div className="grid gap-2 text-sm text-quiet">{[...curriculum.education, ...curriculum.certifications].map(item => <p key={item} className="border-t border-line py-3">{item}</p>)}</div>
        </section>
      </div>
    </Page>
  )
}
