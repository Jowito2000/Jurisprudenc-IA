'use client'

import Link from 'next/link'
import { useEffect } from 'react'
import { cn } from '@/lib/utils/cn'

interface NavItem {
  href: string
  label: string
}

interface MobileNavProps {
  open: boolean
  onClose: () => void
  items: NavItem[]
  currentPath: string | null
}

export function MobileNav({ open, onClose, items, currentPath }: MobileNavProps) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <nav
        className="absolute right-0 top-0 bottom-0 w-72 bg-white shadow-overlay animate-slide-down p-6 flex flex-col"
        aria-label="Navegacion movil"
      >
        <div className="flex justify-end mb-6">
          <button
            onClick={onClose}
            className="p-2 text-neutral-500 hover:text-neutral-700 cursor-pointer"
            aria-label="Cerrar menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="flex flex-col gap-1">
          {items.map(item => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                'px-4 py-3 text-base font-medium rounded-lg transition-colors no-underline',
                currentPath === item.href || currentPath?.startsWith(item.href + '/')
                  ? 'bg-primary-50 text-primary-700'
                  : 'text-neutral-600 hover:text-neutral-800 hover:bg-neutral-50'
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="mt-auto pt-6 border-t border-neutral-200">
          <p className="text-xs text-neutral-500 leading-relaxed">
            justicIA no sustituye el asesoramiento juridico profesional.
          </p>
        </div>
      </nav>
    </div>
  )
}
