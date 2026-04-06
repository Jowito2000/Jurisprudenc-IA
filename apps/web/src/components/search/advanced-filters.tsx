'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { COURT_LEVELS, JURISDICTION_ORDERS, RESOLUTION_TYPES } from '@justicia/shared'

export function AdvancedFilters() {
  const [open, setOpen] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()

  function handleChange(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString())
    if (value) {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    params.set('page', '1')
    router.push(`/buscar?${params.toString()}`)
  }

  function clearFilters() {
    const q = searchParams.get('q')
    const params = new URLSearchParams()
    if (q) params.set('q', q)
    router.push(`/buscar?${params.toString()}`)
  }

  const hasFilters = ['court', 'jurisdiction', 'resolution_type', 'date_from', 'date_to', 'ecli', 'roj', 'ponente', 'cited_legislation']
    .some(k => searchParams.has(k))

  return (
    <div className="mb-6">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setOpen(!open)}
          className="text-sm font-medium text-primary-600 hover:text-primary-700 cursor-pointer flex items-center gap-1"
        >
          <svg className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
            <path d="M19 9l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Busqueda avanzada
        </button>
        {hasFilters && (
          <button
            onClick={clearFilters}
            className="text-xs text-neutral-500 hover:text-neutral-700 cursor-pointer"
          >
            Limpiar filtros
          </button>
        )}
      </div>

      {open && (
        <div className="mt-4 p-5 bg-white rounded-xl border border-neutral-200 shadow-card animate-slide-up">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Select
              label="Tribunal"
              options={COURT_LEVELS.map(c => ({ value: c.id, label: c.name }))}
              placeholder="Todos"
              value={searchParams.get('court') || ''}
              onChange={e => handleChange('court', e.target.value)}
            />
            <Select
              label="Jurisdiccion"
              options={JURISDICTION_ORDERS.map(j => ({ value: j.id, label: j.label }))}
              placeholder="Todas"
              value={searchParams.get('jurisdiction') || ''}
              onChange={e => handleChange('jurisdiction', e.target.value)}
            />
            <Select
              label="Tipo de resolucion"
              options={RESOLUTION_TYPES.map(r => ({ value: r.id, label: r.label }))}
              placeholder="Todos"
              value={searchParams.get('resolution_type') || ''}
              onChange={e => handleChange('resolution_type', e.target.value)}
            />
            <Input
              label="Fecha desde"
              type="date"
              value={searchParams.get('date_from') || ''}
              onChange={e => handleChange('date_from', e.target.value)}
            />
            <Input
              label="Fecha hasta"
              type="date"
              value={searchParams.get('date_to') || ''}
              onChange={e => handleChange('date_to', e.target.value)}
            />
            <Input
              label="Ponente"
              placeholder="Nombre del ponente"
              value={searchParams.get('ponente') || ''}
              onChange={e => handleChange('ponente', e.target.value)}
            />
            <Input
              label="ECLI"
              placeholder="ECLI:ES:TS:2024:..."
              value={searchParams.get('ecli') || ''}
              onChange={e => handleChange('ecli', e.target.value)}
            />
            <Input
              label="ROJ"
              placeholder="STS 1234/2024"
              value={searchParams.get('roj') || ''}
              onChange={e => handleChange('roj', e.target.value)}
            />
            <Input
              label="Legislacion citada"
              placeholder="Art. 1303 CC"
              value={searchParams.get('cited_legislation') || ''}
              onChange={e => handleChange('cited_legislation', e.target.value)}
            />
          </div>
          <div className="flex justify-end mt-4">
            <Button variant="secondary" size="sm" onClick={clearFilters}>
              Limpiar
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
