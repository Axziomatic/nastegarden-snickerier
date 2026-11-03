// Tar emot en förfrågan från beställningsformuläret: spamskydd, validering,
// sparar i Förfrågningar och mejlar ägaren och kunden.
// Relativ import av configen så att logiken kan testas med `payload run`.
import { getPayload } from 'payload'
import config from '../payload.config'
import type { FurnitureType, WoodType } from '../payload-types'
import { MAX_ATTACHMENT_BYTES, MAX_ATTACHMENT_MB } from './inquiryLimits'

const MIN_FILL_TIME_MS = 3000

const textFields = [
  'name',
  'email',
  'phone',
  'location',
  'furnitureType',
  'woodPreference',
  'dimensions',
  'message',
  'ownTreeLocation',
  'ownTreeSpecies',
] as const

type TextField = (typeof textFields)[number]
export type FieldName = TextField | 'attachment'
export type FieldErrors = Partial<Record<FieldName, string>>

export type InquiryState =
  | { status: 'idle' }
  | { status: 'success' }
  | {
      status: 'error'
      /** Unikt per försök – formuläret använder det för att fylla i fälten igen */
      attempt: number
      message: string
      errors: FieldErrors
      /** Det kunden skrev, så att formuläret kan fyllas i igen */
      values: Partial<Record<TextField, string>> & { ownTree?: boolean }
    }

const maxLength: Record<TextField, number> = {
  name: 200,
  email: 254,
  phone: 50,
  location: 200,
  furnitureType: 20,
  woodPreference: 20,
  dimensions: 200,
  message: 5000,
  ownTreeLocation: 200,
  ownTreeSpecies: 100,
}

const serverURL = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'

