import type { ComponentProps } from 'react'

/** Liten versal-etikett ovanför rubriker, t.ex. "VARSAMT OCH MED RESPEKT" */
export function Eyebrow({ className = '', ...props }: ComponentProps<'p'>) {
  return (
    <p
      className={`text-xs font-bold uppercase tracking-eyebrow text-brass-text ${className}`}
      {...props}
    />
  )
}
