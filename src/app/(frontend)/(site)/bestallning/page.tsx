import type { Metadata } from 'next'
import { PagePlaceholder } from '@/components/layout/PagePlaceholder'

export const metadata: Metadata = { title: 'Beställning' }

export default function Page() {
  return <PagePlaceholder eyebrow="Din förfrågan" title="Beställning" step={9} />
}
