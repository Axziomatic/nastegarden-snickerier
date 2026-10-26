import type { Metadata } from 'next'
import React from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: 'Nästegården Snickerier',
  description: 'Handbyggda bord i massivt trä.',
}

export default function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="sv">
      <body>
        <main>{children}</main>
      </body>
    </html>
  )
}
