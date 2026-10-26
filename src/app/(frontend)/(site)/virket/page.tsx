import type { Metadata } from 'next'
import { PagePlaceholder } from '@/components/layout/PagePlaceholder'

export const metadata: Metadata = { title: 'Virket' }

export default function Page() {
  return <PagePlaceholder eyebrow="Alm, ask och ek" title="Virket" step={7} />
}
