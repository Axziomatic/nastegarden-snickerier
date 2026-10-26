import config from '@payload-config'
import type { MetadataRoute } from 'next'
import { getPayload } from 'payload'
import { paths, serverURL } from '@/lib/preview'

// Byggs om varje timme, så nya sidor, träslag och möbler kommer med utan ny deploy
export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const payload = await getPayload({ config })
  const published = { _status: { equals: 'published' as const } }
  const select = { slug: true, updatedAt: true } as const

  const [pages, woodTypes, projects] = await Promise.all([
    payload.find({ collection: 'pages', where: published, select, pagination: false }),
    payload.find({ collection: 'wood-types', where: published, select, pagination: false }),
    payload.find({ collection: 'projects', where: published, select, pagination: false }),
  ])

  const entry = (path: string, updatedAt: string) => ({
    url: `${serverURL}${path}`,
    lastModified: new Date(updatedAt),
  })

  return [
    ...pages.docs
      .filter((doc) => doc.slug)
      .map((doc) => entry(paths.page(doc.slug), doc.updatedAt)),
    ...woodTypes.docs
      .filter((doc) => doc.slug)
      .map((doc) => entry(paths.woodType(doc.slug), doc.updatedAt)),
    ...projects.docs
      .filter((doc) => doc.slug)
      .map((doc) => entry(paths.project(doc.slug), doc.updatedAt)),
  ]
}
