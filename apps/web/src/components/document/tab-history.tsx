import Link from 'next/link'
import type { Resolution, ResolutionEnrichment, ResolutionSummary } from '@justicia/shared'
import { Badge } from '@/components/ui/badge'
import { formatDate } from '@/lib/utils/format-date'
import { getCourtAbbreviation, getResolutionTypeLabel } from '@justicia/shared'

interface TabHistoryProps {
  resolution: Resolution
  enrichment?: ResolutionEnrichment
  related: ResolutionSummary[]
}

export function TabHistory({ resolution, enrichment, related }: TabHistoryProps) {
  const relationships = enrichment?.resolution_relationships || []

  return (
    <div className="py-6 space-y-8">
      {relationships.length > 0 && (
        <section>
          <h3 className="text-sm font-semibold text-neutral-900 uppercase tracking-wider mb-4">
            Historial procesal
          </h3>
          <div className="relative pl-6 border-l-2 border-primary-200 space-y-4">
            {relationships.map((rel, i) => (
              <div key={i} className="relative">
                <div className="absolute -left-[1.6rem] w-3 h-3 rounded-full bg-primary-500 border-2 border-white" />
                <div className="bg-neutral-50 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="outline">{rel.relationship_type}</Badge>
                  </div>
                  {rel.description && (
                    <p className="text-sm text-neutral-600">{rel.description}</p>
                  )}
                  <Link
                    href={`/resolucion/${rel.related_document_id}`}
                    className="text-xs text-primary-600 hover:text-primary-700 no-underline"
                  >
                    Ver resolucion →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section>
        <h3 className="text-sm font-semibold text-neutral-900 uppercase tracking-wider mb-4">
          Resoluciones relacionadas
        </h3>
        {related.length > 0 ? (
          <div className="space-y-3">
            {related.map(r => (
              <Link
                key={r.document_id}
                href={`/resolucion/${r.document_id}`}
                className="block p-4 bg-white border border-neutral-200 rounded-xl hover:shadow-card transition-shadow no-underline"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-primary-700">
                      {getResolutionTypeLabel(r.resolution_type)} {r.roj}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="primary">{getCourtAbbreviation(r.court_level)}</Badge>
                      <span className="text-xs text-neutral-500">{formatDate(r.resolution_date)}</span>
                    </div>
                    <p className="text-xs text-neutral-600 mt-2 line-clamp-2">{r.summary_official}</p>
                  </div>
                  <span className="text-primary-500 shrink-0">→</span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-sm text-neutral-500">No se han encontrado resoluciones relacionadas.</p>
        )}
      </section>
    </div>
  )
}
