// Standardvärden för titel och beskrivning när SEO-fliken är tom. Används både av
// SEO-pluginet i admin ("Generera") och av sidornas metadata – så de alltid stämmer överens.
// Inga Next-importer här: filen laddas även av Payload-configen.
import type { Page, Project, WoodType } from '../payload-types'
import { paths } from './preview'

export const siteName = 'Nästegården Snickerier'
/** Reserv om Inställningar → Allmänt → Slogan är tom */
export const defaultTagline = 'Handbyggda möbler i massivt trä'

/** Sloganen utan avslutande punkt (för titlar). Lägg till punkt själv där det ska vara en mening. */
export function cleanTagline(tagline: string | null | undefined) {
  return tagline?.trim().replace(/\.+$/, '') || defaultTagline
}

/** Google visar ungefär 155 tecken av beskrivningen */
export function truncate(text: string, max = 155) {
  const clean = text.replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  return `${clean.slice(0, max - 1).replace(/\s+\S*$/, '')}…`
}

type LexicalNode = { text?: string; children?: LexicalNode[] }

/** Ren text ur Payloads rich text (Lexical). Textnoder slås ihop, stycken avgränsas med mellanslag. */
export function richTextToPlain(data: { root: unknown } | null | undefined): string {
  if (!data) return ''
  const walk = (node: LexicalNode): string =>
    typeof node.text === 'string'
      ? node.text
      : (node.children ?? []).map(walk).join(node.children?.[0]?.text != null ? '' : ' ')
  return walk(data.root as LexicalNode)
    .replace(/\s+/g, ' ')
    .trim()
}

type SeoDefaults = { title: string; description: string; path: string }

export function pageSeoDefaults(page: Partial<Page>, tagline = defaultTagline): SeoDefaults {
  const isHome = page.slug === 'startsida'
  return {
    title: isHome ? `${siteName} – ${tagline}` : `${page.title ?? ''} – ${siteName}`,
    description: truncate(page.hero?.lead ?? ''),
    path: paths.page(page.slug),
  }
}

export function woodTypeSeoDefaults(wood: Partial<WoodType>): SeoDefaults {
  return {
    title: `${wood.name ?? ''} – ${siteName}`,
    description: truncate(wood.summary ?? ''),
    path: paths.woodType(wood.slug),
  }
}

export function projectSeoDefaults(project: Partial<Project>): SeoDefaults {
  return {
    title: `${project.title ?? ''} – ${siteName}`,
    description: truncate(richTextToPlain(project.description)),
    path: paths.project(project.slug),
  }
}

export function seoDefaults(
  collectionSlug: string | undefined,
  doc: unknown,
  tagline?: string,
): SeoDefaults | null {
  switch (collectionSlug) {
    case 'pages':
      return pageSeoDefaults(doc as Partial<Page>, tagline)
    case 'wood-types':
      return woodTypeSeoDefaults(doc as Partial<WoodType>)
    case 'projects':
      return projectSeoDefaults(doc as Partial<Project>)
    default:
      return null
  }
}
