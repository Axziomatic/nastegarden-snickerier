import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { Container } from '@/components/ui/Container'
import { mainNav } from '@/lib/navigation'
import { cleanTagline } from '@/lib/seo'
import { getSettings, platformLabel } from '@/lib/settings'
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

export async function SiteFooter() {
  const settings = await getSettings()
  const social = settings.social ?? []

  return (
    <footer className="bg-night text-cream">
      <Container className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image src="/brand/stamp.png" alt="" width={240} height={240} className="h-24 w-24" />
          <p className="mt-6 font-serif text-xl">{cleanTagline(settings.tagline)}.</p>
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
          {settings.email && (
            <p>
              <a href={`mailto:${settings.email}`} className={linkClass}>
                {settings.email}
              </a>
            </p>
          )}
          {settings.phone && (
            <p>
              <a href={`tel:${settings.phone.replace(/[\s-]/g, '')}`} className={linkClass}>
                {settings.phone}
              </a>
            </p>
          )}
          {settings.location && <p>{settings.location}</p>}
        </FooterColumn>

        {social.length > 0 && (
          <FooterColumn title="Följ oss">
            <ul className="space-y-2">
              {social.map((item) => (
                <li key={item.id ?? item.url}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {platformLabel(item.platform)}
                  </a>
                </li>
              ))}
            </ul>
          </FooterColumn>
        )}
      </Container>

      <div className="border-t border-cream/10">
        <Container className="flex flex-col gap-2 py-6 text-xs text-cream/60 sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          {settings.orgNumber && <p>Org.nr {settings.orgNumber}</p>}
        </Container>
      </div>
    </footer>
  )
}
