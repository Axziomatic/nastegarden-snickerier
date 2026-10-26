import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 p-8 text-center">
      <h1 className="text-4xl font-semibold">Nästegården Snickerier</h1>
      <p className="text-lg opacity-70">Sajten är under uppbyggnad.</p>
      <Link href="/admin" className="underline underline-offset-4">
        Till admin
      </Link>
    </div>
  )
}
