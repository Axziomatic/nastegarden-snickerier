import type { Metadata } from 'next'
import React from 'react'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { DraftModeTools } from '@/components/preview/DraftModeTools'
import { serverURL } from '@/lib/preview'
import { siteName, siteTagline } from '@/lib/seo'
import { cormorant, mulish } from './fonts'
import './globals.css'

// Standard för sidor som inte sätter egen metadata (t.ex. 404). Övriga använder src/lib/metadata.ts.
export const metadata: Metadata = {
  metadataBase: new URL(serverURL),
  title: {
    default: siteName,
    template: `%s – ${siteName}`,
  },
  description: `${siteTagline}.`,
  openGraph: { type: 'website', locale: 'sv_SE', siteName },
}

export default function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="sv" className={`${cormorant.variable} ${mulish.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-cream focus:px-4 focus:py-2 focus:text-ink"
        >
          Hoppa till innehållet
        </a>
        {children}
        <SiteFooter />
        <DraftModeTools />
      </body>
    </html>
  )
}
