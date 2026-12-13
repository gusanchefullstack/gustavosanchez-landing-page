import { curriculum, nav, site, socials } from '@/lib/content'
import { ButtonLink, TextLink, overline, wrap } from './ui'

export function Footer() {
  const siteLinks = nav.filter(([label]) => label !== 'Contact')
  return (
    <footer className="border-t border-line bg-tint print:hidden">
      <div className={`${wrap} py-12 md:py-16`}>
        <div className="flex flex-wrap items-center justify-between gap-6 border-b border-line pb-10">
          <div>
            <p className={`${overline} mb-3 text-accent`}>Get in touch</p>
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">Hiring for an AI engineering role? Let&apos;s talk.</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink to="/contact" icon="arrow">Contact me</ButtonLink>
            <ButtonLink to={curriculum.pdf} variant="secondary" icon="download">Download résumé</ButtonLink>
          </div>
        </div>
        <div className="grid gap-8 py-10 sm:grid-cols-3">
          <div>
            <h3 className={overline}>Contact</h3>
            <div className="mt-1 flex flex-col items-start">
              <TextLink to="/contact" icon="mail">Send a message</TextLink>
              {socials.slice(0, 2).map(s => <TextLink key={s.name} to={s.url} icon="external" brand={s.icon} external>{s.name}</TextLink>)}
            </div>
          </div>
          <div>
            <h3 className={overline}>Elsewhere</h3>
            <div className="mt-1 flex flex-col items-start">
              {socials.slice(2).map(s => <TextLink key={s.name} to={s.url} icon="external" brand={s.icon} external>{s.name}</TextLink>)}
            </div>
          </div>
          <div>
            <h3 className={overline}>Site</h3>
            <div className="mt-1 flex flex-col items-start">
              {siteLinks.map(([label, href]) => <TextLink key={href} to={href}>{label}</TextLink>)}
            </div>
          </div>
        </div>
        <p className="border-t border-line pt-5 text-sm text-quiet">{site.copyright}</p>
      </div>
    </footer>
  )
}
