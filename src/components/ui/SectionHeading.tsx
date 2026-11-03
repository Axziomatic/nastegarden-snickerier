import type { ReactNode } from 'react'
import { Eyebrow } from './Eyebrow'

const sizes = {
  display: 'text-display font-light',
  title: 'text-title',
}

type SectionHeadingProps = {
  title: ReactNode
  eyebrow?: string
  lead?: ReactNode
  as?: 'h1' | 'h2' | 'h3'
  size?: keyof typeof sizes
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({
  title,
  eyebrow,
  lead,
  as: Heading = 'h2',
  size = Heading === 'h1' ? 'display' : 'title',
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center items-center' : 'items-start'

  return (
    <div className={`flex flex-col ${alignment} ${className}`}>
      {eyebrow && <Eyebrow className="mb-4">{eyebrow}</Eyebrow>}
      <Heading className={sizes[size]}>{title}</Heading>
      {lead && <p className="mt-6 max-w-prose text-lg leading-relaxed text-ink-soft">{lead}</p>}
    </div>
  )
}
