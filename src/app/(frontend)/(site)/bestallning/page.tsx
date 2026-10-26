import type { Metadata } from 'next'
import { Suspense } from 'react'
import { RenderBlocks } from '@/components/blocks/RenderBlocks'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { getFurnitureTypes } from '@/lib/furnitureTypes'
import { pageMetadata } from '@/lib/metadata'
import { getPageBySlug } from '@/lib/pages'
import { getSettings } from '@/lib/settings'
import { getWoodTypes } from '@/lib/woodTypes'
import { InquiryForm } from './InquiryForm'
import { PrefilledInquiryForm } from './PrefilledInquiryForm'

// Introtexten kommer från Sidor → "bestallning", valen från Möbeltyper och Träslag

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageBySlug('bestallning')
  return pageMetadata(page, { slug: 'bestallning', title: 'Beställning' })
}

export default async function BestallningPage() {
  const [page, settings, allFurnitureTypes, allWoodTypes] = await Promise.all([
    getPageBySlug('bestallning'),
    getSettings(),
    getFurnitureTypes(),
    getWoodTypes(),
  ])

  // Bara det formuläret behöver skickas till webbläsaren
  const formProps = {
    furnitureTypes: allFurnitureTypes.map(({ id, name, icon, slug }) => ({ id, name, icon, slug })),
    woodTypes: allWoodTypes.map(({ id, name, slug }) => ({ id, name, slug })),
  }

  return (
    <>
      <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
        <aside className="bg-sand px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <div className="max-w-md lg:sticky lg:top-28 lg:ml-auto">
            <Eyebrow className="mb-4">{page?.hero.eyebrow ?? 'Din förfrågan'}</Eyebrow>
            <h1 className="text-display font-light">{page?.hero.heading ?? 'Beställning'}</h1>
            {page?.hero.lead && (
              <p className="mt-6 leading-relaxed text-ink-soft">{page.hero.lead}</p>
            )}
            {(settings.email || settings.phone) && (
              <ul className="mt-10 space-y-2 text-sm">
                {settings.email && (
                  <li>
                    <span className="text-ink-soft">E-post: </span>
                    <a href={`mailto:${settings.email}`} className="underline underline-offset-4">
                      {settings.email}
                    </a>
                  </li>
                )}
                {settings.phone && (
                  <li>
                    <span className="text-ink-soft">Telefon: </span>
                    <a
                      href={`tel:${settings.phone.replace(/[\s-]/g, '')}`}
                      className="underline underline-offset-4"
                    >
                      {settings.phone}
                    </a>
                  </li>
                )}
              </ul>
            )}
          </div>
        </aside>

        <div className="px-5 py-16 sm:px-8 lg:px-16 lg:py-24">
          <div className="max-w-2xl">
            {/* Formuläret utan förval finns i den förrenderade HTML:en; förvalet från
                adressen läses i webbläsaren */}
            <Suspense fallback={<InquiryForm {...formProps} />}>
              <PrefilledInquiryForm {...formProps} />
            </Suspense>
          </div>
        </div>
      </div>

      <RenderBlocks blocks={page?.layout} />
    </>
  )
}
