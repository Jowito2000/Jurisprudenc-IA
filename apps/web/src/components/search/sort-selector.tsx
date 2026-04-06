'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { SORT_OPTIONS } from '@justicia/shared'

export function SortSelector() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const current = searchParams.get('sort_by') || 'relevance'

  function handleChange(value: string) {
    const params = new URLSearchParams(searchParams.toString())
    params.set('sort_by', value)
    router.push(`/buscar?${params.toString()}`)
  }

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="sort-by" className="text-sm text-neutral-500 shrink-0">
        Ordenar por:
      </label>
      <select
        id="sort-by"
        value={current}
        onChange={e => handleChange(e.target.value)}
        className="text-sm border border-neutral-300 rounded-lg px-2 py-1.5 bg-white text-neutral-700
          focus:outline-none focus:ring-2 focus:ring-primary-500"
      >
        {SORT_OPTIONS.map(opt => (
          <option key={opt.id} value={opt.id}>{opt.label}</option>
        ))}
      </select>
    </div>
  )
}
