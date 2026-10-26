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

export async function getPageSlugs() {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'pages',
    where: { slug: { not_equals: 'startsida' } },
    pagination: false,
    select: { slug: true },
  })
  return docs.map((doc) => doc.slug)
}
