import type { NavIconName } from '@/components/icons/NavIcon'

export type NavItem = {
  label: string
  href: string
  icon: NavIconName
}

export const mainNav: NavItem[] = [
  { label: 'Möbler', href: '/mobler', icon: 'table' },
  { label: 'Virket', href: '/virket', icon: 'rings' },
  { label: 'Hantverket', href: '/hantverket', icon: 'plane' },
  { label: 'Byggnadsvård', href: '/byggnadsvard', icon: 'house' },
  { label: 'Beställning', href: '/bestallning', icon: 'letter' },
]

export function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`)
}
