// Fyller dev-databasen med startinnehåll från mockupen. Kör: pnpm seed
// Skapar bara det som saknas (matchat på slug) – befintligt innehåll rörs aldrig,
// så seed kan köras igen utan att skriva över ändringar gjorda i admin.
import { getPayload } from 'payload'
import sharp from 'sharp'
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

async function findIdBySlug(
  collection: 'furniture-types' | 'wood-types' | 'pages' | 'projects',
  slug: string,
) {
  const { docs } = await payload.find({
    collection,
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 0,
    draft: true,
  })
  return docs[0]?.id
}

/**
 * Platshållarbild i Bilder: sandfärgad yta med texten om vad bilden ska föreställa.
 * Ägaren ersätter den genom att välja en riktig bild i samma fält.
 */
async function placeholder(label: string, filename: string, width = 2400, height = 1600) {
  const { docs } = await payload.find({
    collection: 'media',
    where: { filename: { equals: filename } },
    limit: 1,
    depth: 0,
  })
  if (docs[0]) return docs[0].id

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <rect width="100%" height="100%" fill="#E5E0D7"/>
    <rect x="40" y="40" width="${width - 80}" height="${height - 80}" fill="none" stroke="#AC8B61" stroke-width="4"/>
    <text x="50%" y="48%" text-anchor="middle" font-family="Georgia, serif" font-size="${Math.round(width / 26)}" fill="#5C554B">${label}</text>
    <text x="50%" y="57%" text-anchor="middle" font-family="Arial, sans-serif" font-size="${Math.round(width / 70)}" letter-spacing="8" fill="#7A5C36">PLATSHÅLLARE</text>
  </svg>`
  const data = await sharp(Buffer.from(svg)).jpeg({ quality: 80 }).toBuffer()

  const doc = await payload.create({
    collection: 'media',
    data: { alt: `Platshållare: ${label}` },
    file: { data, mimetype: 'image/jpeg', name: filename, size: data.length },
    context,
  })
  created++
  return doc.id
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
const ownTreeCta = {
  blockType: 'callToAction' as const,
  heading: 'Har du ett träd med en historia?',
  body: 'Berätta om ditt träd, så hjälper jag dig att ta till vara på det – från stock till färdigt bord, med mitt mobila sågverk om det behövs.',
  buttonLabel: 'Berätta om ditt träd',
  href: '/bestallning',
}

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
      ownTreeCta,
    ],
  },
  {
    // Ägarens text, platshållarbilder där han angett vilken bild som ska in
    title: 'Möbler',
    slug: 'mobler',
    hero: {
      eyebrow: 'Möbler',
      heading: 'Bord med en historia i varje ådring.',
      lead: 'Ett vackert bord börjar långt innan det står färdigt i ett rum. Det börjar med träet – dess ursprung, karaktär och naturliga uttryck.',
      image: await placeholder('Bild på ett bord', 'platshallare-bord.jpg'),
    },
    layout: [
      {
        blockType: 'textImage' as const,
        body: richText(
          'På Nästegården Snickerier tillverkar jag bord med stor omsorg om materialet och hantverket. Jag arbetar framför allt med alm, ek och ask, träslag som alla har sitt eget uttryck och sin egen karaktär. Virket väljs med omsorg, och ådring, färgskiftningar och naturliga former får vara med och styra hur det färdiga bordet utformas.',
        ),
        image: await placeholder('Närbild på ett träämne', 'platshallare-tramne.jpg', 1600, 1200),
        imagePosition: 'right' as const,
      },
      {
        blockType: 'textImage' as const,
        body: richText(
          'Jag tycker om att låta träet tala för sig självt. Sprickor, livfull ådring och organiska former behöver inte döljas – de kan i stället bli en viktig del av möbelns personlighet. Varje skiva har sina egna förutsättningar, och det är i mötet mellan materialet och hantverket som det unika uppstår.',
          'Borden tillverkas efter önskemål och kan anpassas efter rummets mått, användning och stil. Det kan vara ett stort matbord där familj och vänner samlas, ett rejält konferensbord, ett skrivbord eller ett mindre soffbord. Även underredet utformas med omsorg för att skapa en helhet där proportioner, material och form samspelar.',
        ),
      },
      {
        blockType: 'gallery' as const,
        images: [
          await placeholder(
            'Processbild från snickeriet 1',
            'platshallare-process-1.jpg',
            1200,
            1200,
          ),
          await placeholder(
            'Processbild från snickeriet 2',
            'platshallare-process-2.jpg',
            1200,
            1200,
          ),
          await placeholder(
            'Processbild från snickeriet 3',
            'platshallare-process-3.jpg',
            1200,
            1200,
          ),
        ],
      },
      {
        blockType: 'textImage' as const,
        body: richText(
          'Från val av virke och bearbetning av skivan till slipning, tillverkning av ben och den avslutande ytbehandlingen får varje moment ta den tid som behövs. Jag vill skapa möbler som inte bara fyller en funktion, utan som också tillför något till rummet och får åldras med värdighet.',
        ),
      },
      {
        blockType: 'quote' as const,
        quote:
          'Varje bord har sitt eget uttryck. Min uppgift är att ta till vara på det och förvandla det till en möbel att leva med under lång tid.',
      },
      {
        blockType: 'textImage' as const,
        heading: 'Varje skiva har sin egen historia.',
        body: richText(
          'Varje slab bär på en berättelse. Kanske har trädet stått på en gård i generationer, fallit i en storm eller drabbats av almsjukan. Oavsett hur dess liv som träd tog slut finns det en historia att ta till vara på.',
          'Jag vill gärna kunna berätta var trädet stod, hur gammalt det var och varför det till slut blev virke i mitt snickeri. På så sätt får materialet en bakgrund som följer med in i den färdiga möbeln. Träet blir inte bara en vacker yta, utan en del av en större berättelse.',
        ),
        image: await placeholder('Ekar i vacker miljö', 'platshallare-ekar.jpg', 1600, 1200),
        imagePosition: 'left' as const,
      },
      {
        blockType: 'textImage' as const,
        heading: 'Kanske står historien redan på din egen tomt.',
        body: richText(
          'Har du ett träd som behöver fällas, eller ett träd som du gärna vill ta till vara på i stället för att låta det bli ved eller flis? Jag kan hjälpa dig att såga upp det till virke, även på plats hos dig med mitt mobila sågverk. Kanske blir det början på ett matbord, ett skrivbord eller en annan möbel som får leva vidare långt efter att trädet har fallit.',
          'Tänk dig att sitta vid ett bord tillverkat av eken som en gång stod på gårdsplanen, eller av asken som växte där barnen lekte. Då handlar det inte längre bara om att välja en träsort. Du får bevara en del av din egen plats och historia i en möbel som kan leva vidare i generationer.',
        ),
        image: await placeholder(
          'Träd på en gård – hemmamiljö',
          'platshallare-trad-pa-gard.jpg',
          1600,
          1200,
        ),
        imagePosition: 'right' as const,
      },
      {
        blockType: 'textImage' as const,
        body: richText(
          'Som kund får du följa resan från stock till färdigt bord. Vi väljer ut virket tillsammans och går igenom hur skivan kan formas och hur bordet ska utformas. Under arbetets gång finns det möjlighet att vara delaktig och påverka olika beslut – från form och uttryck till ben och ytbehandling.',
          'Det innebär att du inte bara väljer ett färdigt bord. Du är med och formar din egen möbel, med utgångspunkt i ett stycke trä som aldrig kommer att vara exakt likadant som något annat.',
        ),
      },
      {
        blockType: 'quote' as const,
        quote: 'Från ett träd med en historia till ett bord med en framtid.',
      },
      ownTreeCta,
    ],
  },
  {
    title: 'Beställning',
    slug: 'bestallning',
    hero: {
      eyebrow: 'Din förfrågan',
      heading: 'Beställning',
      lead: 'Berätta vad du är ute efter så återkommer vi med förslag, pris och leveranstid. Var så detaljerad du kan – det hjälper oss att förstå dina behov.',
    },
    layout: [],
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

// Exempelmöbler – så att galleriet har något att visa tills riktiga arbeten läggs upp
const exampleProjects = [
  {
    title: 'Matsalsbord i alm',
    slug: 'matsalsbord-i-alm',
    furnitureType: 'matsalsbord',
    woodTypes: ['alm'],
    dimensions: '240 × 100 cm',
    year: 2025,
    treeStory: {
      location: 'En gård i trakten',
      age: 'ca 120 år',
      reason: 'Almsjukan',
      story: 'Exempeltext – ersätt med trädets riktiga historia.',
    },
    images: ['Matsalsbord i alm', 'Detalj: skivans kant'],
  },
  {
    title: 'Konferensbord i ek',
    slug: 'konferensbord-i-ek',
    furnitureType: 'konferensbord',
    woodTypes: ['ek'],
    dimensions: '360 × 120 cm',
    year: 2025,
    treeStory: { age: 'ca 200 år', reason: 'Fälld i storm' },
    images: ['Konferensbord i ek'],
  },
  {
    title: 'Soffbord i ask',
    slug: 'soffbord-i-ask',
    furnitureType: 'soffbord',
    woodTypes: ['ask'],
    dimensions: '120 × 60 cm',
    year: 2024,
    images: ['Soffbord i ask'],
  },
]

for (const example of exampleProjects) {
  if (await findIdBySlug('projects', example.slug)) continue

  const furnitureType = await findIdBySlug('furniture-types', example.furnitureType)
  if (!furnitureType) continue
  const woodTypes = (
    await Promise.all(example.woodTypes.map((wood) => findIdBySlug('wood-types', wood)))
  ).filter((id) => id !== undefined)
  const images = []
  for (const [i, label] of example.images.entries()) {
    images.push(await placeholder(label, `platshallare-${example.slug}-${i + 1}.jpg`))
  }

  await payload.create({
    collection: 'projects',
    data: {
      title: example.title,
      slug: example.slug,
      furnitureType,
      woodTypes,
      dimensions: example.dimensions,
      year: example.year,
      treeStory: example.treeStory,
      images,
      description: richText('Exempelmöbel – byt ut mot ett riktigt arbete.'),
      _status: 'published',
    },
    context,
  })
  created++
}

// Utvalda arbeten på startsidan – bara om inget är valt än
{
  const { docs } = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'startsida' } },
    limit: 1,
    depth: 0,
  })
  const home = docs[0]
  if (home && !home.featured?.projects?.length) {
    const projectIds = (
      await Promise.all(exampleProjects.map((example) => findIdBySlug('projects', example.slug)))
    ).filter((id) => id !== undefined)
    if (projectIds.length > 0) {
      await payload.update({
        collection: 'pages',
        id: home.id,
        data: { featured: { projects: projectIds.slice(0, 3) } },
        context,
      })
      created++
    }
  }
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
