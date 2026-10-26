import Link from 'next/link'
import type { ComponentProps } from 'react'

const base =
  'inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass disabled:pointer-events-none disabled:opacity-50'

const variants = {
  primary: 'bg-ink text-cream hover:bg-brass-text',
  outline: 'border border-ink text-ink hover:bg-ink hover:text-cream',
  // För mörka bakgrunder och bilder
  light: 'border border-cream text-cream hover:bg-cream hover:text-ink',
}

type Variant = keyof typeof variants

export function buttonClasses(variant: Variant = 'primary', className = '') {
  return `${base} ${variants[variant]} ${className}`
}

type ButtonProps = ComponentProps<'button'> & { variant?: Variant }

export function Button({ variant, className, type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses(variant, className)} {...props} />
}

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: Variant }

export function ButtonLink({ variant, className, ...props }: ButtonLinkProps) {
  return <Link className={buttonClasses(variant, className)} {...props} />
}
