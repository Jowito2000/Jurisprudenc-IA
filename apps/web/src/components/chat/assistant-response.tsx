import Link from 'next/link'
import type { ChatResponse } from '@justicia/shared'
import { Badge } from '@/components/ui/badge'
import { ConfidenceIndicator } from './confidence-indicator'

interface AssistantResponseProps {
  response: ChatResponse
}

export function AssistantResponse({ response }: AssistantResponseProps) {
  return (
    <div className="bg-white border border-neutral-200 rounded-xl shadow-card p-5 space-y-5 animate-fade-in">
      {/* Brief answer */}
      <div>
        <p className="text-sm text-neutral-800 leading-relaxed">{response.brief_answer}</p>
      </div>

      {/* Legal criteria */}
      {response.legal_criteria.length > 0 && (
        <div>
          <h4 className="text-xs font-semibold text-neutral-900 uppercase tracking-wider mb-2">
            Criterio juridico
          </h4>
          <ul className="space-y-1.5">
            {response.legal_criteria.map((criterion, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-neutral-700">
                <span className="text-primary-500 mt-0.5 shrink-0">•</span>
                {criterion}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Cited resolutions */}
      {response.cited_resolutions.length > 0 && (
        <div>
          <h4 className="text-xs font-semibold text-neutral-900 uppercase tracking-wider mb-2">
            Resoluciones citadas
          </h4>
          <div className="space-y-2">
            {response.cited_resolutions.map(res => (
              <Link
                key={res.document_id}
                href={`/resolucion/${res.document_id}`}
                className="block p-3 bg-primary-50 border border-primary-100 rounded-lg hover:bg-primary-100 transition-colors no-underline"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-medium text-primary-800">{res.title}</p>
                    <p className="text-xs text-primary-600 mt-0.5">{res.court} · {res.date}</p>
                    {res.relevant_excerpt && (
                      <p className="text-xs text-neutral-600 mt-2 italic line-clamp-2">
                        &ldquo;{res.relevant_excerpt}&rdquo;
                      </p>
                    )}
                  </div>
                  <span className="text-primary-500 shrink-0">→</span>
                </div>
                <p className="text-xs text-neutral-400 mt-1 font-mono">{res.ecli}</p>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Relevant fragments */}
      {response.relevant_fragments.length > 0 && (
        <div>
          <h4 className="text-xs font-semibold text-neutral-900 uppercase tracking-wider mb-2">
            Fragmentos relevantes
          </h4>
          <div className="space-y-2">
            {response.relevant_fragments.map((frag, i) => (
              <blockquote key={i} className="border-l-3 border-primary-300 pl-3 py-1">
                <p className="text-xs text-neutral-700 italic">&ldquo;{frag.text}&rdquo;</p>
                <cite className="text-xs text-neutral-500 not-italic mt-1 block">
                  — {frag.source_title} ({frag.source_ecli})
                </cite>
              </blockquote>
            ))}
          </div>
        </div>
      )}

      {/* Confidence + disclaimer */}
      <div className="flex items-center justify-between pt-3 border-t border-neutral-100">
        <ConfidenceIndicator level={response.confidence_level} />
        <Badge variant="warning">Generado por IA</Badge>
      </div>

      <div className="bg-neutral-50 rounded-lg p-3">
        <p className="text-xs text-neutral-500">{response.disclaimer}</p>
      </div>
    </div>
  )
}
