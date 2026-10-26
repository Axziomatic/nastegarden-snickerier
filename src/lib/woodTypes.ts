import config from '@payload-config'
import { draftMode } from 'next/headers'
import { getPayload } from 'payload'
import { cache } from 'react'

/** Alla träslag i den ordning ägaren dragit dem i admin */
export const getWoodTypes = cache(async () => {
  const { isEnabled: draft } = await draftMode()
  const payload = await getPayload({ config })

  const { docs } = await payload.find({
    collection: 'wood-types',
    sort: '_order',
    pagination: false,
    depth: 1,
    draft,
    overrideAccess: draft,
  })

  return docs
})

/** För generateStaticParams – körs utanför en request, så draftMode() går inte att använda */
export async function getWoodTypeSlugs() {
  const payload = await getPayload({ config })
  // Bara publicerade – ett utkast kan sakna slug
  const { docs } = await payload.find({
    collection: 'wood-types',
    where: { _status: { equals: 'published' } },
    pagination: false,
    select: { slug: true },
  })
  return docs.map((doc) => doc.slug).filter(Boolean)
}

export const getWoodTypeBySlug = cache(async (slug: string) => {
  const { isEnabled: draft } = await draftMode()
  const payload = await getPayload({ config })

  const { docs } = await payload.find({
    collection: 'wood-types',
    where: { slug: { equals: slug } },
    limit: 1,
    pagination: false,
    depth: 1,
    draft,
    overrideAccess: draft,
  })

  return docs[0] ?? null
})
