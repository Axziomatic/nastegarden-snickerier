import { PayloadImage } from '@/components/PayloadImage'
import { Container } from '@/components/ui/Container'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { SectionHeading } from '@/components/ui/SectionHeading'
import type { Page } from '@/payload-types'

/** Med bild: helbreddsbild med texten ovanpå. Utan bild: ren rubriksektion. */
export function PageHero({ hero }: { hero: Page['hero'] }) {
  const { eyebrow, heading, lead, image } = hero

  if (image && typeof image === 'object') {
    return (
      <section className="relative flex min-h-[60vh] items-end overflow-hidden bg-night text-cream">
        <PayloadImage resource={image} fill priority sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/40 to-night/10" />
        <Container className="relative pt-32 pb-16">
          {eyebrow && (
            <Eyebrow tone="onDark" className="mb-4">
              {eyebrow}
            </Eyebrow>
          )}
          <h1 className="max-w-3xl text-display font-light">{heading}</h1>
          {lead && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/85">{lead}</p>}
        </Container>
      </section>
    )
  }

  return (
    <Container className="pt-20 pb-4 md:pt-28">
      <SectionHeading
        as="h1"
        eyebrow={eyebrow ?? undefined}
        title={heading}
        lead={lead ?? undefined}
      />
    </Container>
  )
}
