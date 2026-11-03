import config from '@payload-config'
import { draftMode } from 'next/headers'
import { getPayload } from 'payload'
import { cache } from 'react'

/** Hämtar en sida. I draft mode (live preview) visas senaste utkastet. */
export const getPageBySlug = cache(async (slug: string) => {
  const { isEnabled: draft } = await draftMode()
  const payload = await getPayload({ config })

  const { docs } = await payload.find({
    collection: 'pages',
    where: { slug: { equals: slug } },
    limit: 1,
    pagination: false,
    depth: 2,
    draft,
    overrideAccess: draft,
  })

  return docs[0] ?? null
})

/**
 * Sidor som inte renderas av [slug] utan av en egen route. Deras hero och
 * block används som intro på respektive sida (t.ex. Sidor → "virket" på /virket).
 */
export const reservedPageSlugs = ['startsida', 'virket', 'mobler', 'bestallning']

export async function getPageSlugs() {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'pages',
    // Bara publicerade – ett utkast kan sakna slug
    where: { slug: { not_in: reservedPageSlugs }, _status: { equals: 'published' } },
    pagination: false,
    select: { slug: true },
  })
  return docs.map((doc) => doc.slug).filter(Boolean)
}
