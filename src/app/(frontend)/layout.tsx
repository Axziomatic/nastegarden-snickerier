import type { Metadata } from 'next'
import React from 'react'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { DraftModeTools } from '@/components/preview/DraftModeTools'
import { cormorant, mulish } from './fonts'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Nästegården Snickerier',
    template: '%s – Nästegården Snickerier',
  },
  description: 'Handbyggda bord i massivt trä.',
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
