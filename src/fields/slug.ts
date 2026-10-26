import { slugField } from 'payload'
import { slugify } from '../lib/slugify'

/** URL-namn som genereras från `useAsSlug`-fältet, med svensk translitterering */
export const slug = (useAsSlug = 'title') =>
  slugField({
    useAsSlug,
    slugify: ({ valueToSlugify }) =>
      typeof valueToSlugify === 'string' ? slugify(valueToSlugify) : undefined,
    overrides: (field) => ({
      ...field,
      fields: field.fields.map((subField) =>
        subField.type === 'text' && subField.name === 'slug'
          ? {
              ...subField,
              label: 'URL-namn',
              admin: {
                ...subField.admin,
                description: 'Används i adressen, t.ex. /virket/ek',
              },
            }
          : subField,
      ),
    }),
  })
