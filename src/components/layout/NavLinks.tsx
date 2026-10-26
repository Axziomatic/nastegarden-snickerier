'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { isActive, mainNav } from '@/lib/navigation'

export function NavLinks() {
  const pathname = usePathname()

  return (
    <ul className="flex items-center gap-8">
      {mainNav.map((item) => {
        const active = isActive(pathname, item.href)

        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? 'page' : undefined}
              className={`text-xs font-bold uppercase tracking-eyebrow transition-colors ${
                active ? 'text-brass' : 'text-cream/80 hover:text-cream'
              }`}
            >
              {item.label}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
