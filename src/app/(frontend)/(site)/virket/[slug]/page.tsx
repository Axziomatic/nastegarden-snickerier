import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { RichText } from '@/components/RichText'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { WoodCard, WoodImage } from '@/components/WoodCard'
import { buildMetadata } from '@/lib/metadata'
import { woodTypeSeoDefaults } from '@/lib/seo'
import { getWoodTypeBySlug, getWoodTypeSlugs, getWoodTypes } from '@/lib/woodTypes'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const slugs = await getWoodTypeSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const wood = await getWoodTypeBySlug((await params).slug)
  if (!wood) return {}
  return buildMetadata({
    meta: wood.meta,
    defaults: woodTypeSeoDefaults(wood),
    fallbackImage: wood.image,
    imageTitle: wood.name,
  })
}

export default async function WoodTypePage({ params }: Props) {
  const { slug } = await params
  const [wood, allWoodTypes] = await Promise.all([getWoodTypeBySlug(slug), getWoodTypes()])
  if (!wood) notFound()

  const otherWoodTypes = allWoodTypes.filter((other) => other.id !== wood.id)

  return (
    <>
      <Container className="pt-10">
        <Link
          href="/virket"
          className="text-xs font-bold uppercase tracking-eyebrow text-ink-soft transition-colors hover:text-ink"
        >
          ← Alla träslag
        </Link>
      </Container>

      <Container className="grid gap-12 py-10 md:grid-cols-2 md:gap-16 md:py-14">
        <div className="relative aspect-[4/5] overflow-hidden bg-sand">
          <WoodImage image={wood.image} sizes="(min-width: 768px) 50vw, 100vw" priority />
        </div>

        <div className="md:py-8">
          <Eyebrow className="mb-4">Träslag</Eyebrow>
          <h1 className="text-display font-light">{wood.name}</h1>
          <p className="mt-6 text-lg leading-relaxed text-ink-soft">{wood.summary}</p>

          {wood.properties && wood.properties.length > 0 && (
            <dl className="mt-10 divide-y divide-line border-y border-line">
              {wood.properties.map((property) => (
                <div key={property.id} className="flex justify-between gap-6 py-4">
                  <dt className="text-xs font-bold uppercase tracking-eyebrow text-ink-soft">
                    {property.label}
                  </dt>
                  <dd className="text-right text-sm">{property.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <ButtonLink href={`/bestallning?virke=${wood.slug}`} className="mt-10">
            Beställ i {wood.name.toLowerCase()}
          </ButtonLink>
        </div>
      </Container>

      {wood.description && (
        <Container size="narrow" className="pb-16 md:pb-24">
          <RichText data={wood.description} />
        </Container>
      )}

      {otherWoodTypes.length > 0 && (
        <section className="border-t border-line py-16 md:py-20">
          <Container>
            <h2 className="mb-10 text-title">Andra träslag</h2>
            <ul className="grid gap-x-8 gap-y-14 md:grid-cols-3">
              {otherWoodTypes.map((other) => (
                <li key={other.id}>
                  <WoodCard wood={other} headingLevel="h3" />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}
    </>
  )
}
