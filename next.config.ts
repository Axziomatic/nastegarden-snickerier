import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

const nextConfig: NextConfig = {
  images: {
    localPatterns: [
      {
        pathname: '/api/media/file/**',
      },
      { pathname: '/brand/**' },
      { pathname: '/images/**' },
    ],
  },
  experimental: {
    // Beställningsformulärets bilaga (max 4 MB) + övriga fält. Vercel tar emot max 4,5 MB.
    serverActions: { bodySizeLimit: '4.5mb' },
    // Appen har två root-layouts (sajten och admin), så adresser som ingen route
    // matchar behöver en egen 404-sida: src/app/global-not-found.tsx
    globalNotFound: true,
  },
  // Delningsbilden läser typsnitt och monogram från disk – se till att de följer med vid deploy
  outputFileTracingIncludes: {
    '/next/og': ['./assets/fonts/*.woff', './public/brand/monogram.png'],
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
  turbopack: {
    root: path.resolve(dirname),
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
