import type { Metadata } from 'next'
import { PagePlaceholder } from '@/components/layout/PagePlaceholder'

export const metadata: Metadata = { title: 'Möbler' }

export default function Page() {
  return <PagePlaceholder eyebrow="Portfolio" title="Möbler" step={8} />
}
