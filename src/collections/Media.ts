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
    // I produktion ligger filerna på Railway-volymen (MEDIA_DIR=/data/media)
    staticDir: process.env.MEDIA_DIR || 'media',
    mimeTypes: ['image/*'],
    focalPoint: true,
    adminThumbnail: 'thumbnail',
    imageSizes: [
      { name: 'thumbnail', width: 400 },
      // Delningsbild för Facebook, LinkedIn m.fl. – beskärs runt fokuspunkten
      { name: 'og', width: 1200, height: 630 },
    ],
  },
}
