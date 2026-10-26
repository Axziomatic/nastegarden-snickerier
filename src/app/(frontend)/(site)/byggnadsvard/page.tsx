import type { Metadata } from 'next'
import { PagePlaceholder } from '@/components/layout/PagePlaceholder'

export const metadata: Metadata = { title: 'Byggnadsvård' }

export default function Page() {
  return <PagePlaceholder eyebrow="Varsamt och med respekt" title="Byggnadsvård" step={6} />
}
