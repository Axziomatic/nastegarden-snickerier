import type { Metadata } from 'next'
import type { Media, Page } from '@/payload-types'
import { populated } from './populated'
import { pageSeoDefaults, siteName } from './seo'

type SeoFields = {
  title?: string | null
  description?: string | null
  image?: Media | number | null
}

type BuildMetadataArgs = {
  /** SEO-fliken i admin – vinner över allt annat */
  meta?: SeoFields | null
  /** Från innehållet, se src/lib/seo.ts */
  defaults: { title: string; description: string; path: string }
  /** T.ex. hero-bild eller möbelns första bild */
  fallbackImage?: Media | number | null
  /** Rubrik i den genererade delningsbilden när ingen bild finns */
  imageTitle: string
}

function shareImage(image: Media | null, imageTitle: string) {
  if (image?.url) {
    // Beskuren 1200×630 finns för bilder uppladdade efter att storleken lades till
    const og = image.sizes?.og
    return og?.url
      ? { url: og.url, width: og.width ?? 1200, height: og.height ?? 630, alt: image.alt }
      : {
          url: image.url,
          width: image.width ?? undefined,
          height: image.height ?? undefined,
          alt: image.alt,
        }
  }
  return {
    url: `/next/og?title=${encodeURIComponent(imageTitle)}`,
    width: 1200,
    height: 630,
    alt: imageTitle,
  }
}

/** Titel, beskrivning, kanonisk adress och delningsbild för en sida */
export function buildMetadata({
  meta,
  defaults,
  fallbackImage,
  imageTitle,
}: BuildMetadataArgs): Metadata {
  const title = meta?.title || defaults.title
  const description = meta?.description || defaults.description || undefined
  const image = shareImage(populated(meta?.image) ?? populated(fallbackImage), imageTitle)

  return {
    // Titlarna innehåller redan "– Nästegården Snickerier", så mallen i layouten används inte
    title: { absolute: title },
    description,
    alternates: { canonical: defaults.path },
    openGraph: {
      type: 'website',
      locale: 'sv_SE',
      siteName,
      title,
      description,
      url: defaults.path,
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  }
}

/**
 * Metadata för en sida från Sidor. `fallback` används om sidan saknas i databasen
 * (t.ex. i CI eller innan seed körts).
 */
export function pageMetadata(
  page: Page | null,
  fallback: { slug: string; title: string },
  options: {
    /** Rubrik i den genererade delningsbilden (standard: sidans titel) */
    imageTitle?: string
    /** Startsidans titel är "Nästegården Snickerier – <slogan>" */
    tagline?: string
  } = {},
): Metadata {
  return buildMetadata({
    meta: page?.meta,
    defaults: pageSeoDefaults(page ?? fallback, options.tagline),
    fallbackImage: page?.hero.image,
    imageTitle: options.imageTitle ?? page?.title ?? fallback.title,
  })
}
