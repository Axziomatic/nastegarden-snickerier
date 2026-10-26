import type { Metadata } from 'next'
import { RenderBlocks } from '@/components/blocks/RenderBlocks'
import { PageHero } from '@/components/PageHero'
import { ProjectCard } from '@/components/ProjectCard'
import { ProjectGallery } from '@/components/ProjectGallery'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { pageMetadata } from '@/lib/metadata'
import { getPageBySlug } from '@/lib/pages'
import { populated } from '@/lib/populated'
import { getProjects } from '@/lib/projects'
import type { FurnitureType } from '@/payload-types'

// Berättelsen kommer från Sidor → "mobler", galleriet från Möbler

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageBySlug('mobler')
  return pageMetadata(page, { slug: 'mobler', title: 'Möbler' })
}

export default async function MoblerPage() {
  const [page, projects] = await Promise.all([getPageBySlug('mobler'), getProjects()])

  // Filtren visar bara möbeltyper som faktiskt har möbler, i möbeltypernas ordning
  const usedTypes = new Map<number, FurnitureType>()
  for (const project of projects) {
    const type = populated(project.furnitureType)
    if (type) usedTypes.set(type.id, type)
  }
  const filters = [...usedTypes.values()]
    .sort((a, b) => (a._order ?? '').localeCompare(b._order ?? ''))
    .map(({ id, name }) => ({ id, name }))

  return (
    <>
      {page ? (
        <PageHero hero={page.hero} />
      ) : (
        <Container className="pt-20 md:pt-28">
          <SectionHeading as="h1" title="Möbler" />
        </Container>
      )}

      <RenderBlocks blocks={page?.layout} />

      {projects.length > 0 && (
        <section className="border-t border-line py-16 md:py-24">
          <Container>
            <SectionHeading eyebrow="Portfolio" title="Tidigare arbeten" className="mb-12" />
            <ProjectGallery
              filters={filters}
              items={projects.map((project) => ({
                id: project.id,
                furnitureTypeId: populated(project.furnitureType)?.id ?? null,
                card: <ProjectCard project={project} />,
              }))}
            />
          </Container>
        </section>
      )}
    </>
  )
}
