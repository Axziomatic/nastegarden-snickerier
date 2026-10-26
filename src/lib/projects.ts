import config from '@payload-config'
import { draftMode } from 'next/headers'
import { getPayload, type Where } from 'payload'
import { cache } from 'react'

async function findProjects(where?: Where, limit?: number) {
  const { isEnabled: draft } = await draftMode()
  const payload = await getPayload({ config })

  const { docs } = await payload.find({
    collection: 'projects',
    where,
    sort: '_order',
    ...(limit ? { limit } : { pagination: false }),
    depth: 1,
    draft,
    overrideAccess: draft,
  })

  return docs
}

/** Alla möbler i den ordning ägaren dragit dem i admin */
export const getProjects = cache(() => findProjects())

/** Möbler markerade "Visa på startsidan" */
export const getFeaturedProjects = cache(() => findProjects({ featured: { equals: true } }, 3))

export const getProjectBySlug = cache(async (slug: string) => {
  const [project] = await findProjects({ slug: { equals: slug } }, 1)
  return project ?? null
})

/** För generateStaticParams – körs utanför en request, så draftMode() går inte att använda */
export async function getProjectSlugs() {
  const payload = await getPayload({ config })
  // Bara publicerade – ett utkast kan sakna slug
  const { docs } = await payload.find({
    collection: 'projects',
    where: { _status: { equals: 'published' } },
    pagination: false,
    select: { slug: true },
  })
  return docs.map((doc) => doc.slug).filter(Boolean)
}
