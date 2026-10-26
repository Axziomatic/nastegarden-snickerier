import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { siteName } from '@/lib/seo'

// Delningsbild för sidor utan egen bild: /next/og?title=Virket
// Typsnittet ligger i assets/fonts (OFL) – Satori kan inte läsa woff2 eller next/font.

const asset = (path: string) => readFile(join(process.cwd(), path))

export async function GET(request: Request) {
  const title = (new URL(request.url).searchParams.get('title') || siteName).slice(0, 120)

  const [light, medium, monogram] = await Promise.all([
    asset('assets/fonts/cormorant-garamond-latin-300-normal.woff'),
    asset('assets/fonts/cormorant-garamond-latin-500-normal.woff'),
    asset('public/brand/monogram.png'),
  ])

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '72px 80px',
        background: '#111111',
        color: '#FBFAF7',
        fontFamily: 'Cormorant',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- Satori renderar bara <img> */}
        <img
          src={`data:image/png;base64,${monogram.toString('base64')}`}
          width={57}
          height={60}
          alt=""
        />
        <div style={{ fontSize: 28, fontWeight: 500, letterSpacing: 8, color: '#AC8B61' }}>
          NÄSTEGÅRDEN SNICKERIER
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          fontSize: title.length > 40 ? 76 : 100,
          fontWeight: 300,
          lineHeight: 1.05,
          maxWidth: 1000,
        }}
      >
        {title}
      </div>
      <div style={{ width: 120, height: 2, background: '#AC8B61' }} />
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Cormorant', data: light, weight: 300, style: 'normal' },
        { name: 'Cormorant', data: medium, weight: 500, style: 'normal' },
      ],
      headers: { 'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800' },
    },
  )
}
