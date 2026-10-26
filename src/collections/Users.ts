import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Användare', plural: 'Användare' },
  admin: {
    group: 'Inställningar',
    useAsTitle: 'email',
  },
  auth: true,
  fields: [{ name: 'name', type: 'text', label: 'Namn' }],
}
