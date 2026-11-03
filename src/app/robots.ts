import type { MetadataRoute } from 'next'
import { serverURL } from '@/lib/preview'

export default function robots(): MetadataRoute.Robots {
  // Sökmotorer släpps in först när sajten ligger på sin riktiga domän (ALLOW_INDEXING=true).
  // Railways egen adress (*.up.railway.app) och lokala byggen ska inte hamna i Google.
  if (process.env.ALLOW_INDEXING !== 'true') {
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
