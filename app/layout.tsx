import type { Metadata } from 'next'
import { Raleway } from 'next/font/google'
import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { themeScript } from '@/lib/theme'
import { site } from '@/lib/content'
import './globals.css'

const raleway = Raleway({ variable: '--font-raleway', subsets: ['latin'], display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.defaultTitle, template: `%s · ${site.name}` },
  description: site.description,
  openGraph: { title: site.defaultTitle, description: site.description, url: site.url, siteName: site.name, type: 'website' },
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" data-theme="dark" className={raleway.variable} suppressHydrationWarning>
      <head>
        {/* Must run synchronously before first paint to avoid a theme flash (next/script defers inline code). */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans">
        <a href="#main" className="sr-only z-30 rounded bg-accent px-4 py-3 font-bold text-onaccent focus:not-sr-only focus:fixed focus:top-2 focus:left-2">Skip to content</a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
