import { revalidatePath } from 'next/cache'
import type { GlobalAfterChangeHook, GlobalConfig } from 'payload'
import { anyone, authenticated } from '../access'
import { defaultTagline } from '../lib/seo'

// Header och footer läser inställningarna på alla sidor
const revalidateLayout: GlobalAfterChangeHook = ({ doc, req: { payload, context } }) => {
  if (!context.disableRevalidate) {
    payload.logger.info('Inställningar ändrade – revaliderar alla sidor')
    revalidatePath('/', 'layout')
  }
  return doc
}

export const socialPlatforms = [
  { label: 'Instagram', value: 'instagram' },
  { label: 'Facebook', value: 'facebook' },
  { label: 'Pinterest', value: 'pinterest' },
  { label: 'LinkedIn', value: 'linkedin' },
  { label: 'YouTube', value: 'youtube' },
]

export const Settings: GlobalConfig = {
  slug: 'settings',
  label: 'Inställningar',
  admin: { group: 'Inställningar' },
  access: {
    read: anyone,
    update: authenticated,
  },
  hooks: {
    afterChange: [revalidateLayout],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Allmänt',
          fields: [
            {
              name: 'tagline',
              type: 'text',
              label: 'Slogan',
              defaultValue: `${defaultTagline}.`,
              admin: {
                description:
                  'Visas i sidfoten under stämpeln och i startsidans titel (webbläsarfliken och Googles sökresultat).',
              },
            },
          ],
        },
        {
          label: 'Kontakt',
          fields: [
            { name: 'email', type: 'email', label: 'E-post', required: true },
            { name: 'phone', type: 'text', label: 'Telefon' },
            {
              type: 'row',
              fields: [
                {
                  name: 'streetAddress',
                  type: 'text',
                  label: 'Gatuadress',
                  admin: {
                    description:
                      'Valfri. Visas inte på sidorna men skickas till Google som företagsinformation (syns i sidans källkod). Lämna tomt om adressen inte ska vara offentlig.',
                  },
                },
                { name: 'postalCode', type: 'text', label: 'Postnummer' },
                { name: 'location', type: 'text', label: 'Ort' },
              ],
            },
            { name: 'orgNumber', type: 'text', label: 'Organisationsnummer' },
          ],
        },
        {
          label: 'Sociala medier',
          fields: [
            {
              name: 'social',
              type: 'array',
              label: 'Konton',
              labels: { singular: 'Konto', plural: 'Konton' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'platform',
                      type: 'select',
                      label: 'Plattform',
                      required: true,
                      options: socialPlatforms,
                    },
                    { name: 'url', type: 'text', label: 'Adress', required: true },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Förfrågningar',
          fields: [
            {
              name: 'notificationEmail',
              type: 'email',
              label: 'Skicka förfrågningar till',
              required: true,
              // Intern adress – ska inte synas i det publika API:et
              access: { read: ({ req: { user } }) => Boolean(user) },
              admin: { description: 'Nya förfrågningar från Beställning mejlas hit' },
            },
          ],
        },
      ],
    },
  ],
}
