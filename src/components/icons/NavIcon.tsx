import type { ComponentProps } from 'react'

// Tunna linjeikoner för startsidans meny, ritade i en 32×32-ruta
const paths = {
  // Bord
  table: (
    <>
      <path d="M4 11h24" />
      <path d="M6 11v14M26 11v14" />
      <path d="M6 16h20" />
    </>
  ),
  // Årsringar
  rings: (
    <>
      <circle cx="16" cy="16" r="12" />
      <circle cx="16.5" cy="15.5" r="8.5" />
      <circle cx="17" cy="15" r="5" />
      <circle cx="17.5" cy="14.5" r="1.8" />
    </>
  ),
  // Hyvel
  plane: (
    <>
      <path d="M4 23h24l-2-6H8z" />
      <path d="M12 17l3-8h4l-1 8" />
      <path d="M18 12h5a2 2 0 0 1 0 4h-4" />
    </>
  ),
  // Hus
  house: (
    <>
      <path d="M5 15L16 6l11 9" />
      <path d="M8 13v13h16V13" />
      <path d="M14 26v-7h4v7" />
    </>
  ),
  // Brev med penna
  letter: (
    <>
      <path d="M8 4h11l5 5v19H8z" />
      <path d="M19 4v5h5" />
      <path d="M12 15h8M12 19h8M12 23h5" />
    </>
  ),
}

export type NavIconName = keyof typeof paths

type NavIconProps = ComponentProps<'svg'> & { name: NavIconName }

export function NavIcon({ name, className = '', ...props }: NavIconProps) {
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
