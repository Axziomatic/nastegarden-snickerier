import type { CollectionConfig } from 'payload'
import { anyone } from '../access'
import { slug } from '../fields/slug'
import { revalidateOnChange } from '../hooks/revalidate'

export const FurnitureTypes: CollectionConfig = {
  slug: 'furniture-types',
  labels: { singular: 'Möbeltyp', plural: 'Möbeltyper' },
  orderable: true,
  admin: {
    group: 'Innehåll',
    useAsTitle: 'name',
    defaultColumns: ['name', 'icon'],
    description: 'Används i portfolion och i beställningsformuläret. Dra för att ändra ordning.',
  },
  access: {
    read: anyone,
  },
  // Namnen syns i formuläret, i galleriets filter och på möblerna
  hooks: revalidateOnChange(['/bestallning', '/mobler', '/mobler/[slug]', '/']),
  fields: [
    { name: 'name', type: 'text', label: 'Namn', required: true },
    {
      name: 'icon',
      type: 'select',
      label: 'Ikon',
      required: true,
      defaultValue: 'other',
      options: [
        { label: 'Konferensbord', value: 'conference-table' },
        { label: 'Matsalsbord', value: 'dining-table' },
        { label: 'Skrivbord', value: 'desk' },
        { label: 'Soffbord', value: 'coffee-table' },
        { label: 'Bokhylla', value: 'bookshelf' },
        { label: 'Övrigt', value: 'other' },
      ],
    },
    slug('name'),
  ],
}
