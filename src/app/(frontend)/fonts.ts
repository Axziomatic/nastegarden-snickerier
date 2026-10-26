import { Cormorant_Garamond, Mulish } from 'next/font/google'

export const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

export const mulish = Mulish({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-mulish',
  display: 'swap',
})
