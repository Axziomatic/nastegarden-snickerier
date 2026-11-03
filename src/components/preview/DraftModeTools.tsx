import { draftMode } from 'next/headers'
import { DraftModeBanner } from './DraftModeBanner'
import { LivePreviewListener } from './LivePreviewListener'

/** Visas bara i draft mode: lyssnar på ändringar från admin och visar rutan i hörnet */
export async function DraftModeTools() {
  const { isEnabled } = await draftMode()
  if (!isEnabled) return null

  return (
    <>
      <LivePreviewListener />
      <DraftModeBanner />
    </>
  )
}
