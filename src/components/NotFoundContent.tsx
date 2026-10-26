import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function NotFoundContent() {
  return (
    <Container className="py-24 md:py-32">
      <SectionHeading
        as="h1"
        eyebrow="404"
        title="Sidan finns inte"
        lead="Den kan ha flyttats eller tagits bort. Prova att gå till startsidan eller titta på våra möbler."
      />
      <div className="mt-10 flex flex-wrap gap-4">
        <ButtonLink href="/">Till startsidan</ButtonLink>
        <ButtonLink href="/mobler" variant="outline">
          Se våra möbler
        </ButtonLink>
      </div>
    </Container>
  )
}
