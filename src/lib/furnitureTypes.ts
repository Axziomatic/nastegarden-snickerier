import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

/** Möbeltyperna i den ordning ägaren dragit dem i admin */
export const getFurnitureTypes = cache(async () => {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'furniture-types',
    sort: '_order',
    pagination: false,
    depth: 0,
  })
  return docs
})
