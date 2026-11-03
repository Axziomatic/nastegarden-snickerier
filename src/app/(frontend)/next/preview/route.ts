import config from '@payload-config'
import { cookies, draftMode } from 'next/headers'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'
import { isInternalPath } from '@/lib/preview'

// Next sätter draft-cookien som en sessionscookie, som kan ligga kvar i veckor om webbläsaren
// återställer flikar. Då ser ägaren utkast på sajten och kan tro att de är publicerade.
// Cookien förnyas varje gång admin öppnar live preview, så en timme räcker.
const DRAFT_COOKIE = '__prerender_bypass'
const DRAFT_MAX_AGE_SECONDS = 60 * 60

/** Slår på draft mode för inloggade admins och skickar vidare till sidan. Används av live preview. */
export async function GET(request: Request) {
  const path = new URL(request.url).searchParams.get('path')

  // Bara interna sökvägar – skyddar mot öppen omdirigering
  if (!isInternalPath(path)) {
    return new Response('Ogiltig sökväg', { status: 400 })
  }

  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: request.headers })

  if (!user) {
    return new Response('Du måste vara inloggad i admin för att förhandsgranska', { status: 403 })
  }

  ;(await draftMode()).enable()

  // Samma cookie som enable() just satte, men med utgångstid
  const cookieStore = await cookies()
  const value = cookieStore.get(DRAFT_COOKIE)?.value
  if (value) {
    const production = process.env.NODE_ENV !== 'development'
    cookieStore.set({
      name: DRAFT_COOKIE,
      value,
      httpOnly: true,
      sameSite: production ? 'none' : 'lax',
      secure: production,
      path: '/',
      maxAge: DRAFT_MAX_AGE_SECONDS,
    })
  }

  redirect(path)
}
