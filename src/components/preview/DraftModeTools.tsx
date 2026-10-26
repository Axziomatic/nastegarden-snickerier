import { draftMode } from 'next/headers'
import { LivePreviewListener } from './LivePreviewListener'

/** Visas bara i draft mode: lyssnar på ändringar från admin och visar en avslutningslänk */
export async function DraftModeTools() {
  const { isEnabled } = await draftMode()
  if (!isEnabled) return null

  return (
    <>
      <LivePreviewListener />
      <div className="fixed right-4 bottom-4 z-50 flex items-center gap-3 bg-night px-4 py-2 text-xs text-cream shadow-lg">
        <span>Förhandsgranskning – du ser utkast</span>
        {/* Route handler som rensar draft-cookien – kräver full sidladdning, inte <Link> */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/next/exit-preview" className="text-brass underline underline-offset-4">
          Avsluta
        </a>
      </div>
    </>
  )
}
