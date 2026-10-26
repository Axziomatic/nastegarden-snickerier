import type { CollectionConfig } from 'payload'
import { authenticatedOrPublished } from '../access'
import { pageBlocks } from '../blocks'
import { seoTab } from '../fields/seo'
import { slug } from '../fields/slug'
import { unpublishedNotice } from '../fields/unpublishedNotice'
import { revalidateOnPublish } from '../hooks/revalidate'
import { paths, previewUrl } from '../lib/preview'
import type { Page } from '../payload-types'

export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: { singular: 'Sida', plural: 'Sidor' },
  admin: {
    group: 'Innehåll',
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', '_status', 'updatedAt'],
    livePreview: { url: ({ data }) => previewUrl(paths.page(data?.slug)) },
    preview: (doc) => previewUrl(paths.page(doc?.slug as string)),
  },
  access: {
    read: authenticatedOrPublished,
  },
  hooks: revalidateOnPublish<Page>((slug) => [paths.page(slug)]),
  versions: {
    drafts: { autosave: { interval: 375 } },
    maxPerDoc: 25,
  },
  fields: [
    unpublishedNotice,
    { name: 'title', type: 'text', label: 'Titel', required: true },
    {
      type: 'tabs',
      tabs: [
        {
          name: 'hero',
          label: 'Hero',
          fields: [
            { name: 'eyebrow', type: 'text', label: 'Etikett' },
            { name: 'heading', type: 'text', label: 'Rubrik', required: true },
            { name: 'lead', type: 'textarea', label: 'Ingress' },
            {
              name: 'image',
              type: 'upload',
              relationTo: 'media',
              label: 'Bild',
              admin: {
                description:
                  'Stor bild överst på sidan. På startsidan ligger den bakom logotypen – välj en bred bild, minst 2400 px.',
              },
            },
          ],
        },
        {
          label: 'Innehåll',
          fields: [{ name: 'layout', type: 'blocks', label: 'Block', blocks: pageBlocks }],
        },
        seoTab,
      ],
    },
    slug(),
  ],
}
