import type { Metadata } from 'next'
import React from 'react'
import { cormorant, mulish } from './fonts'
import './globals.css'

export const metadata: Metadata = {
  title: 'Nästegården Snickerier',
  description: 'Handbyggda bord i massivt trä.',
}

export default function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="sv" className={`${cormorant.variable} ${mulish.variable}`}>
      <body>
        <main>{children}</main>
      </body>
    </html>
  )
}
