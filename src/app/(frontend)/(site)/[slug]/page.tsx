import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import { RenderBlocks } from '@/components/blocks/RenderBlocks'
import { PageHero } from '@/components/PageHero'
import { pageMetadata } from '@/lib/metadata'
import { getPageBySlug, getPageSlugs } from '@/lib/pages'

// Sidor från Payload, t.ex. /hantverket och /byggnadsvard. Fasta routes som
// /virket och /mobler har egna mappar och går före den här.

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const slugs = await getPageSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await getPageBySlug((await params).slug)
  if (!page) return {}
  return pageMetadata(page, page)
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  if (slug === 'startsida') redirect('/')

  const page = await getPageBySlug(slug)
  if (!page) notFound()

  return (
    <>
      <PageHero hero={page.hero} />
      <RenderBlocks blocks={page.layout} />
    </>
  )
}
