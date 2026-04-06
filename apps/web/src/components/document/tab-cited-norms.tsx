import Link from 'next/link'
import type { Resolution, ResolutionEnrichment } from '@justicia/shared'
import { Badge } from '@/components/ui/badge'

interface TabCitedNormsProps {
  resolution: Resolution
  enrichment?: ResolutionEnrichment
}

export function TabCitedNorms({ resolution, enrichment }: TabCitedNormsProps) {
  return (
    <div className="py-6 space-y-8">
      <section>
        <h3 className="text-sm font-semibold text-neutral-900 uppercase tracking-wider mb-4">
          Normas citadas
        </h3>
        {resolution.legal_provisions_cited.length > 0 ? (
          <ul className="space-y-2">
            {resolution.legal_provisions_cited.map((provision, i) => (
              <li
                key={i}
                className="flex items-center gap-3 p-3 bg-neutral-50 rounded-lg"
              >
                <svg className="w-4 h-4 text-primary-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="text-sm text-neutral-700">{provision}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-neutral-500">No se han identificado normas citadas.</p>
        )}
      </section>

      {enrichment?.cited_provisions && enrichment.cited_provisions.length > 0 && (
        <section>
          <h3 className="text-sm font-semibold text-neutral-900 uppercase tracking-wider mb-4">
            Disposiciones citadas (detalle)
          </h3>
          <div className="space-y-2">
            {enrichment.cited_provisions.map((prov, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-neutral-50 rounded-lg">
                <div>
                  <span className="text-sm font-medium text-neutral-800">{prov.article}</span>
                  <span className="text-sm text-neutral-500 ml-2">{prov.norm_name}</span>
                </div>
                {prov.boe_url && (
                  <a href={prov.boe_url} target="_blank" rel="noopener noreferrer" className="text-xs text-primary-600 hover:text-primary-700">
                    Ver en BOE ↗
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {enrichment?.cited_jurisprudence && enrichment.cited_jurisprudence.length > 0 && (
        <section>
          <h3 className="text-sm font-semibold text-neutral-900 uppercase tracking-wider mb-4">
            Jurisprudencia citada
          </h3>
          <div className="space-y-3">
            {enrichment.cited_jurisprudence.map((cit, i) => (
              <div key={i} className="p-4 bg-white border border-neutral-200 rounded-xl">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="primary">{cit.court}</Badge>
                      <span className="text-xs text-neutral-500">{cit.date}</span>
                    </div>
                    <p className="text-sm text-neutral-700">{cit.summary}</p>
                    {cit.ecli && (
                      <p className="text-xs text-neutral-400 mt-1">{cit.ecli}</p>
                    )}
                  </div>
                  {cit.document_id && (
                    <Link
                      href={`/resolucion/${cit.document_id}`}
                      className="text-xs text-primary-600 hover:text-primary-700 no-underline shrink-0"
                    >
                      Ver →
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
