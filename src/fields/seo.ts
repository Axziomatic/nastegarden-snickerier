import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'
import type { Tab } from 'payload'

/**
 * Flik "SEO" med titel, beskrivning och delningsbild. Tomma fält ersätts av
 * sidans innehåll när sidan renderas (se src/lib/metadata.ts).
 */
export const seoTab: Tab = {
  name: 'meta',
  label: 'SEO',
  description:
    'Hur sidan visas i Google och när den delas. Lämna tomt så används sidans rubrik, ingress och bild.',
  fields: [
    OverviewField({
      titlePath: 'meta.title',
      descriptionPath: 'meta.description',
      imagePath: 'meta.image',
    }),
    MetaTitleField({ hasGenerateFn: true }),
    MetaDescriptionField({ hasGenerateFn: true }),
    MetaImageField({ relationTo: 'media' }),
    PreviewField({
      hasGenerateFn: true,
      titlePath: 'meta.title',
      descriptionPath: 'meta.description',
    }),
  ],
}
