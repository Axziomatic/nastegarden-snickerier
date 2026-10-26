import type { ComponentProps, ReactNode } from 'react'
import type { FurnitureType } from '@/payload-types'

// Tunna linjeikoner för möbeltyperna, ritade i en 32×32-ruta som NavIcon
const paths: Record<FurnitureType['icon'], ReactNode> = {
  'conference-table': (
    <>
      <path d="M3 14h26" />
      <path d="M5 14v10M27 14v10" />
      <path d="M7 10h4M14 10h4M21 10h4" />
    </>
  ),
  'dining-table': (
    <>
      <path d="M9 14h14" />
      <path d="M11 14v10M21 14v10" />
      <path d="M4 9v15M4 18h3v6" />
      <path d="M28 9v15M28 18h-3v6" />
    </>
  ),
  desk: (
    <>
      <path d="M4 12h24" />
      <path d="M6 12v13" />
      <path d="M17 12v13h9V12" />
      <path d="M17 18h9M20.5 15h2M20.5 21.5h2" />
    </>
  ),
  'coffee-table': (
    <>
      <path d="M4 16h24M5 18.5h22" />
      <path d="M8 18.5v5M24 18.5v5" />
    </>
  ),
  bookshelf: (
    <>
      <path d="M8 4h16v24H8z" />
      <path d="M8 11h16M8 18h16M8 25h16" />
      <path d="M11 11V7M13.5 11V6.5M19 18v-4M21 18v-3.5" />
    </>
  ),
  other: <circle cx="16" cy="16" r="9" />,
}

type FurnitureIconProps = ComponentProps<'svg'> & { name: FurnitureType['icon'] }

export function FurnitureIcon({ name, className = '', ...props }: FurnitureIconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {paths[name]}
    </svg>
  )
}
