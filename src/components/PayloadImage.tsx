import Image from 'next/image'
import type { Media } from '@/payload-types'

type PayloadImageProps = {
  resource: Media | number | null | undefined
  sizes: string
  /** Fyll föräldern (som måste ha position och storlek) och beskär runt fokuspunkten */
  fill?: boolean
  priority?: boolean
  className?: string
}

/** Bild från Payloads Media-collection */
export function PayloadImage({
  resource,
  sizes,
  fill,
  priority,
  className = '',
}: PayloadImageProps) {
  // Ett id i stället för ett objekt betyder att relationen inte populerats (för lågt depth)
  if (!resource || typeof resource === 'number' || !resource.url) return null

  if (fill) {
    const hasFocalPoint = resource.focalX != null && resource.focalY != null
    return (
      <Image
        src={resource.url}
        alt={resource.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover ${className}`}
        style={
          hasFocalPoint ? { objectPosition: `${resource.focalX}% ${resource.focalY}%` } : undefined
        }
      />
    )
  }

  return (
    <Image
      src={resource.url}
      alt={resource.alt}
      width={resource.width ?? 1600}
      height={resource.height ?? 1200}
      sizes={sizes}
      priority={priority}
      className={className}
    />
  )
}
