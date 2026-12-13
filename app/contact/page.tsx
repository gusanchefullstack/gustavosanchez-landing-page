import type { Metadata } from 'next'
import { ContactForm } from '@/components/contact-form'
import { Icon } from '@/components/icons'
import { SocialLink } from '@/components/social-link'
import { Page, overline, panel } from '@/components/ui'
import { contact, site, socials } from '@/lib/content'

export const metadata: Metadata = { title: 'Contact' }

export default function ContactPage() {
  return (
    <Page label="05 / Contact" title={contact.title} intro={contact.intro}>
      <div className="grid gap-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:items-stretch lg:gap-8">
        <ContactForm endpoint={site.contactEndpoint} note={contact.formNote} success={contact.successMessage} failure={contact.errorMessage} />
        <div className={`${panel} flex min-w-0 flex-col gap-5 p-5 sm:p-7 md:justify-between`}>
          <section aria-labelledby="contact-details">
            <h2 id="contact-details" className="mb-4 text-2xl font-bold">Contact details</h2>
            {/* The design's email row is intentionally omitted: no public email on the site. */}
            <dl className="grid grid-cols-2 gap-x-3 gap-y-4 text-sm">
              <div><dt className="font-bold text-quiet">Location</dt><dd className="mt-1 flex items-start gap-2"><Icon name="pin" size={17} />{site.location}</dd></div>
              <div><dt className="font-bold text-quiet">Availability</dt><dd className="mt-1">{contact.availability}</dd></div>
            </dl>
          </section>
          <section aria-labelledby="contact-socials" className="border-t border-line pt-4">
            <h2 id="contact-socials" className={`${overline} mb-3 text-accent`}>Find me elsewhere</h2>
            <ul role="list" className="grid grid-cols-2 gap-2">
              {socials.map((social, index) => <li key={social.name} className={index === 0 ? 'col-span-full' : 'min-w-0'}><SocialLink social={social} compact /></li>)}
            </ul>
          </section>
        </div>
      </div>
    </Page>
  )
}
