import type { CollectionConfig } from 'payload'
import { authenticated, nobody } from '../access'

// Kunders bifogade filer. Privat – till skillnad från Media som är publik.
export const SubmissionFiles: CollectionConfig = {
  slug: 'submission-files',
  labels: { singular: 'Bilaga', plural: 'Bilagor' },
  admin: { group: 'Förfrågningar' },
  access: {
    create: nobody,
    read: authenticated,
    update: nobody,
    delete: authenticated,
  },
  fields: [],
  upload: {
    staticDir: 'submission-files',
    mimeTypes: ['image/*', 'application/pdf'],
  },
}
