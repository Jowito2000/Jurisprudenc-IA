'use client'

import { useState } from 'react'
import type { Topic, ResolutionSummary } from '@justicia/shared'
import { Badge } from '@/components/ui/badge'
import { ResultCard } from '@/components/search/result-card'
import { cn } from '@/lib/utils/cn'

interface TopicTreeProps {
  topics: Topic[]
}

export function TopicTree({ topics }: TopicTreeProps) {
  const [expanded, setExpanded] = useState<Set<string>>(new Set())
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null)
  const [resolutions, setResolutions] = useState<ResolutionSummary[]>([])
  const [loading, setLoading] = useState(false)

  function toggle(id: string) {
    setExpanded(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  async function selectTopic(id: string) {
    if (selectedTopic === id) {
      setSelectedTopic(null)
      setResolutions([])
      return
    }
    setSelectedTopic(id)
    setLoading(true)
    try {
      const res = await fetch(`/api/topics/${id}/resolutions`)
      const data = await res.json()
      setResolutions(data)
    } catch {
      setResolutions([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      <div className="lg:w-96 shrink-0">
        <div className="space-y-2">
          {topics.map(topic => (
            <div key={topic.id} className="bg-white rounded-xl border border-neutral-200 shadow-card overflow-hidden">
              <button
                onClick={() => toggle(topic.id)}
                className="w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer hover:bg-neutral-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <svg
                    className={cn('w-4 h-4 text-neutral-400 transition-transform', expanded.has(topic.id) && 'rotate-90')}
                    fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"
                  >
                    <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="text-sm font-semibold text-neutral-900">{topic.label}</span>
                </div>
                <Badge variant="default">{topic.resolution_count}</Badge>
              </button>

              {expanded.has(topic.id) && topic.children && (
                <div className="border-t border-neutral-100">
                  {topic.children.map(child => (
                    <button
                      key={child.id}
                      onClick={() => selectTopic(child.id)}
                      className={cn(
                        'w-full flex items-center justify-between px-5 pl-12 py-3 text-left cursor-pointer transition-colors',
                        selectedTopic === child.id
                          ? 'bg-primary-50 text-primary-700'
                          : 'hover:bg-neutral-50 text-neutral-700'
                      )}
                    >
                      <span className="text-sm">{child.label}</span>
                      <Badge variant={selectedTopic === child.id ? 'primary' : 'default'}>
                        {child.resolution_count}
                      </Badge>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 min-w-0">
        {selectedTopic ? (
          loading ? (
            <div className="text-center py-12 text-neutral-500">Cargando resoluciones...</div>
          ) : resolutions.length > 0 ? (
            <div className="space-y-4">
              <p className="text-sm text-neutral-600" aria-live="polite">
                {resolutions.length} resolucion{resolutions.length !== 1 ? 'es' : ''} en esta materia
              </p>
              {resolutions.map(r => (
                <ResultCard key={r.document_id} result={r} compact />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-neutral-500">
              No hay resoluciones disponibles en esta materia.
            </div>
          )
        ) : (
          <div className="text-center py-16">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary-50 flex items-center justify-center">
              <svg className="w-8 h-8 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                <path d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-neutral-700 mb-2">Selecciona una materia</h3>
            <p className="text-sm text-neutral-500">
              Expande una rama del derecho y selecciona una submateria para ver las resoluciones relacionadas.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
