import type { ResolutionEnrichment } from '@justicia/shared'
import { Badge } from '@/components/ui/badge'

interface TabSummaryProps {
  enrichment?: ResolutionEnrichment
}

export function TabSummary({ enrichment }: TabSummaryProps) {
  if (!enrichment) {
    return (
      <div className="py-8 text-center text-neutral-500">
        <p>No hay resumen disponible para esta resolucion.</p>
      </div>
    )
  }

  return (
    <div className="py-6 space-y-6">
      <div className="flex items-center gap-2 mb-4">
        <Badge variant="warning">Generado por IA</Badge>
        <span className="text-xs text-neutral-500">Resumen automatico - verifique con el texto original</span>
      </div>

      <section className="bg-neutral-50 rounded-xl p-5">
        <h3 className="text-sm font-semibold text-neutral-900 uppercase tracking-wider mb-3">Hechos</h3>
        <p className="text-sm text-neutral-700 leading-relaxed">{enrichment.extracted_facts}</p>
      </section>

      <section className="bg-neutral-50 rounded-xl p-5">
        <h3 className="text-sm font-semibold text-neutral-900 uppercase tracking-wider mb-3">Ratio Decidendi</h3>
        <p className="text-sm text-neutral-700 leading-relaxed">{enrichment.ratio_decidendi}</p>
      </section>

      <section className="bg-primary-50 rounded-xl p-5 border border-primary-100">
        <h3 className="text-sm font-semibold text-primary-900 uppercase tracking-wider mb-3">Fallo</h3>
        <p className="text-sm text-primary-800 leading-relaxed font-medium">{enrichment.ruling}</p>
      </section>

      {enrichment.normalized_topics.length > 0 && (
        <section>
          <h3 className="text-sm font-semibold text-neutral-900 uppercase tracking-wider mb-3">Temas</h3>
          <div className="flex flex-wrap gap-2">
            {enrichment.normalized_topics.map(topic => (
              <Badge key={topic} variant="outline">{topic}</Badge>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
