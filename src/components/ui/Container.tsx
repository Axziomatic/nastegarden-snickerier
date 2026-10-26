import type { ComponentProps } from 'react'

const sizes = {
  default: 'max-w-6xl',
  narrow: 'max-w-3xl',
}

type ContainerProps = ComponentProps<'div'> & {
  size?: keyof typeof sizes
}

export function Container({ size = 'default', className = '', ...props }: ContainerProps) {
  return <div className={`mx-auto w-full px-5 sm:px-8 ${sizes[size]} ${className}`} {...props} />
}
