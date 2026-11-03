import type { Metadata } from 'next'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { NotFoundContent } from '@/components/NotFoundContent'
import { siteName } from '@/lib/seo'
import { cormorant, mulish } from './(frontend)/fonts'
import './(frontend)/globals.css'

// För adresser som ingen route matchar (t.ex. /a/b/c). Renderas utanför alla
// layouts, så den har egen <html> och samma header och footer som sajten.
// 404 inne på sajten (t.ex. /mobler/finns-inte) hanteras av (site)/not-found.tsx.

export const metadata: Metadata = { title: `Sidan finns inte – ${siteName}` }

export default function GlobalNotFound() {
  return (
    <html lang="sv" className={`${cormorant.variable} ${mulish.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <SiteHeader />
        <main id="main" className="flex-1">
          <NotFoundContent />
        </main>
        <SiteFooter />
      </body>
    </html>
  )
}
