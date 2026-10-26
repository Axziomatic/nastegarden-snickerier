import { PayloadImage } from '@/components/PayloadImage'
import { Container } from '@/components/ui/Container'
import type { GalleryBlock } from '@/payload-types'

export function Gallery({ heading, images }: GalleryBlock) {
  return (
    <Container>
      {heading && <h2 className="mb-10 text-title">{heading}</h2>}
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        {images.map((image, i) => (
          <li
            key={typeof image === 'object' ? image.id : `${image}-${i}`}
            className="relative aspect-square overflow-hidden"
          >
            <PayloadImage resource={image} fill sizes="(min-width: 768px) 33vw, 50vw" />
          </li>
        ))}
      </ul>
    </Container>
  )
}
