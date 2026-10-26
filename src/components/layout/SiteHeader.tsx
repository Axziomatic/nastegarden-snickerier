import { Container } from '@/components/ui/Container'
import { BrandLink } from './BrandLink'
import { MobileMenu } from './MobileMenu'
import { NavLinks } from './NavLinks'

/** Smal mörk list för undersidor */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-night">
      <Container className="flex h-16 items-center justify-between">
        <BrandLink />
        <nav aria-label="Huvudmeny" className="hidden lg:block">
          <NavLinks />
        </nav>
        <MobileMenu className="lg:hidden" />
      </Container>
    </header>
  )
}
