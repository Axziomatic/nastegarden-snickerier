import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import type { CallToActionBlock } from '@/payload-types'

export function CallToAction({ heading, body, buttonLabel, href }: CallToActionBlock) {
  return (
    <Container>
      <div className="bg-sand px-6 py-14 text-center md:px-16 md:py-20">
        <h2 className="text-title">{heading}</h2>
        {body && <p className="mx-auto mt-5 max-w-xl leading-relaxed text-ink-soft">{body}</p>}
        <ButtonLink href={href} className="mt-8">
          {buttonLabel}
        </ButtonLink>
      </div>
    </Container>
  )
}
