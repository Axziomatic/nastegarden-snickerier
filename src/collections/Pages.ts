import type { CollectionConfig, Condition } from 'payload'
import { authenticatedOrPublished } from '../access'
import { pageBlocks } from '../blocks'
import { seoTab } from '../fields/seo'
import { slug } from '../fields/slug'
import { unpublishedNotice } from '../fields/unpublishedNotice'
import { revalidateOnPublish } from '../hooks/revalidate'
import { paths, previewUrl } from '../lib/preview'
import type { Page } from '../payload-types'

/** Fält som bara gäller startsidan */
const isHomePage: Condition = (data) => data?.slug === 'startsida'

/** Visas på startsidan om fälten lämnas tomma */
export const featuredDefaults = { eyebrow: 'Möbler', heading: 'Utvalda arbeten' }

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
            {
              name: 'logo',
              type: 'upload',
              relationTo: 'media',
              label: 'Logotyp',
              admin: {
                condition: isHomePage,
                description:
                  'Visas mitt på hero-bilden. Använd en PNG med genomskinlig bakgrund, gärna minst 600 px bred. Lämnas fältet tomt visas standardloggan.',
              },
            },
          ],
        },
        {
          name: 'featured',
          label: 'Utvalda arbeten',
          admin: { condition: isHomePage },
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'eyebrow',
                  type: 'text',
                  label: 'Etikett',
                  admin: { placeholder: featuredDefaults.eyebrow },
                },
                {
                  name: 'heading',
                  type: 'text',
                  label: 'Rubrik',
                  admin: { placeholder: featuredDefaults.heading },
                },
              ],
            },
            {
              name: 'projects',
              type: 'relationship',
              relationTo: 'projects',
              hasMany: true,
              maxRows: 3,
              label: 'Möbler',
              admin: {
                description:
                  'Välj upp till tre möbler att visa på startsidan. Dra för att ändra ordningen. Väljer du inga visas inte avsnittet alls. Opublicerade möbler syns bara i förhandsgranskningen.',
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
