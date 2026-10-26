import Image from 'next/image'
import Link from 'next/link'
import { NavIcon } from '@/components/icons/NavIcon'
import { Container } from '@/components/ui/Container'
import { mainNav } from '@/lib/navigation'
import { getSettings } from '@/lib/settings'
import { MobileMenu } from './MobileMenu'

/** Startsidans header: träbild med logotyp och ikonmeny under */
export async function HomeHero() {
  const { email, phone } = await getSettings()

  return (
    <header>
      <div className="relative flex min-h-[60vh] items-center justify-center overflow-hidden bg-night">
        {/* Nuvarande bild är bara 320 px bred – oskärpan döljer pixlarna tills
            ägaren levererar en högupplöst version */}
        <Image
          src="/images/hero-wood.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="scale-105 object-cover opacity-60 blur-sm"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-night/40 via-night/10 to-night/60" />
        <Image
          src="/brand/logo.png"
          alt="Nästegården Snickerier"
          width={320}
          height={192}
          priority
          className="relative h-auto w-56 sm:w-72"
        />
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
