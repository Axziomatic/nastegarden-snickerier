import Image from 'next/image'
import Link from 'next/link'
import { NavIcon } from '@/components/icons/NavIcon'
import { PayloadImage } from '@/components/PayloadImage'
import { Container } from '@/components/ui/Container'
import { mainNav } from '@/lib/navigation'
import { getSettings } from '@/lib/settings'
import type { Page } from '@/payload-types'
import { MobileMenu } from './MobileMenu'

type HomeHeroProps = {
  /** Sidor → Startsida → Hero → Bild */
  image?: Page['hero']['image']
  /** Sidor → Startsida → Hero → Logotyp. Tomt = standardloggan i public/brand. */
  logo?: Page['hero']['logo']
}

const logoClass = 'relative h-auto w-56 sm:w-72'

/** Startsidans header: bakgrundsbild med logotyp och ikonmeny under */
export async function HomeHero({ image, logo }: HomeHeroProps) {
  const { email, phone } = await getSettings()

  return (
    <header>
      <div className="relative flex min-h-[60vh] items-center justify-center overflow-hidden bg-night">
        {image && typeof image === 'object' ? (
          <PayloadImage resource={image} fill priority sizes="100vw" className="opacity-70" />
        ) : (
          // Reserv tills en bild valts i admin. Bara 320 px bred – oskärpan döljer pixlarna.
          <Image
            src="/images/hero-wood.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="scale-105 object-cover opacity-60 blur-sm"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-night/40 via-night/10 to-night/60" />
        {logo && typeof logo === 'object' ? (
          <PayloadImage
            resource={logo}
            sizes="(min-width: 640px) 288px, 224px"
            priority
            className={logoClass}
          />
        ) : (
          <Image
            src="/brand/logo.png"
            alt="Nästegården Snickerier"
            width={320}
            height={192}
            priority
            className={logoClass}
          />
        )}
        <MobileMenu contact={{ email, phone }} className="absolute top-4 right-5 md:hidden" />
      </div>

      <nav aria-label="Huvudmeny" className="hidden border-b border-line md:block">
        <Container>
          <ul className="grid grid-cols-5 divide-x divide-line">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group flex flex-col items-center gap-3 py-6 text-xs font-bold uppercase tracking-eyebrow text-ink transition-colors hover:text-brass-text"
                >
                  <NavIcon
                    name={item.icon}
                    className="h-8 w-8 text-ink-soft transition-colors group-hover:text-brass"
                  />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </nav>
    </header>
  )
}
