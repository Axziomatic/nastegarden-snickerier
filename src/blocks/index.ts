import type { Block } from 'payload'

export const TextImage: Block = {
  slug: 'textImage',
  interfaceName: 'TextImageBlock',
  labels: { singular: 'Text + bild', plural: 'Text + bild' },
  fields: [
    { name: 'eyebrow', type: 'text', label: 'Etikett' },
    { name: 'heading', type: 'text', label: 'Rubrik' },
    { name: 'body', type: 'richText', label: 'Text', required: true },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'Bild',
      admin: { description: 'Valfri – utan bild visas texten i en smalare spalt' },
    },
    {
      name: 'imagePosition',
      type: 'radio',
      label: 'Bildens placering',
      defaultValue: 'right',
      options: [
        { label: 'Höger', value: 'right' },
        { label: 'Vänster', value: 'left' },
      ],
      admin: { layout: 'horizontal', condition: (_, siblingData) => Boolean(siblingData?.image) },
    },
  ],
}

export const Quote: Block = {
  slug: 'quote',
  interfaceName: 'QuoteBlock',
  labels: { singular: 'Citat', plural: 'Citat' },
  fields: [
    { name: 'quote', type: 'textarea', label: 'Citat', required: true },
    { name: 'author', type: 'text', label: 'Avsändare' },
  ],
}

export const Gallery: Block = {
  slug: 'gallery',
  interfaceName: 'GalleryBlock',
  labels: { singular: 'Bildgalleri', plural: 'Bildgallerier' },
  fields: [
    { name: 'heading', type: 'text', label: 'Rubrik' },
    {
      name: 'images',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      label: 'Bilder',
      required: true,
      minRows: 2,
      maxRows: 12,
    },
  ],
}

export const CallToAction: Block = {
  slug: 'callToAction',
  interfaceName: 'CallToActionBlock',
  labels: { singular: 'Uppmaning', plural: 'Uppmaningar' },
  fields: [
    { name: 'heading', type: 'text', label: 'Rubrik', required: true },
    { name: 'body', type: 'textarea', label: 'Text' },
    { name: 'buttonLabel', type: 'text', label: 'Knapptext', required: true },
    {
      name: 'href',
      type: 'text',
      label: 'Länk',
      required: true,
      defaultValue: '/bestallning',
      admin: {
        description: 'En sida på sajten (t.ex. /bestallning) eller en hel adress (https://…)',
      },
      validate: (value: string | null | undefined) =>
        !value || /^(\/|https?:\/\/)/.test(value) || 'Börja med / eller https://',
    },
  ],
}

export const pageBlocks = [TextImage, Quote, Gallery, CallToAction]
