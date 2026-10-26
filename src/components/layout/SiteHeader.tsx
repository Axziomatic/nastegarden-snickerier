import { Container } from '@/components/ui/Container'
import { getSettings } from '@/lib/settings'
import { BrandLink } from './BrandLink'
import { MobileMenu } from './MobileMenu'
import { NavLinks } from './NavLinks'

/** Smal mörk list för undersidor */
export async function SiteHeader() {
  const { email, phone } = await getSettings()

  return (
    <header className="sticky top-0 z-40 bg-night">
      <Container className="flex h-16 items-center justify-between">
        <BrandLink />
        <nav aria-label="Huvudmeny" className="hidden lg:block">
          <NavLinks />
        </nav>
        <MobileMenu contact={{ email, phone }} className="lg:hidden" />
      </Container>
    </header>
  )
}
