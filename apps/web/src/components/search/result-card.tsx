import Link from 'next/link'
import type { ResolutionSummary } from '@justicia/shared'
import { getCourtAbbreviation, getJurisdictionLabel, getResolutionTypeLabel } from '@justicia/shared'
import { Badge } from '@/components/ui/badge'
import { formatDate } from '@/lib/utils/format-date'

interface ResultCardProps {
  result: ResolutionSummary
  compact?: boolean
}

export function ResultCard({ result, compact = false }: ResultCardProps) {
  const title = `${getResolutionTypeLabel(result.resolution_type)} ${result.roj}`

  return (
    <article className="bg-white rounded-xl border border-neutral-200 shadow-card hover:shadow-elevated transition-shadow p-5">
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <Link
            href={`/resolucion/${result.document_id}`}
            className="text-base font-semibold text-primary-700 hover:text-primary-800 no-underline leading-tight"
          >
            {title}
          </Link>
          <time className="text-sm text-neutral-500 shrink-0" dateTime={result.resolution_date}>
            {formatDate(result.resolution_date)}
          </time>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <Badge variant="primary">{getCourtAbbreviation(result.court_level)}</Badge>
          <Badge variant="accent">{getJurisdictionLabel(result.jurisdiction_order)}</Badge>
          {result.chamber && <Badge variant="outline">{result.chamber}</Badge>}
        </div>

        <p className="text-sm text-neutral-600 leading-relaxed line-clamp-3">
          {result.summary_official}
        </p>

        {!compact && result.highlighted_fragments && result.highlighted_fragments.length > 0 && (
          <div className="space-y-1.5">
            {result.highlighted_fragments.map((frag, i) => (
              <p key={i} className="text-xs text-neutral-500 bg-neutral-50 rounded px-3 py-2 line-clamp-2 italic">
                &ldquo;{frag}&rdquo;
              </p>
            ))}
          </div>
        )}

        {!compact && (
          <div className="flex flex-wrap gap-1.5">
            {result.keywords.slice(0, 4).map(k => (
              <span key={k} className="text-xs text-neutral-500 bg-neutral-100 rounded-full px-2 py-0.5">
                {k}
              </span>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-neutral-100">
          <div className="flex flex-wrap gap-3 text-xs text-neutral-500">
            <span title="ECLI">{result.ecli}</span>
            {result.ponente && <span>Ponente: {result.ponente}</span>}
          </div>
          <Link
            href={`/resolucion/${result.document_id}`}
            className="text-sm font-medium text-primary-600 hover:text-primary-700 no-underline"
          >
            Ver resolucion →
          </Link>
        </div>
      </div>
    </article>
  )
}
