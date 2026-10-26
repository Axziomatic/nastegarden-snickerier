import { RichText as LexicalRichText } from '@payloadcms/richtext-lexical/react'
import type { ComponentProps } from 'react'

type RichTextProps = {
  data: ComponentProps<typeof LexicalRichText>['data'] | null | undefined
  className?: string
}

/** Rich text från Payload, stylad via .rich-text i globals.css */
export function RichText({ data, className = '' }: RichTextProps) {
  if (!data) return null
  return <LexicalRichText data={data} className={`rich-text ${className}`} />
}
