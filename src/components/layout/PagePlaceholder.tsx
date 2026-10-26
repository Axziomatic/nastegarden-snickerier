import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'

/** Tillfällig sida tills innehållet byggs i ett senare steg */
export function PagePlaceholder(props: { eyebrow: string; title: string; step: number }) {
  return (
    <Container className="py-24">
      <SectionHeading
        as="h1"
        eyebrow={props.eyebrow}
        title={props.title}
        lead={`Sidan byggs i steg ${props.step}.`}
      />
    </Container>
  )
}
