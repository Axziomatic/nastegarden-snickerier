import { serverURL } from '@/lib/preview'
import { cleanTagline, siteName } from '@/lib/seo'
import { getSettings } from '@/lib/settings'

/**
 * Företagsinformation för Google (schema.org LocalBusiness) – hjälper vid lokala
 * sökningar. Uppgifterna kommer från Inställningar i admin.
 */
export async function LocalBusinessJsonLd() {
  const settings = await getSettings()
  const hasAddress = settings.streetAddress || settings.postalCode || settings.location

  const data = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: siteName,
    description: `${cleanTagline(settings.tagline)}.`,
    url: serverURL,
    logo: `${serverURL}/brand/logo.png`,
    image: `${serverURL}/brand/stamp.png`,
    email: settings.email || undefined,
    telephone: settings.phone || undefined,
    address: hasAddress
      ? {
          '@type': 'PostalAddress',
          streetAddress: settings.streetAddress || undefined,
          postalCode: settings.postalCode || undefined,
          addressLocality: settings.location || undefined,
          addressCountry: 'SE',
        }
      : undefined,
    sameAs: settings.social?.map((account) => account.url),
  }

  return (
    <script
      type="application/ld+json"
      // < escapas så att innehåll från admin inte kan avsluta script-taggen
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}
