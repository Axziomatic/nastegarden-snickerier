import type { Metadata } from 'next'
import { RenderBlocks } from '@/components/blocks/RenderBlocks'
import { HomeHero } from '@/components/layout/HomeHero'
import { ProjectCard } from '@/components/ProjectCard'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { pageMetadata } from '@/lib/metadata'
import { getPageBySlug } from '@/lib/pages'
import { getFeaturedProjects } from '@/lib/projects'
import { siteTagline } from '@/lib/seo'
import { LocalBusinessJsonLd } from './LocalBusinessJsonLd'

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageBySlug('startsida')
  return pageMetadata(page, { slug: 'startsida', title: 'Startsida' }, siteTagline)
}

export default async function HomePage() {
  const [page, featured] = await Promise.all([getPageBySlug('startsida'), getFeaturedProjects()])
  const intro = page?.hero

  return (
    <>
      {/* Hero-bilden blir bakgrund bakom logotypen, texten blir intro under menyn */}
      <LocalBusinessJsonLd />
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

        {featured.length > 0 && (
          <section className="py-16 md:py-24">
            <Container>
              <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
                <SectionHeading eyebrow="Möbler" title="Utvalda arbeten" />
                <ButtonLink href="/mobler" variant="outline">
                  Se alla möbler
                </ButtonLink>
              </div>
              <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                {featured.map((project) => (
                  <li key={project.id}>
                    <ProjectCard project={project} />
                  </li>
                ))}
              </ul>
            </Container>
          </section>
        )}

        <RenderBlocks blocks={page?.layout} />
      </main>
    </>
  )
}
