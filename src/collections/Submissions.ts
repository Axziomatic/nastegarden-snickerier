import type { CollectionConfig } from 'payload'
import { authenticated, nobody } from '../access'

// Skapas bara av beställningsformuläret via Local API (overrideAccess).
// Kundens uppgifter är låsta i admin – ägaren ändrar status och anteckningar.
export const Submissions: CollectionConfig = {
  slug: 'submissions',
  labels: { singular: 'Förfrågan', plural: 'Förfrågningar' },
  admin: {
    group: 'Förfrågningar',
    useAsTitle: 'name',
    defaultColumns: ['name', 'furnitureType', 'location', 'status', 'createdAt'],
  },
  access: {
    create: nobody,
    read: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  fields: [
    {
      name: 'status',
      type: 'select',
      label: 'Status',
      required: true,
      defaultValue: 'new',
      options: [
        { label: 'Ny', value: 'new' },
        { label: 'Besvarad', value: 'answered' },
        { label: 'Arkiverad', value: 'archived' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'notes',
      type: 'textarea',
      label: 'Interna anteckningar',
      admin: { position: 'sidebar' },
    },
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', label: 'Namn', required: true, admin: { readOnly: true } },
        {
          name: 'email',
          type: 'email',
          label: 'E-post',
          required: true,
          admin: { readOnly: true },
        },
        { name: 'phone', type: 'text', label: 'Telefon', admin: { readOnly: true } },
        { name: 'location', type: 'text', label: 'Ort', admin: { readOnly: true } },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'furnitureType',
          type: 'relationship',
          relationTo: 'furniture-types',
          label: 'Möbeltyp',
          admin: { readOnly: true },
        },
        {
          name: 'woodPreference',
          type: 'relationship',
          relationTo: 'wood-types',
          label: 'Önskat träslag',
          admin: { readOnly: true, description: 'Tomt = vet inte än' },
        },
        { name: 'dimensions', type: 'text', label: 'Mått', admin: { readOnly: true } },
      ],
    },
    {
      name: 'ownTree',
      type: 'group',
      label: 'Eget träd',
      admin: { readOnly: true },
      fields: [
        { name: 'hasTree', type: 'checkbox', label: 'Kunden har ett eget träd' },
        {
          type: 'row',
          fields: [
            { name: 'location', type: 'text', label: 'Var står trädet?' },
            { name: 'species', type: 'text', label: 'Trädslag' },
          ],
        },
      ],
    },
    {
      name: 'message',
      type: 'textarea',
      label: 'Önskemål',
      required: true,
      admin: { readOnly: true },
    },
    {
      name: 'attachment',
      type: 'upload',
      relationTo: 'submission-files',
      label: 'Bilaga',
      admin: { readOnly: true },
    },
  ],
}
