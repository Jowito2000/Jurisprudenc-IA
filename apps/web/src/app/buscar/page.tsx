import type { Metadata } from 'next'
import { SearchBar } from '@/components/search/search-bar'
import { AdvancedFilters } from '@/components/search/advanced-filters'
import { SortSelector } from '@/components/search/sort-selector'
import { ResultCard } from '@/components/search/result-card'
import { Pagination } from '@/components/search/pagination'
import { searchService } from '@/lib/services'
import type { SearchQuery } from '@justicia/shared'

export const metadata: Metadata = {
  title: 'Buscar jurisprudencia',
  description: 'Busca resoluciones judiciales espanolas por concepto, tribunal, jurisdiccion, ECLI, ROJ y mas.',
}

export default async function BuscarPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const params = await searchParams
  const toStr = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) || undefined

  const query: SearchQuery = {
    text: toStr(params.q),
    court: toStr(params.court) as SearchQuery['court'],
    jurisdiction: toStr(params.jurisdiction) as SearchQuery['jurisdiction'],
    resolution_type: toStr(params.resolution_type) as SearchQuery['resolution_type'],
    date_from: toStr(params.date_from),
    date_to: toStr(params.date_to),
    ecli: toStr(params.ecli),
    roj: toStr(params.roj),
    ponente: toStr(params.ponente),
    cited_legislation: toStr(params.cited_legislation),
    page: params.page ? Number(params.page) : 1,
    page_size: 10,
    sort_by: (toStr(params.sort_by) as SearchQuery['sort_by']) || 'relevance',
  }

  const hasQuery = Object.entries(query).some(([k, v]) => k !== 'page' && k !== 'page_size' && k !== 'sort_by' && v)
  const results = hasQuery ? await searchService.search(query) : null
  const totalPages = results ? Math.ceil(results.total_count / results.page_size) : 0

  const flatParams: Record<string, string> = {}
  for (const [k, v] of Object.entries(params)) {
    if (v) flatParams[k] = Array.isArray(v) ? v[0] : v
  }

  return (
    <div className="container-app py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-neutral-900 mb-6">Buscar jurisprudencia</h1>

        <SearchBar defaultValue={toStr(params.q) || ''} />

        <div className="mt-6">
          <AdvancedFilters />
        </div>

        {results ? (
          <div>
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-neutral-600" aria-live="polite">
                {results.total_count === 0
                  ? 'No se encontraron resultados'
                  : `${results.total_count} resultado${results.total_count !== 1 ? 's' : ''} encontrado${results.total_count !== 1 ? 's' : ''}`}
              </p>
              {results.total_count > 0 && <SortSelector />}
            </div>

            <div className="space-y-4">
              {results.items.map(item => (
                <ResultCard key={item.document_id} result={item} />
              ))}
            </div>

            {results.total_count === 0 && (
              <div className="text-center py-12">
                <p className="text-neutral-500 mb-2">No hemos encontrado resoluciones para tu busqueda.</p>
                <p className="text-sm text-neutral-400">Prueba con otros terminos o ajusta los filtros de busqueda avanzada.</p>
              </div>
            )}

            <Pagination
              currentPage={results.page}
              totalPages={totalPages}
              baseUrl="/buscar"
              searchParams={flatParams}
            />
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary-50 flex items-center justify-center">
              <svg className="w-8 h-8 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" strokeLinecap="round" />
              </svg>
            </div>
            <h2 className="text-lg font-semibold text-neutral-700 mb-2">Busca jurisprudencia espanola</h2>
            <p className="text-sm text-neutral-500 max-w-md mx-auto">
              Introduce un termino de busqueda o utiliza los filtros avanzados para encontrar resoluciones
              del Tribunal Supremo, Tribunal Constitucional, Audiencias y mas.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
