/**
 * Sajtens adress utan avslutande snedstreck. En ogiltig adress (t.ex. "https://" när en
 * Railway-referens är tom) stoppar bygget med ett tydligt fel i stället för att krascha
 * längre fram utan förklaring.
 */
function resolveServerURL() {
  const raw = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
  const value = raw.replace(/\/+$/, '')
  let valid = false
  try {
    const url = new URL(value)
    valid = /^https?:$/.test(url.protocol) && Boolean(url.hostname)
  } catch {
    // ogiltig
  }
  if (!valid) {
    throw new Error(
      `NEXT_PUBLIC_SERVER_URL är inte en giltig adress: "${raw}". ` +
        'Ange hela adressen, t.ex. https://snickerier.nastegarden.se',
    )
  }
  return value
}

export const serverURL = resolveServerURL()

/** Bara sökvägar på den egna sajten – skyddar omdirigeringar mot att skicka vidare till andra sajter */
export function isInternalPath(path: string | null | undefined): path is string {
  return Boolean(path && path.startsWith('/') && !path.startsWith('//') && !path.includes('\\'))
}

/** URL som slår på draft mode och skickar vidare till sidan (se /next/preview) */
export function previewUrl(path: string) {
  return `${serverURL}/next/preview?path=${encodeURIComponent(path)}`
}

export const paths = {
  page: (slug?: string | null) => (!slug || slug === 'startsida' ? '/' : `/${slug}`),
  woodType: (slug?: string | null) => `/virket/${slug ?? ''}`,
  project: (slug?: string | null) => `/mobler/${slug ?? ''}`,
}
