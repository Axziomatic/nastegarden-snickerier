import type { ReactNode } from 'react'
import { SiteHeader } from '@/components/layout/SiteHeader'

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        {children}
      </main>
    </>
  )
}
