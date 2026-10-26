import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PayloadImage } from '@/components/PayloadImage'
import { ProjectCard, projectMeta } from '@/components/ProjectCard'
import { RichText } from '@/components/RichText'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { buildMetadata } from '@/lib/metadata'
import { populated } from '@/lib/populated'
import { paths } from '@/lib/preview'
import { getProjectBySlug, getProjectSlugs, getProjects } from '@/lib/projects'
import { projectSeoDefaults } from '@/lib/seo'
import type { Project } from '@/payload-types'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const slugs = await getProjectSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getProjectBySlug((await params).slug)
  if (!project) return {}
  const defaults = projectSeoDefaults(project)
  return buildMetadata({
    meta: project.meta,
    // Utan beskrivning: "Matsalsbord · Alm"
    defaults: { ...defaults, description: defaults.description || projectMeta(project) },
    fallbackImage: project.images[0],
    imageTitle: project.title,
  })
}

function TreeStory({ treeStory }: { treeStory: Project['treeStory'] }) {
  if (!treeStory) return null
  const facts = [
    { label: 'Plats', value: treeStory.location },
    { label: 'Ålder', value: treeStory.age },
    { label: 'Varför det fälldes', value: treeStory.reason },
  ].filter((fact) => fact.value)

  if (facts.length === 0 && !treeStory.story) return null

  return (
    <section className="bg-sand py-16 md:py-24">
      <Container size="narrow">
        <Eyebrow className="mb-4">Trädets historia</Eyebrow>
        <h2 className="text-title">Från träd till bord</h2>
        {facts.length > 0 && (
          <dl className="mt-10 grid gap-6 border-y border-ink/15 py-6 sm:grid-cols-3">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-xs font-bold uppercase tracking-eyebrow text-ink-soft">
                  {fact.label}
                </dt>
                <dd className="mt-2 font-serif text-2xl">{fact.value}</dd>
              </div>
            ))}
          </dl>
        )}
        {treeStory.story && (
          <p className="mt-10 font-serif text-2xl leading-relaxed whitespace-pre-line italic">
            {treeStory.story}
          </p>
        )}
      </Container>
    </section>
  )
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const [project, allProjects] = await Promise.all([getProjectBySlug(slug), getProjects()])
  if (!project) notFound()

  const [cover, ...moreImages] = project.images
  const furnitureType = populated(project.furnitureType)
  const woodTypes = (project.woodTypes ?? []).map(populated).filter((wood) => wood !== null)
  const otherProjects = allProjects.filter((other) => other.id !== project.id).slice(0, 3)

  // "Vill du ha något liknande?" förväljer möbeltyp och träslag i formuläret
  const orderParams = new URLSearchParams()
  if (furnitureType) orderParams.set('typ', furnitureType.slug)
  if (woodTypes[0]) orderParams.set('virke', woodTypes[0].slug)
  const orderHref = `/bestallning${orderParams.size ? `?${orderParams}` : ''}`

  return (
    <>
      <Container className="pt-10">
        <Link
          href="/mobler"
          className="text-xs font-bold uppercase tracking-eyebrow text-ink-soft transition-colors hover:text-ink"
        >
          ← Alla möbler
        </Link>
      </Container>

      <Container className="grid gap-12 py-10 md:py-14 lg:grid-cols-12 lg:gap-16">
        <div className="space-y-4 lg:col-span-7">
          <div className="relative aspect-[4/3] overflow-hidden bg-sand">
            <PayloadImage resource={cover} fill priority sizes="(min-width: 1024px) 58vw, 100vw" />
          </div>
          {moreImages.length > 0 && (
            <div className="grid grid-cols-2 gap-4">
              {moreImages.map((image, i) => (
                <div
                  key={typeof image === 'object' ? image.id : `${image}-${i}`}
                  className="relative aspect-square overflow-hidden bg-sand"
                >
                  <PayloadImage resource={image} fill sizes="(min-width: 1024px) 29vw, 50vw" />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            {furnitureType && <Eyebrow className="mb-4">{furnitureType.name}</Eyebrow>}
            <h1 className="text-title">{project.title}</h1>

            <dl className="mt-8 divide-y divide-line border-y border-line">
              {woodTypes.length > 0 && (
                <div className="flex justify-between gap-6 py-4">
                  <dt className="text-xs font-bold uppercase tracking-eyebrow text-ink-soft">
                    Träslag
                  </dt>
                  <dd className="text-right text-sm">
                    {woodTypes.map((wood, i) => (
                      <span key={wood.id}>
                        {i > 0 && ', '}
                        <Link
                          href={paths.woodType(wood.slug)}
                          className="underline decoration-brass underline-offset-4 hover:text-brass-text"
                        >
                          {wood.name}
                        </Link>
                      </span>
                    ))}
                  </dd>
                </div>
              )}
              {project.dimensions && (
                <div className="flex justify-between gap-6 py-4">
                  <dt className="text-xs font-bold uppercase tracking-eyebrow text-ink-soft">
                    Mått
                  </dt>
                  <dd className="text-right text-sm">{project.dimensions}</dd>
                </div>
              )}
              {project.year && (
                <div className="flex justify-between gap-6 py-4">
                  <dt className="text-xs font-bold uppercase tracking-eyebrow text-ink-soft">År</dt>
                  <dd className="text-right text-sm">{project.year}</dd>
                </div>
              )}
            </dl>

            <RichText data={project.description} className="mt-8 text-ink-soft" />

            <ButtonLink href={orderHref} className="mt-10">
              Vill du ha något liknande?
            </ButtonLink>
          </div>
        </div>
      </Container>

      <TreeStory treeStory={project.treeStory} />

      {otherProjects.length > 0 && (
        <section className="py-16 md:py-20">
          <Container>
            <h2 className="mb-10 text-title">Fler möbler</h2>
            <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {otherProjects.map((other) => (
                <li key={other.id}>
                  <ProjectCard project={other} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}
    </>
  )
}
