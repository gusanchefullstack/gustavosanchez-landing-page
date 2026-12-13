import type { Metadata } from 'next'
import { StackTile } from '@/components/stack-tile'
import { Page, overline } from '@/components/ui'
import { stack } from '@/lib/content'

export const metadata: Metadata = { title: 'Stack' }

export default function StackPage() {
  return (
    <Page label="03 / Toolbox" title="Stack" intro="The tools I use to design, build, test and ship.">
      {stack.map(([group, icon, names]) => (
        <section key={group} className="grid gap-3 border-t border-line py-5 md:grid-cols-[170px_1fr] md:py-6">
          <h2 className={`${overline} pt-2 text-accent`}>{group}</h2>
          <ul className="flex flex-wrap gap-2.5">{names.map(n => <StackTile key={n} name={n} icon={icon} />)}</ul>
        </section>
      ))}
    </Page>
  )
}
