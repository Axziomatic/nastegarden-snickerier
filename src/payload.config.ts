import { postgresAdapter } from '@payloadcms/db-postgres'
import { resendAdapter } from '@payloadcms/email-resend'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { sv } from '@payloadcms/translations/languages/sv'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { FurnitureTypes } from './collections/FurnitureTypes'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Projects } from './collections/Projects'
import { SubmissionFiles } from './collections/SubmissionFiles'
import { Submissions } from './collections/Submissions'
import { Users } from './collections/Users'
import { WoodTypes } from './collections/WoodTypes'
import { Settings } from './globals/Settings'
import { serverURL } from './lib/preview'
import { cleanTagline, seoDefaults } from './lib/seo'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: ' – Nästegården',
    },
    dateFormat: 'd MMM yyyy, HH:mm',
    livePreview: {
      breakpoints: [
        { label: 'Mobil', name: 'mobile', width: 390, height: 844 },
        { label: 'Surfplatta', name: 'tablet', width: 820, height: 1180 },
        { label: 'Dator', name: 'desktop', width: 1440, height: 900 },
      ],
    },
  },
  i18n: {
    supportedLanguages: { sv },
    fallbackLanguage: 'sv',
  },
  // Ordningen styr menyn i admin inom varje grupp
  collections: [
    Pages,
    Projects,
    WoodTypes,
    FurnitureTypes,
    Media,
    Submissions,
    SubmissionFiles,
    Users,
  ],
  globals: [Settings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
  }),
  // Utan RESEND_API_KEY skriver Payload ut mejlen i terminalen i stället för att skicka dem
  email: process.env.RESEND_API_KEY
    ? resendAdapter({
        apiKey: process.env.RESEND_API_KEY,
        defaultFromAddress: process.env.EMAIL_FROM || 'onboarding@resend.dev',
        defaultFromName: 'Nästegården Snickerier',
      })
    : undefined,
  sharp,
  plugins: [
    // Fälten läggs till manuellt som flik (src/fields/seo.ts); pluginet står för
    // "Generera"-knapparna och förhandsvisningen av Google-resultatet
    seoPlugin({
      generateTitle: async ({ doc, collectionSlug, req }) => {
        // Startsidans titel innehåller sloganen från Inställningar
        const { tagline } = await req.payload.findGlobal({ slug: 'settings', depth: 0, req })
        return seoDefaults(collectionSlug, doc, cleanTagline(tagline))?.title ?? ''
      },
      generateDescription: ({ doc, collectionSlug }) =>
        seoDefaults(collectionSlug, doc)?.description ?? '',
      generateURL: ({ doc, collectionSlug }) =>
        `${serverURL}${seoDefaults(collectionSlug, doc)?.path ?? '/'}`,
    }),
  ],
})
