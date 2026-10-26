import { HomeHero } from '@/components/layout/HomeHero'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <main id="main" className="flex-1">
        <Container className="py-24">
          <SectionHeading
            as="h1"
            eyebrow="Nästegården Snickerier"
            title="Handbyggda bord i massivt trä."
            lead="Startsidans innehåll byggs i steg 6."
          />
          <ButtonLink href="/bestallning" className="mt-10">
            Gör en beställning
          </ButtonLink>
        </Container>
      </main>
    </>
  )
}
