export const serverURL = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'

/** URL som slår på draft mode och skickar vidare till sidan (se /next/preview) */
export function previewUrl(path: string) {
  return `${serverURL}/next/preview?path=${encodeURIComponent(path)}`
}

export const paths = {
  page: (slug?: string | null) => (!slug || slug === 'startsida' ? '/' : `/${slug}`),
  woodType: (slug?: string | null) => `/virket/${slug ?? ''}`,
  project: (slug?: string | null) => `/mobler/${slug ?? ''}`,
}
