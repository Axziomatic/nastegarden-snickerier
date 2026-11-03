import Image from 'next/image'
import Link from 'next/link'

type BrandLinkProps = {
  onClick?: () => void
}

/** NS-monogram + namn, länkar till startsidan. För mörk bakgrund. */
export function BrandLink({ onClick }: BrandLinkProps) {
  return (
    <Link href="/" onClick={onClick} className="flex items-center gap-3">
      <Image src="/brand/monogram.png" alt="" width={104} height={110} className="h-9 w-auto" />
      <span className="font-serif text-2xl leading-none text-cream">Nästegården</span>
      <span className="sr-only">Snickerier – till startsidan</span>
    </Link>
  )
}
