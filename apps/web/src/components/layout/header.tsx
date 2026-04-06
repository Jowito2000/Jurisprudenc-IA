'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { cn } from '@/lib/utils/cn'
import { MobileNav } from './mobile-nav'

const NAV_ITEMS = [
  { href: '/buscar', label: 'Buscar' },
  { href: '/asistente', label: 'Asistente' },
  { href: '/explorar', label: 'Explorar' },
]

export function Header() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-neutral-200 no-print">
      <div className="container-app">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-1 no-underline group">
            <span className="text-xl font-bold text-primary-700 tracking-tight">
              justic
            </span>
            <span className="text-xl font-bold text-accent-500 tracking-tight">
              IA
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Navegacion principal">
            {NAV_ITEMS.map(item => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'px-4 py-2 text-sm font-medium rounded-lg transition-colors no-underline',
                  pathname === item.href || pathname?.startsWith(item.href + '/')
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-neutral-600 hover:text-neutral-800 hover:bg-neutral-50'
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden p-2 text-neutral-600 hover:text-neutral-800 cursor-pointer"
            aria-label="Abrir menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </div>

      <MobileNav
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        items={NAV_ITEMS}
        currentPath={pathname}
      />
    </header>
  )
}
