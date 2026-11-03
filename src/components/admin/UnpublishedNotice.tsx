'use client'

import { useDocumentInfo } from '@payloadcms/ui'

const boxStyle = {
  marginBottom: 'calc(var(--base) * 1.5)',
  padding: 'calc(var(--base) * 0.75) var(--base)',
  borderLeft: '4px solid var(--theme-warning-500)',
  background: 'var(--theme-warning-100)',
  color: 'var(--theme-warning-800)',
  borderRadius: 'var(--style-radius-s)',
}

/**
 * Varnar när besökare inte ser det som står i formuläret. Med autosparning sparas
 * allt som utkast, och det är lätt att glömma att klicka "Publicera ändringar".
 */
export function UnpublishedNotice() {
  const { id, hasPublishedDoc, unpublishedVersionCount } = useDocumentInfo()

  if (!id) return null

  if (!hasPublishedDoc) {
    return (
      <div role="status" style={boxStyle}>
        <strong>Inte publicerad.</strong> Besökare ser inte det här än. Klicka på{' '}
        <strong>Publicera</strong> uppe till höger när du är klar.
      </div>
    )
  }

  if (unpublishedVersionCount > 0) {
    return (
      <div role="status" style={boxStyle}>
        <strong>Du har ändringar som inte är publicerade.</strong> Besökare ser fortfarande den
        tidigare versionen. Klicka på <strong>Publicera ändringar</strong> uppe till höger för att
        visa dem.
      </div>
    )
  }

  return null
}
