import { Container } from '@/components/ui/Container'
import { Eyebrow } from '@/components/ui/Eyebrow'
import type { QuoteBlock } from '@/payload-types'

export function Quote({ quote, author }: QuoteBlock) {
  return (
    <Container size="narrow">
      <figure className="text-center">
        <div className="mx-auto mb-10 h-px w-16 bg-brass" aria-hidden="true" />
        <blockquote className="font-serif text-3xl leading-snug italic md:text-4xl">
          ”{quote}”
        </blockquote>
        {author && (
          <figcaption className="mt-8">
            <Eyebrow>{author}</Eyebrow>
          </figcaption>
        )}
      </figure>
    </Container>
  )
}
