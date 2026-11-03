import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'
import { isInternalPath } from '@/lib/preview'

/** Stänger av draft mode och visar samma sida som besökare ser den (?path=, annars startsidan) */
export async function GET(request: Request) {
  const path = new URL(request.url).searchParams.get('path')
  ;(await draftMode()).disable()
  redirect(isInternalPath(path) ? path : '/')
}
