import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { Container } from '@/components/ui/Container'
import { mainNav } from '@/lib/navigation'
import { site } from '@/lib/site'

function FooterColumn(props: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="font-sans text-xs font-bold uppercase tracking-eyebrow text-brass">
        {props.title}
      </h2>
      <div className="mt-5 space-y-2 text-sm text-cream/80">{props.children}</div>
    </div>
  )
}

const linkClass = 'transition-colors hover:text-cream'

export function SiteFooter() {
  return (
    <footer className="bg-night text-cream">
      <Container className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image src="/brand/stamp.png" alt="" width={240} height={240} className="h-24 w-24" />
          <p className="mt-6 font-serif text-xl">{site.tagline}</p>
        </div>

        <FooterColumn title="Meny">
          <ul className="space-y-2">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </FooterColumn>

        <FooterColumn title="Kontakt">
          <p>
            <a href={`mailto:${site.email}`} className={linkClass}>
              {site.email}
            </a>
          </p>
          <p>
            <a href={`tel:${site.phone.replace(/[\s-]/g, '')}`} className={linkClass}>
              {site.phone}
            </a>
          </p>
          <p>{site.location}</p>
        </FooterColumn>

        <FooterColumn title="Följ oss">
          <ul className="space-y-2">
            {site.social.map((item) => (
              <li key={item.href}>
                <a href={item.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </FooterColumn>
      </Container>

      <div className="border-t border-cream/10">
        <Container className="flex flex-col gap-2 py-6 text-xs text-cream/60 sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <p>Org.nr {site.orgNumber}</p>
        </Container>
      </div>
    </footer>
  )
}