export async function submitInquiry(formData: FormData): Promise<InquiryState> {
  // Spamskydd: robotar fyller i det dolda fältet eller skickar direkt.
  // Svara "lyckat" så att de inte får veta att de stoppats.
  const honeypot = formData.get('website')
  const startedAt = Number(formData.get('startedAt'))
  if (honeypot || (startedAt > 0 && Date.now() - startedAt < MIN_FILL_TIME_MS)) {
    return { status: 'success' }
  }

  const values = Object.fromEntries(
    textFields.map((field) => [field, String(formData.get(field) ?? '').trim()]),
  ) as Record<TextField, string>
  const hasOwnTree = formData.get('ownTree') === 'on'

  const errors: FieldErrors = {}
  for (const field of textFields) {
    if (values[field].length > maxLength[field]) errors[field] = 'Texten är för lång'
  }
  if (!values.name) errors.name = 'Fyll i ditt namn'
  if (!values.email) errors.email = 'Fyll i din e-postadress'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = 'E-postadressen ser inte rätt ut'
  if (!values.message) errors.message = 'Berätta vad du önskar'
  if (!values.furnitureType) errors.furnitureType = 'Välj vad du är ute efter'

  const payload = await getPayload({ config })

  // Relationerna måste peka på poster som finns
  let furnitureType: FurnitureType | null = null
  if (values.furnitureType && !errors.furnitureType) {
    furnitureType = await payload
      .findByID({ collection: 'furniture-types', id: Number(values.furnitureType), depth: 0 })
      .catch(() => null)
    if (!furnitureType) errors.furnitureType = 'Välj vad du är ute efter'
  }
  let woodPreference: WoodType | null = null
  if (values.woodPreference) {
    woodPreference = await payload
      .findByID({ collection: 'wood-types', id: Number(values.woodPreference), depth: 0 })
      .catch(() => null)
    if (!woodPreference) errors.woodPreference = 'Välj ett träslag i listan'
  }

  const file = formData.get('attachment')
  const attachment = file instanceof File && file.size > 0 ? file : null
  if (attachment) {
    if (attachment.size > MAX_ATTACHMENT_BYTES)
      errors.attachment = `Filen får vara högst ${MAX_ATTACHMENT_MB} MB`
    else if (!/^image\/|^application\/pdf$/.test(attachment.type))
      errors.attachment = 'Bifoga en bild eller en PDF'
  }

  if (Object.keys(errors).length > 0) {
    return {
      status: 'error',
      attempt: Date.now(),
      message: 'Något behöver rättas innan förfrågan kan skickas.',
      errors,
      values: { ...values, ownTree: hasOwnTree },
    }
  }

  try {
    let attachmentId: number | undefined
    if (attachment) {
      const data = Buffer.from(await attachment.arrayBuffer())
      const saved = await payload.create({
        collection: 'submission-files',
        data: {},
        file: { data, mimetype: attachment.type, name: attachment.name, size: attachment.size },
        overrideAccess: true,
      })
      attachmentId = saved.id
    }

    const submission = await payload.create({
      collection: 'submissions',
      data: {
        status: 'new',
        name: values.name,
        email: values.email,
        phone: values.phone || undefined,
        location: values.location || undefined,
        furnitureType: furnitureType?.id,
        woodPreference: woodPreference?.id,
        dimensions: values.dimensions || undefined,
        message: values.message,
        ownTree: {
          hasTree: hasOwnTree,
          location: hasOwnTree ? values.ownTreeLocation || undefined : undefined,
          species: hasOwnTree ? values.ownTreeSpecies || undefined : undefined,
        },
        attachment: attachmentId,
      },
      overrideAccess: true,
    })

    // Förfrågan är sparad – ett mejlfel ska inte visas som att den misslyckades
    await sendEmails({
      id: submission.id,
      values,
      hasOwnTree,
      furnitureType: furnitureType?.name,
      woodPreference: woodPreference?.name,
      hasAttachment: Boolean(attachmentId),
    }).catch((error) => payload.logger.error({ err: error }, 'Kunde inte skicka mejl om förfrågan'))

    return { status: 'success' }
  } catch (error) {
    payload.logger.error({ err: error }, 'Kunde inte spara förfrågan')
    return {
      status: 'error',
      attempt: Date.now(),
      message: 'Något gick fel när förfrågan skulle skickas. Försök igen, eller mejla oss direkt.',
      errors: {},
      values: { ...values, ownTree: hasOwnTree },
    }
  }
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

async function sendEmails(inquiry: {
  id: number
  values: Record<TextField, string>
  hasOwnTree: boolean
  furnitureType?: string
  woodPreference?: string
  hasAttachment: boolean
}) {
  const payload = await getPayload({ config })
  const settings = await payload.findGlobal({ slug: 'settings', depth: 0 })
  const ownerAddress = settings.notificationEmail || settings.email
  const { values } = inquiry

  const rows: [string, string | undefined][] = [
    ['Vad', inquiry.furnitureType],
    ['Önskat träslag', inquiry.woodPreference ?? 'Vet inte än'],
    ['Mått', values.dimensions],
    ['Namn', values.name],
    ['E-post', values.email],
    ['Telefon', values.phone],
    ['Ort', values.location],
    [
      'Eget träd',
      inquiry.hasOwnTree
        ? [values.ownTreeSpecies, values.ownTreeLocation].filter(Boolean).join(', ') || 'Ja'
        : undefined,
    ],
  ]
  const table = (tableRows: [string, string | undefined][]) =>
    `<table cellpadding="6" style="border-collapse:collapse">${tableRows
      .filter(([, value]) => value)
      .map(
        ([label, value]) =>
          `<tr><td style="color:#5c554b;vertical-align:top">${label}</td><td>${escapeHtml(value!)}</td></tr>`,
      )
      .join('')}</table>`
  const message = `<p style="white-space:pre-line">${escapeHtml(values.message)}</p>`

  if (ownerAddress) {
    const ownerRows: [string, string | undefined][] = [
      ...rows,
      ['Bilaga', inquiry.hasAttachment ? 'Ja – öppna förfrågan i admin' : undefined],
    ]
    await payload.sendEmail({
      to: ownerAddress,
      replyTo: values.email,
      subject: `Ny förfrågan: ${inquiry.furnitureType ?? 'Övrigt'} – ${values.name}`,
      html: `<h2>Ny förfrågan från hemsidan</h2>${table(ownerRows)}<h3>Önskemål</h3>${message}
        <p><a href="${serverURL}/admin/collections/submissions/${inquiry.id}">Öppna förfrågan i admin</a></p>
        <p style="color:#5c554b">Svara på det här mejlet för att svara kunden direkt.</p>`,
    })
  }

  await payload.sendEmail({
    to: values.email,
    ...(ownerAddress ? { replyTo: ownerAddress } : {}),
    subject: 'Tack för din förfrågan – Nästegården Snickerier',
    html: `<p>Hej ${escapeHtml(values.name)}!</p>
      <p>Tack för din förfrågan. Vi har tagit emot den och återkommer så snart vi kan med förslag, pris och leveranstid.</p>
      <p>Det här skickade du:</p>${table(rows)}${message}
      <p>Vänliga hälsningar<br>Nästegården Snickerier</p>`,
  })
}
