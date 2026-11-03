'use client'

import { usePathname } from 'next/navigation'

/** Rutan i hörnet i draft mode. Knappen stänger av läget och stannar kvar på samma sida. */
export function DraftModeBanner() {
  const pathname = usePathname()

  return (
    <div className="fixed right-4 bottom-4 z-50 flex max-w-[calc(100vw-2rem)] flex-wrap items-center gap-x-3 gap-y-1 bg-night px-4 py-2 text-xs text-cream shadow-lg">
      <span>Förhandsgranskning – du ser utkast, inte nödvändigtvis det besökare ser</span>
      {/* Route handler som rensar draft-cookien – kräver full sidladdning, inte <Link> */}
      <a
        href={`/next/exit-preview?path=${encodeURIComponent(pathname)}`}
        className="text-brass underline underline-offset-4"
      >
        Visa publicerad version
      </a>
    </div>
  )
}
