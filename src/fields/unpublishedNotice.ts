import type { UIField } from 'payload'

/** Läggs först i collections med utkast – se components/admin/UnpublishedNotice */
export const unpublishedNotice: UIField = {
  name: 'unpublishedNotice',
  type: 'ui',
  admin: {
    components: {
      Field: '/components/admin/UnpublishedNotice#UnpublishedNotice',
    },
  },
}
