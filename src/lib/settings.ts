import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'
import { socialPlatforms } from '@/globals/Settings'

/** Inställningar från Payload. cache() gör att header och footer delar på ett anrop per request. */
export const getSettings = cache(async () => {
  const payload = await getPayload({ config })
  return payload.findGlobal({ slug: 'settings', depth: 0 })
})

export function platformLabel(value: string) {
  return socialPlatforms.find((platform) => platform.value === value)?.label ?? value
}
