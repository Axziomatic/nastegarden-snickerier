import type { ComponentProps } from 'react'

const tones = {
  // brass-text klarar kontrastkravet på ljus bakgrund, brass på mörk
  default: 'text-brass-text',
  onDark: 'text-brass',
}

type EyebrowProps = ComponentProps<'p'> & { tone?: keyof typeof tones }

/** Liten versal-etikett ovanför rubriker, t.ex. "VARSAMT OCH MED RESPEKT" */
export function Eyebrow({ tone = 'default', className = '', ...props }: EyebrowProps) {
  return (
    <p
      className={`text-xs font-bold uppercase tracking-eyebrow ${tones[tone]} ${className}`}
      {...props}
    />
  )
}
