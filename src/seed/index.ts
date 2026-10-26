// Fyller dev-databasen med startinnehåll från mockupen. Kör: pnpm seed
// Idempotent – befintliga poster (matchade på slug) uppdateras i stället för att dupliceras.
import { getPayload } from 'payload'
import config from '../payload.config'

const payload = await getPayload({ config })
const context = { disableRevalidate: true }

// Lexical-rich text med ett stycke per sträng
function richText(...paragraphs: string[]) {
  return {
    root: {
      type: 'root',
      format: '' as const,
      indent: 0,
      version: 1,
      direction: 'ltr' as const,
      children: paragraphs.map((text) => ({
        type: 'paragraph',
        format: '' as const,
        indent: 0,
        version: 1,
        direction: 'ltr' as const,
        textFormat: 0,
        children: [
          { type: 'text', text, format: 0, detail: 0, mode: 'normal', style: '', version: 1 },
        ],
      })),
    },
  }
}

async function findIdBySlug(collection: 'furniture-types' | 'wood-types' | 'pages', slug: string) {
  const { docs } = await payload.find({
    collection,
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 0,
    draft: true,
  })
  return docs[0]?.id
}

// Möbeltyper
const furnitureTypes = [
  { name: 'Konferensbord', slug: 'konferensbord', icon: 'conference-table' },
  { name: 'Matsalsbord', slug: 'matsalsbord', icon: 'dining-table' },
  { name: 'Skrivbord', slug: 'skrivbord', icon: 'desk' },
  { name: 'Soffbord', slug: 'soffbord', icon: 'coffee-table' },
  { name: 'Bokhylla', slug: 'bokhylla', icon: 'bookshelf' },
  { name: 'Övrigt', slug: 'ovrigt', icon: 'other' },
] as const

for (const data of furnitureTypes) {
  const id = await findIdBySlug('furniture-types', data.slug)
  if (id) await payload.update({ collection: 'furniture-types', id, data, context })
  else await payload.create({ collection: 'furniture-types', data, context })
}

// Träslag
const woodTypes = [
  {
    name: 'Alm',
    slug: 'alm',
    summary:
      'Almen är ett vackert och levande träslag med karaktäristisk ådring och mjuk lyster. Tyvärr är den hårt drabbad av almsjukan och blir allt mer sällsynt. Vi tar tillvara på almar som fällts på grund av sjukdom eller storm, så att de får ett nytt liv i form av unika möbler.',
    properties: [
      { label: 'Hårdhet', value: 'Medelhård' },
      { label: 'Färg', value: 'Gulbrun till rödbrun' },
    ],
  },
  {
    name: 'Ask',
    slug: 'ask',
    summary:
      'Asken är ett tåligt och elastiskt träslag med tydliga årsringar och en ljus, levande struktur. Även asken hotas av sjukdom och blir därför allt mer sällsynt. Vi använder ask från träd som fällts av andra skäl – så att det värdefulla virket inte går till spån och flis.',
    properties: [
      { label: 'Hårdhet', value: 'Hård' },
      { label: 'Färg', value: 'Ljus, nästan vit' },
    ],
  },
  {
    name: 'Ek',
    slug: 'ek',
    summary:
      'Eken är ett klassiskt och mycket hållbart träslag med en vacker, tydlig struktur och naturlig styrka. Det är ett tidlöst material som åldras vackert och blir bara vackrare med tiden. Precis som alm och ask tar vi tillvara på ek som fällts av andra orsaker än virkesproduktion.',
    properties: [
      { label: 'Hårdhet', value: 'Hård' },
      { label: 'Färg', value: 'Ljust gulbrun' },
    ],
  },
]

for (const wood of woodTypes) {
  const data = { ...wood, description: richText(wood.summary), _status: 'published' as const }
  const id = await findIdBySlug('wood-types', wood.slug)
  if (id) await payload.update({ collection: 'wood-types', id, data, context })
  else await payload.create({ collection: 'wood-types', data, context })
}

// Sidor
const pages = [
  {
    title: 'Startsida',
    slug: 'startsida',
    hero: {
      eyebrow: 'Nästegården Snickerier',
      heading: 'Handbyggda bord i massivt trä.',
      lead: 'Vi bygger möbler av svenskt virke från träd som fällts av andra skäl än virkesproduktion – alm, ask och ek som annars hade blivit flis.',
    },
    layout: [
      {
        blockType: 'callToAction' as const,
        heading: 'Drömmer du om ett eget bord?',
        body: 'Berätta vad du är ute efter så återkommer vi med förslag, pris och leveranstid.',
        buttonLabel: 'Gör en förfrågan',
        href: '/bestallning',
      },
    ],
  },
  {
    title: 'Hantverket',
    slug: 'hantverket',
    hero: {
      eyebrow: 'Verkstaden',
      heading: 'Hantverket',
      lead: 'Varje bord byggs för hand i vår verkstad, från stock till färdig möbel.',
    },
    layout: [
      {
        blockType: 'quote' as const,
        quote: 'Ett bra bord ska hålla i generationer – och bli vackrare för varje år.',
        author: 'Nästegården Snickerier',
      },
    ],
  },
  {
    title: 'Byggnadsvård',
    slug: 'byggnadsvard',
    hero: {
      eyebrow: 'Varsamt och med respekt',
      heading: 'Ta hand om det som redan finns.',
      lead: 'Gamla hus och byggnadsdetaljer bär på kunskap, material och berättelser som är värda att bevara. Vi arbetar med att vårda, laga och förlänga livet på det som redan finns.',
    },
    layout: [
      {
        blockType: 'callToAction' as const,
        heading: 'Har du ett projekt?',
        body: 'Berätta om ditt hus eller din detalj, så hör vi av oss.',
        buttonLabel: 'Kontakta oss',
        href: '/bestallning',
      },
    ],
  },
]

for (const page of pages) {
  const data = { ...page, _status: 'published' as const }
  const id = await findIdBySlug('pages', page.slug)
  if (id) await payload.update({ collection: 'pages', id, data, context })
  else await payload.create({ collection: 'pages', data, context })
}

// Inställningar – platshållare tills ägaren fyller i riktiga uppgifter
await payload.updateGlobal({
  slug: 'settings',
  data: {
    email: 'info@nastegarden.se',
    phone: '070-123 45 67',
    location: 'Nästegården',
    orgNumber: '',
    social: [],
    notificationEmail: 'info@nastegarden.se',
  },
  context,
})

payload.logger.info(
  `Seed klar: ${furnitureTypes.length} möbeltyper, ${woodTypes.length} träslag, ${pages.length} sidor, inställningar`,
)
process.exit(0)
