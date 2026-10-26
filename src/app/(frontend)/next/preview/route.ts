import config from '@payload-config'
import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'

/** Slår på draft mode för inloggade admins och skickar vidare till sidan. Används av live preview. */
export async function GET(request: Request) {
  const path = new URL(request.url).searchParams.get('path')

  // Bara interna sökvägar – skyddar mot öppen omdirigering
  if (!path || !path.startsWith('/') || path.startsWith('//')) {
    return new Response('Ogiltig sökväg', { status: 400 })
  }

  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: request.headers })

  if (!user) {
    return new Response('Du måste vara inloggad i admin för att förhandsgranska', { status: 403 })
  }

  ;(await draftMode()).enable()
  redirect(path)
}
