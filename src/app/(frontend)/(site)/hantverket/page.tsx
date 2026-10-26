import type { Metadata } from 'next'
import { PagePlaceholder } from '@/components/layout/PagePlaceholder'

export const metadata: Metadata = { title: 'Hantverket' }

export default function Page() {
  return <PagePlaceholder eyebrow="Verkstaden" title="Hantverket" step={6} />
}
