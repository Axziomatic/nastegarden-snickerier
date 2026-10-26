import type { CollectionConfig } from 'payload'
import { authenticatedOrPublished } from '../access'
import { slug } from '../fields/slug'
import { paths, previewUrl } from '../lib/preview'

export const Projects: CollectionConfig = {
  slug: 'projects',
  labels: { singular: 'Möbel', plural: 'Möbler' },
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
  versions: {
    drafts: { autosave: { interval: 375 } },
    maxPerDoc: 25,
  },
  fields: [
    { name: 'title', type: 'text', label: 'Titel', required: true },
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
