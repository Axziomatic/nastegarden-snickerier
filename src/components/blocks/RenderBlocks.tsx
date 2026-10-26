import type { Page } from '@/payload-types'
import { CallToAction } from './CallToAction'
import { Gallery } from './Gallery'
import { Quote } from './Quote'
import { TextImage } from './TextImage'

export function RenderBlocks({ blocks }: { blocks: Page['layout'] }) {
  if (!blocks?.length) return null

  return (
    <div className="py-8 md:py-12">
      {blocks.map((block) => {
        const key = block.id ?? block.blockType
        let content
        switch (block.blockType) {
          case 'textImage':
            content = <TextImage {...block} />
            break
          case 'quote':
            content = <Quote {...block} />
            break
          case 'gallery':
            content = <Gallery {...block} />
            break
          case 'callToAction':
            content = <CallToAction {...block} />
            break
        }
        return (
          <section key={key} className="py-10 md:py-14">
            {content}
          </section>
        )
      })}
    </div>
  )
}
