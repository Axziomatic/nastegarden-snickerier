import type { Metadata } from 'next'
import { RenderBlocks } from '@/components/blocks/RenderBlocks'
import { HomeHero } from '@/components/layout/HomeHero'
import { PayloadImage } from '@/components/PayloadImage'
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
  const hasImage = intro?.image && typeof intro.image === 'object'

  return (
    <>
      <HomeHero />
      <main id="main" className="flex-1">
        {intro && (
          <Container
            className={`pt-20 md:pt-28 ${hasImage ? 'grid items-center gap-12 md:grid-cols-2' : ''}`}
          >
            <SectionHeading
              as="h1"
              eyebrow={intro.eyebrow ?? undefined}
              title={intro.heading}
              lead={intro.lead ?? undefined}
            />
            {hasImage && (
              <div className="relative aspect-[4/5] overflow-hidden">
                <PayloadImage
                  resource={intro.image}
                  fill
                  priority
                  sizes="(min-width: 768px) 50vw, 100vw"
                />
              </div>
            )}
          </Container>
        )}
        <RenderBlocks blocks={page?.layout} />
      </main>
    </>
  )
}
