import Link from 'next/link'
import { NavIcon } from '@/components/icons/NavIcon'
import { PayloadImage } from '@/components/PayloadImage'
import { paths } from '@/lib/preview'
import type { Media, WoodType } from '@/payload-types'

/** Bild för ett träslag, eller årsringsikonen om ingen bild finns */
export function WoodImage(props: { image: WoodType['image']; sizes: string; priority?: boolean }) {
  if (props.image && typeof props.image === 'object') {
    return (
      <PayloadImage
        resource={props.image as Media}
        fill
        sizes={props.sizes}
        priority={props.priority}
        className="transition-transform duration-700 group-hover:scale-105"
      />
    )
  }

  return (
    <div className="flex h-full items-center justify-center">
      <NavIcon name="rings" className="h-16 w-16 text-brass" />
    </div>
  )
}

type WoodCardProps = {
  wood: WoodType
  headingLevel?: 'h2' | 'h3'
}

export function WoodCard({ wood, headingLevel: Heading = 'h2' }: WoodCardProps) {
  return (
    <Link href={paths.woodType(wood.slug)} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden bg-sand">
        <WoodImage image={wood.image} sizes="(min-width: 768px) 33vw, 100vw" />
      </div>
      <Heading className="mt-6 text-3xl transition-colors group-hover:text-brass-text">
        {wood.name}
      </Heading>
      <p className="mt-3 text-sm leading-relaxed text-ink-soft">{wood.summary}</p>
      <span
        aria-hidden="true"
        className="mt-4 inline-block text-xs font-bold uppercase tracking-eyebrow text-brass-text"
      >
        Läs mer →
      </span>
    </Link>
  )
}
