'use client'

import { useState, type ReactNode } from 'react'

type FilterOption = { id: number; name: string }

type ProjectGalleryProps = {
  filters: FilterOption[]
  /** Ett färdigrenderat kort per möbel, med möbeltypens id */
  items: { id: number; furnitureTypeId: number | null; card: ReactNode }[]
}

/**
 * Filtrerar galleriet på möbeltyp i webbläsaren. Korten renderas på servern,
 * så sidan kan förrenderas och fungerar även utan JavaScript (då visas allt).
 */
export function ProjectGallery({ filters, items }: ProjectGalleryProps) {
  const [active, setActive] = useState<number | null>(null)
  const visible = active === null ? items : items.filter((item) => item.furnitureTypeId === active)

  const filterButton = (id: number | null, label: string) => (
    <button
      key={id ?? 'all'}
      type="button"
      onClick={() => setActive(id)}
      aria-pressed={active === id}
      className={`border px-4 py-2 text-xs font-bold uppercase tracking-eyebrow transition-colors ${
        active === id
          ? 'border-ink bg-ink text-cream'
          : 'border-line text-ink-soft hover:border-ink hover:text-ink'
      }`}
    >
      {label}
    </button>
  )

  return (
    <>
      {filters.length > 1 && (
        <div role="group" aria-label="Filtrera på möbeltyp" className="mb-12 flex flex-wrap gap-2">
          {filterButton(null, 'Alla')}
          {filters.map((filter) => filterButton(filter.id, filter.name))}
        </div>
      )}
      <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item) => (
          <li key={item.id}>{item.card}</li>
        ))}
      </ul>
    </>
  )
}
