'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useRef } from 'react'
import { isActive, mainNav } from '@/lib/navigation'
import { BrandLink } from './BrandLink'

type MobileMenuProps = {
  contact: { email?: string | null; phone?: string | null }
  className?: string
}

// <dialog> med showModal() ger fokusfälla, Esc-stängning och inert bakgrund
export function MobileMenu({ contact, className = '' }: MobileMenuProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const pathname = usePathname()
  const close = () => dialog.current?.close()

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-haspopup="dialog"
        className={`-mr-2 p-2 text-cream ${className}`}
      >
        <span className="sr-only">Öppna meny</span>
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
        >
          <path d="M3 7h18M3 12h18M3 17h18" />
        </svg>
      </button>

      <dialog
        ref={dialog}
        aria-label="Meny"
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-night p-0 text-cream"
      >
        <div className="flex h-full flex-col px-5 py-4 sm:px-8">
          <div className="flex h-8 items-center justify-between">
            <BrandLink onClick={close} />
            <button type="button" onClick={close} className="-mr-2 p-2">
              <span className="sr-only">Stäng meny</span>
              <svg
                viewBox="0 0 24 24"
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <nav aria-label="Huvudmeny" className="mt-16">
            <ul className="space-y-6">
              {mainNav.map((item) => {
                const active = isActive(pathname, item.href)

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={active ? 'page' : undefined}
                      className={`font-serif text-4xl ${active ? 'text-brass' : 'text-cream'}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="mt-auto space-y-1 pb-4 text-sm text-cream/70">
            {contact.email && <p>{contact.email}</p>}
            {contact.phone && <p>{contact.phone}</p>}
          </div>
        </div>
      </dialog>
    </>
  )
}
