import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import { Button, ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { SectionHeading } from '@/components/ui/SectionHeading'

export const metadata: Metadata = {
  title: 'Stilguide – Nästegården Snickerier',
  robots: { index: false, follow: false },
}

const colors = [
  { name: 'cream', hex: '#FBFAF7', swatch: 'bg-cream', use: 'Sidbakgrund' },
  { name: 'sand', hex: '#E5E0D7', swatch: 'bg-sand', use: 'Sektioner och paneler' },
  { name: 'line', hex: '#D8D2C7', swatch: 'bg-line', use: 'Kanter och avdelare' },
  { name: 'night', hex: '#111111', swatch: 'bg-night', use: 'Navigering, mörka sektioner' },
  { name: 'ink', hex: '#1C1A17', swatch: 'bg-ink', use: 'Rubriker och brödtext' },
  { name: 'ink-soft', hex: '#5C554B', swatch: 'bg-ink-soft', use: 'Ingresser, sekundär text' },
  { name: 'brass', hex: '#AC8B61', swatch: 'bg-brass', use: 'Linjer, ikoner, text på mörkt' },
  {
    name: 'brass-text',
    hex: '#7A5C36',
    swatch: 'bg-brass-text',
    use: 'Etiketter på ljus bakgrund',
  },
]

function Section(props: { label: string; children: ReactNode; className?: string }) {
  return (
    <section className={`border-b border-line py-16 ${props.className ?? ''}`}>
      <Container>
        <p className="mb-10 font-mono text-xs text-ink-soft">{props.label}</p>
        {props.children}
      </Container>
    </section>
  )
}

export default function StyleguidePage() {
  if (process.env.NODE_ENV === 'production') notFound()

  return (
    <>
      <Section label="Färger">
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {colors.map((color) => (
            <div key={color.name}>
              <div className={`aspect-[4/3] border border-line ${color.swatch}`} />
              <p className="mt-3 text-sm font-bold">{color.name}</p>
              <p className="font-mono text-xs text-ink-soft">{color.hex}</p>
              <p className="mt-1 text-sm text-ink-soft">{color.use}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section label="Typografi – Cormorant Garamond + Mulish">
        <div className="space-y-10">
          <h1 className="text-display font-light">Ta hand om det som redan finns.</h1>
          <h2 className="text-title">Beställning</h2>
          <h2 className="text-title italic">Virket</h2>
          <h3 className="text-2xl">Alm, ask och ek</h3>
          <p className="max-w-prose text-lg leading-relaxed text-ink-soft">
            Vi arbetar med tre svenska träslag – alm, ask och ek. Varje trädslag har sin egen
            karaktär, sina unika egenskaper och sin historia.
          </p>
          <p className="max-w-prose leading-relaxed">
            Almen är ett vackert och levande träslag med karaktäristisk ådring och mjuk lyster.
            Tyvärr är den hårt drabbad av almsjukan och blir allt mer sällsynt. Vi tar tillvara på
            almar som fällts på grund av sjukdom eller storm, så att de får ett nytt liv i form av
            unika möbler.
          </p>
          <p className="text-sm text-ink-soft">Liten text: Vi återkommer så snart vi kan.</p>
        </div>
      </Section>

      <Section label="SectionHeading + Eyebrow">
        <div className="grid gap-16 md:grid-cols-2">
          <SectionHeading
            as="h1"
            eyebrow="Varsamt och med respekt"
            title="Ta hand om det som redan finns."
            lead="Gamla hus och byggnadsdetaljer bär på kunskap, material och berättelser som är värda att bevara."
          />
          <SectionHeading
            eyebrow="Hantverket"
            title="Byggt för generationer"
            lead="Varje bord byggs för hand i vår verkstad, från stock till färdig möbel."
            align="center"
          />
        </div>
      </Section>

      <Section label="Knappar">
        <div className="flex flex-wrap items-center gap-4">
          <Button>Skicka förfrågan</Button>
          <ButtonLink href="/styleguide" variant="outline">
            Se våra möbler
          </ButtonLink>
          <Button disabled>Inaktiv</Button>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-4 bg-night p-8">
          <ButtonLink href="/styleguide" variant="light">
            Läs mer
          </ButtonLink>
          <span className="text-xs uppercase tracking-eyebrow text-brass">Beställning</span>
        </div>
      </Section>

      <Section label="Sandpanel (kontrast)" className="bg-sand">
        <div className="max-w-sm">
          <Eyebrow>Din förfrågan</Eyebrow>
          <h2 className="mt-4 text-title">Beställning</h2>
          <p className="mt-6 leading-relaxed text-ink-soft">
            Berätta vad du är ute efter så återkommer vi med förslag, pris och leveranstid.
          </p>
        </div>
      </Section>
    </>
  )
}
