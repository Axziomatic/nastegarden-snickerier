import { revalidatePath } from 'next/cache'
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, TypeWithID } from 'payload'

type PublishableDoc = TypeWithID & {
  slug?: string | null
  _status?: 'draft' | 'published' | null
}

/**
 * Bygger om publika sidor när ett dokument publiceras, avpubliceras, byter
 * slug eller tas bort. Autosparade utkast påverkar inte sajten.
 * `getPaths` anger vilka adresser ett dokument med en viss slug syns på.
 * Ett mönster som `/virket/[slug]` revaliderar alla sidor för den routen.
 */
export function revalidateOnPublish<T extends PublishableDoc>(
  getPaths: (slug: string | null | undefined) => string[],
) {
  const revalidate = (slug: string | null | undefined) => {
    for (const path of getPaths(slug)) {
      if (path.includes('[')) revalidatePath(path, 'page')
      else revalidatePath(path)
    }
  }

  const afterChange: CollectionAfterChangeHook<T> = ({ doc, previousDoc, req }) => {
    if (req.context.disableRevalidate) return doc

    if (doc._status === 'published') {
      req.payload.logger.info(`Revaliderar ${getPaths(doc.slug).join(', ')}`)
      revalidate(doc.slug)
    }

    const wasPublished = previousDoc?._status === 'published'
    if (wasPublished && (doc._status !== 'published' || previousDoc.slug !== doc.slug)) {
      revalidate(previousDoc.slug)
    }

    return doc
  }

  const afterDelete: CollectionAfterDeleteHook<T> = ({ doc, req }) => {
    if (!req.context.disableRevalidate) revalidate(doc?.slug)
    return doc
  }

  return { afterChange: [afterChange], afterDelete: [afterDelete] }
}

/** För collections utan utkast: bygg om `paths` vid varje ändring eller borttagning */
export function revalidateOnChange(paths: string[]) {
  const revalidate: CollectionAfterChangeHook & CollectionAfterDeleteHook = ({ doc, req }) => {
    if (req.context.disableRevalidate) return doc
    for (const path of paths) {
      if (path.includes('[')) revalidatePath(path, 'page')
      else revalidatePath(path)
    }
    return doc
  }

  return { afterChange: [revalidate], afterDelete: [revalidate] }
}
