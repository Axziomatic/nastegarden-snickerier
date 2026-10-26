import type { CollectionConfig } from 'payload'
import { authenticatedOrPublished } from '../access'
import { slug } from '../fields/slug'
import { paths, previewUrl } from '../lib/preview'

export const WoodTypes: CollectionConfig = {
  slug: 'wood-types',
  labels: { singular: 'Träslag', plural: 'Träslag' },
  orderable: true,
  admin: {
    group: 'Innehåll',
    useAsTitle: 'name',
    defaultColumns: ['name', 'summary', '_status'],
    livePreview: { url: ({ data }) => previewUrl(paths.woodType(data?.slug)) },
    preview: (doc) => previewUrl(paths.woodType(doc?.slug as string)),
  },
  access: {
    read: authenticatedOrPublished,
  },
  versions: {
    drafts: { autosave: { interval: 375 } },
    maxPerDoc: 25,
  },
  fields: [
    { name: 'name', type: 'text', label: 'Namn', required: true },
    { name: 'image', type: 'upload', relationTo: 'media', label: 'Bild' },
    {
      name: 'summary',
      type: 'textarea',
      label: 'Kort text',
      required: true,
      maxLength: 500,
      admin: { description: 'Visas på kortet på Virket-sidan' },
    },
    { name: 'description', type: 'richText', label: 'Beskrivning' },
    {
      name: 'properties',
      type: 'array',
      label: 'Egenskaper',
      labels: { singular: 'Egenskap', plural: 'Egenskaper' },
      admin: { description: 'T.ex. "Hårdhet – Hård" eller "Färg – Ljust gulbrun"' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'label', type: 'text', label: 'Egenskap', required: true },
            { name: 'value', type: 'text', label: 'Värde', required: true },
          ],
        },
      ],
    },
    slug('name'),
  ],
}
