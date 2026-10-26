import type { MetadataRoute } from 'next'
import { serverURL } from '@/lib/preview'

export default function robots(): MetadataRoute.Robots {
  // Förhandsversioner på Vercel ska aldrig hamna i Google
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production') {
    return { rules: { userAgent: '*', disallow: '/' } }
  }

  return {
    rules: {
      userAgent: '*',
      // Bilderna ligger under /api men ska kunna visas i bildsök och delningar
      allow: ['/', '/api/media/file/', '/next/og'],
      disallow: ['/admin', '/api/', '/next/', '/styleguide'],
    },
    sitemap: `${serverURL}/sitemap.xml`,
  }
}
