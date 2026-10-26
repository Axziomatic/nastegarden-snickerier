import type { Metadata } from 'next'
import { RenderBlocks } from '@/components/blocks/RenderBlocks'
import { PageHero } from '@/components/PageHero'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { WoodCard } from '@/components/WoodCard'
import { pageMetadata } from '@/lib/metadata'
import { getPageBySlug } from '@/lib/pages'
import { getWoodTypes } from '@/lib/woodTypes'

// Intro och block kommer från Sidor → "virket", korten från Träslag

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageBySlug('virket')
  return pageMetadata(page, { slug: 'virket', title: 'Virket' })
}

export default async function VirketPage() {
  const [page, woodTypes] = await Promise.all([getPageBySlug('virket'), getWoodTypes()])

  return (
    <>
      {page ? (
        <PageHero hero={page.hero} />
      ) : (
        <Container className="pt-20 md:pt-28">
          <SectionHeading as="h1" title="Virket" />
        </Container>
      )}

      <Container className="py-16 md:py-20">
        {woodTypes.length > 0 ? (
          <ul className="grid gap-x-8 gap-y-14 md:grid-cols-3">
            {woodTypes.map((wood) => (
              <li key={wood.id}>
                <WoodCard wood={wood} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-ink-soft">Inga träslag är publicerade än.</p>
        )}
      </Container>

      <RenderBlocks blocks={page?.layout} />
    </>
  )
}
