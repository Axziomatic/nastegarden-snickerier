// Fyller dev-databasen med startinnehåll från mockupen. Kör: pnpm seed
// Skapar bara det som saknas (matchat på slug) – befintligt innehåll rörs aldrig,
// så seed kan köras igen utan att skriva över ändringar gjorda i admin.
import { getPayload } from 'payload'
import config from '../payload.config'

const payload = await getPayload({ config })
const context = { disableRevalidate: true }
let created = 0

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
  if (await findIdBySlug('furniture-types', data.slug)) continue
  await payload.create({ collection: 'furniture-types', data, context })
  created++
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

// Längre text för träslagets egen sida – platshållare som ägaren skriver om
const woodDescriptions: Record<string, string[]> = {
  alm: [
    'Almens ådring är livlig och varierad, ofta med partier av flammig eller krusig struktur som gör varje skiva unik. Färgen mörknar vackert med åren.',
    'Alm passar särskilt bra till matsalsbord och soffbord där ådringen får ta plats.',
  ],
  ask: [
    'Asken är seg och stark, vilket gör den lämplig för möbler som används mycket. Den ljusa färgen ger ett luftigt och nordiskt uttryck.',
    'Ask fungerar fint till skrivbord, bänkar och bord i ljusa rum.',
  ],
  ek: [
    'Eken har en tät och tydlig struktur med karaktäristiska märgstrålar. Den är tålig mot slitage och fukt och håller i generationer.',
    'Ek är vårt vanligaste val till stora matsals- och konferensbord.',
  ],
}

for (const wood of woodTypes) {
  if (await findIdBySlug('wood-types', wood.slug)) continue
  const data = {
    ...wood,
    description: richText(...woodDescriptions[wood.slug]),
    _status: 'published' as const,
  }
  await payload.create({ collection: 'wood-types', data, context })
  created++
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
    title: 'Virket',
    slug: 'virket',
    hero: {
      eyebrow: 'Alm, ask och ek',
      heading: 'Virket',
      lead: 'Vi arbetar med tre svenska träslag – alm, ask och ek. Varje trädslag har sin egen karaktär, sina unika egenskaper och sin historia. Här kan du läsa mer om dem och vad som gör dem så speciella.',
    },
    layout: [],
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
  if (await findIdBySlug('pages', page.slug)) continue
  await payload.create({
    collection: 'pages',
    data: { ...page, _status: 'published' as const },
    context,
  })
  created++
}

// Inställningar – platshållare tills ägaren fyller i riktiga uppgifter
const settings = await payload.findGlobal({ slug: 'settings', depth: 0 })
if (!settings.email) {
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
  created++
}

payload.logger.info(`Seed klar: ${created} nya poster skapade, befintliga lämnades orörda`)
process.exit(0)
