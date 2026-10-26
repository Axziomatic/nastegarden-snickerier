import { PayloadImage } from '@/components/PayloadImage'
import { RichText } from '@/components/RichText'
import { Container } from '@/components/ui/Container'
import { Eyebrow } from '@/components/ui/Eyebrow'
import type { TextImageBlock } from '@/payload-types'

export function TextImage({ eyebrow, heading, body, image, imagePosition }: TextImageBlock) {
  const text = (
    <>
      {eyebrow && <Eyebrow className="mb-4">{eyebrow}</Eyebrow>}
      {heading && <h2 className="mb-6 text-title">{heading}</h2>}
      <RichText data={body} className="text-ink-soft" />
    </>
  )

  // Utan bild: ren text i läsvänlig bredd
  if (!image || typeof image !== 'object') {
    return (
      <Container size="narrow" className="text-lg">
        {text}
      </Container>
    )
  }

  return (
    <Container className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
      <div className={imagePosition === 'left' ? 'md:order-2' : undefined}>{text}</div>
      <div className="relative aspect-[4/3] overflow-hidden">
        <PayloadImage resource={image} fill sizes="(min-width: 768px) 50vw, 100vw" />
      </div>
    </Container>
  )
}
