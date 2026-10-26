import type { CollectionConfig } from 'payload'
import { anyone } from '../access'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Bild', plural: 'Bilder' },
  admin: { group: 'Innehåll' },
  access: {
    read: anyone,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      label: 'Alternativtext',
      required: true,
      admin: {
        description: 'Beskriv bilden kort – läses upp för synskadade och hjälper sökmotorer',
      },
    },
    { name: 'caption', type: 'text', label: 'Bildtext' },
  ],
  upload: {
    mimeTypes: ['image/*'],
    focalPoint: true,
    adminThumbnail: 'thumbnail',
    imageSizes: [{ name: 'thumbnail', width: 400 }],
  },
}
