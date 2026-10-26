import type { CollectionConfig } from 'payload'
import { authenticatedOrPublished } from '../access'
import { seoTab } from '../fields/seo'
import { slug } from '../fields/slug'
import { unpublishedNotice } from '../fields/unpublishedNotice'
import { revalidateOnPublish } from '../hooks/revalidate'
import { paths, previewUrl } from '../lib/preview'
import type { Project } from '../payload-types'

export const Projects: CollectionConfig = {
  slug: 'projects',
  labels: { singular: 'Möbel', plural: 'Möbler' },
  orderable: true,
  admin: {
    group: 'Innehåll',
    useAsTitle: 'title',
    defaultColumns: ['title', 'furnitureType', 'featured', '_status', 'updatedAt'],
    livePreview: { url: ({ data }) => previewUrl(paths.project(data?.slug)) },
    preview: (doc) => previewUrl(paths.project(doc?.slug as string)),
  },
  access: {
    read: authenticatedOrPublished,
  },
  // Möblerna syns i galleriet, på varandras sidor och (utvalda) på startsidan
  hooks: revalidateOnPublish<Project>(() => ['/mobler', '/mobler/[slug]', '/']),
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
          // Namnlös flik – fälten ligger kvar på toppnivå i datan
          label: 'Innehåll',
          fields: [
            {
              name: 'images',
              type: 'upload',
              relationTo: 'media',
              hasMany: true,
              label: 'Bilder',
              required: true,
              minRows: 1,
              admin: { description: 'Första bilden används som omslag' },
            },
            { name: 'description', type: 'richText', label: 'Beskrivning' },
            {
              name: 'treeStory',
              type: 'group',
              label: 'Trädets historia',
              admin: {
                description:
                  'Var trädet stod, hur gammalt det var och varför det blev virke. Allt är valfritt.',
              },
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'location',
                      type: 'text',
                      label: 'Plats',
                      admin: { placeholder: 't.ex. Gårdsplanen på Nästegården' },
                    },
                    {
                      name: 'age',
                      type: 'text',
                      label: 'Ålder',
                      admin: { placeholder: 't.ex. ca 150 år' },
                    },
                    {
                      name: 'reason',
                      type: 'text',
                      label: 'Varför det fälldes',
                      admin: { placeholder: 't.ex. Almsjukan' },
                    },
                  ],
                },
                { name: 'story', type: 'textarea', label: 'Berättelse' },
              ],
            },
          ],
        },
        seoTab,
      ],
    },
    {
      name: 'furnitureType',
      type: 'relationship',
      relationTo: 'furniture-types',
      label: 'Möbeltyp',
      required: true,
      admin: { position: 'sidebar' },
    },
    {
      name: 'woodTypes',
      type: 'relationship',
      relationTo: 'wood-types',
      hasMany: true,
      label: 'Träslag',
      admin: { position: 'sidebar' },
    },
    {
      name: 'dimensions',
      type: 'text',
      label: 'Mått',
      admin: { position: 'sidebar', placeholder: 't.ex. 240 × 100 cm' },
    },
    { name: 'year', type: 'number', label: 'År', admin: { position: 'sidebar' } },
    {
      name: 'featured',
      type: 'checkbox',
      label: 'Visa på startsidan',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
    slug(),
  ],
}
