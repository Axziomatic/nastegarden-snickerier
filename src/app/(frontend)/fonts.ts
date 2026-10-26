import { Cormorant_Garamond, Mulish } from 'next/font/google'

// Bara vikterna som används – varje fil konkurrerar med hero-bilden om bandbredden.
// Cormorant: 300 (stora rubriker), 400 (övriga rubriker), kursiv (citat).
export const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

// Variabelt typsnitt – en fil täcker alla vikter. Används aldrig kursivt.
export const mulish = Mulish({
  subsets: ['latin'],
  variable: '--font-mulish',
  display: 'swap',
})
