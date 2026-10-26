import type { Metadata } from 'next'
import { RenderBlocks } from '@/components/blocks/RenderBlocks'
import { HomeHero } from '@/components/layout/HomeHero'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { getPageBySlug } from '@/lib/pages'

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageBySlug('startsida')
  return { description: page?.hero.lead ?? undefined }
}

export default async function HomePage() {
  const page = await getPageBySlug('startsida')
  const intro = page?.hero

  return (
    <>
      {/* Hero-bilden blir bakgrund bakom logotypen, texten blir intro under menyn */}
      <HomeHero image={intro?.image} />
      <main id="main" className="flex-1">
        {intro && (
          <Container className="pt-20 md:pt-28">
            <SectionHeading
              as="h1"
              eyebrow={intro.eyebrow ?? undefined}
              title={intro.heading}
              lead={intro.lead ?? undefined}
            />
          </Container>
        )}
        <RenderBlocks blocks={page?.layout} />
      </main>
    </>
  )
}
