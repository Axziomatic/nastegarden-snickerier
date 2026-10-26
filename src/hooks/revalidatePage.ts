import { revalidatePath } from 'next/cache'
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'
import { paths } from '../lib/preview'
import type { Page } from '../payload-types'

// Bygger om den publika sidan när ägaren publicerar. Autosparade utkast påverkar inte sajten.
export const revalidatePage: CollectionAfterChangeHook<Page> = ({
  doc,
  previousDoc,
  req: { payload, context },
}) => {
  if (context.disableRevalidate) return doc

  if (doc._status === 'published') {
    payload.logger.info(`Revaliderar ${paths.page(doc.slug)}`)
    revalidatePath(paths.page(doc.slug))
  }

  // Avpublicerad eller bytt slug – den gamla adressen ska inte ligga kvar i cachen
  const wasPublished = previousDoc?._status === 'published'
  if (wasPublished && (doc._status !== 'published' || previousDoc.slug !== doc.slug)) {
    revalidatePath(paths.page(previousDoc.slug))
  }

  return doc
}

export const revalidatePageDelete: CollectionAfterDeleteHook<Page> = ({
  doc,
  req: { context },
}) => {
  if (!context.disableRevalidate) revalidatePath(paths.page(doc?.slug))
  return doc
}
