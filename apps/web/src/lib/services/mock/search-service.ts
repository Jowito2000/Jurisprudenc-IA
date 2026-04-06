import type { SearchQuery, SearchResult, SearchSuggestion, SearchFacet, ResolutionSummary } from '@justicia/shared'
import { MOCK_RESOLUTIONS } from './data/resolutions'
import { COURT_LEVELS, JURISDICTION_ORDERS, RESOLUTION_TYPES } from '@justicia/shared'

function toSummary(r: typeof MOCK_RESOLUTIONS[number], query?: string): ResolutionSummary {
  const summary: ResolutionSummary = {
    document_id: r.document_id,
    source_system: r.source_system,
    court_level: r.court_level,
    court_name: r.court_name,
    chamber: r.chamber,
    jurisdiction_order: r.jurisdiction_order,
    resolution_type: r.resolution_type,
    resolution_date: r.resolution_date,
    ponente: r.ponente,
    summary_official: r.summary_official,
    ecli: r.ecli,
    roj: r.roj,
    territory: r.territory,
    keywords: r.keywords,
    legal_provisions_cited: r.legal_provisions_cited,
  }

  if (query) {
    const lower = query.toLowerCase()
    const paragraphs = r.full_text.split('\n').filter(p => p.trim().length > 20)
    summary.highlighted_fragments = paragraphs
      .filter(p => p.toLowerCase().includes(lower))
      .slice(0, 3)
      .map(p => {
        if (p.length > 200) {
          const idx = p.toLowerCase().indexOf(lower)
          const start = Math.max(0, idx - 80)
          const end = Math.min(p.length, idx + lower.length + 80)
          return '...' + p.slice(start, end) + '...'
        }
        return p
      })
  }

  return summary
}

function matchesText(resolution: typeof MOCK_RESOLUTIONS[number], text: string): boolean {
  const lower = text.toLowerCase()
  return (
    resolution.summary_official.toLowerCase().includes(lower) ||
    resolution.full_text.toLowerCase().includes(lower) ||
    resolution.keywords.some(k => k.toLowerCase().includes(lower)) ||
    resolution.ecli.toLowerCase().includes(lower) ||
    resolution.roj.toLowerCase().includes(lower) ||
    resolution.legal_provisions_cited.some(p => p.toLowerCase().includes(lower)) ||
    (resolution.ponente?.toLowerCase().includes(lower) ?? false) ||
    resolution.court_name.toLowerCase().includes(lower)
  )
}

export class MockSearchService {
  async search(query: SearchQuery): Promise<SearchResult> {
    let results = [...MOCK_RESOLUTIONS]

    if (query.text) {
      results = results.filter(r => matchesText(r, query.text!))
    }
    if (query.court) {
      results = results.filter(r => r.court_level === query.court)
    }
    if (query.jurisdiction) {
      results = results.filter(r => r.jurisdiction_order === query.jurisdiction)
    }
    if (query.resolution_type) {
      results = results.filter(r => r.resolution_type === query.resolution_type)
    }
    if (query.date_from) {
      results = results.filter(r => r.resolution_date >= query.date_from!)
    }
    if (query.date_to) {
      results = results.filter(r => r.resolution_date <= query.date_to!)
    }
    if (query.ecli) {
      results = results.filter(r => r.ecli.toLowerCase().includes(query.ecli!.toLowerCase()))
    }
    if (query.roj) {
      results = results.filter(r => r.roj.toLowerCase().includes(query.roj!.toLowerCase()))
    }
    if (query.ponente) {
      results = results.filter(r => r.ponente?.toLowerCase().includes(query.ponente!.toLowerCase()))
    }
    if (query.cited_legislation) {
      const leg = query.cited_legislation.toLowerCase()
      results = results.filter(r =>
        r.legal_provisions_cited.some(p => p.toLowerCase().includes(leg))
      )
    }

    const sortBy = query.sort_by || 'relevance'
    if (sortBy === 'date_desc') {
      results.sort((a, b) => b.resolution_date.localeCompare(a.resolution_date))
    } else if (sortBy === 'date_asc') {
      results.sort((a, b) => a.resolution_date.localeCompare(b.resolution_date))
    }

    const facets = this.buildFacets(results)

    const page = query.page || 1
    const pageSize = query.page_size || 10
    const start = (page - 1) * pageSize
    const paged = results.slice(start, start + pageSize)

    return {
      items: paged.map(r => toSummary(r, query.text)),
      total_count: results.length,
      page,
      page_size: pageSize,
      facets,
    }
  }

  async suggest(text: string): Promise<SearchSuggestion[]> {
    const lower = text.toLowerCase()
    const suggestions: SearchSuggestion[] = []

    for (const court of COURT_LEVELS) {
      if (court.name.toLowerCase().includes(lower) || court.abbreviation.toLowerCase().includes(lower)) {
        suggestions.push({ text: court.name, type: 'court' })
      }
    }

    const norms = new Set<string>()
    for (const r of MOCK_RESOLUTIONS) {
      for (const p of r.legal_provisions_cited) {
        if (p.toLowerCase().includes(lower)) norms.add(p)
      }
    }
    for (const n of norms) {
      suggestions.push({ text: n, type: 'norm' })
    }

    const keywords = new Set<string>()
    for (const r of MOCK_RESOLUTIONS) {
      for (const k of r.keywords) {
        if (k.toLowerCase().includes(lower)) keywords.add(k)
      }
    }
    for (const k of keywords) {
      suggestions.push({ text: k, type: 'topic' })
    }

    return suggestions.slice(0, 8)
  }

  private buildFacets(results: typeof MOCK_RESOLUTIONS): SearchFacet[] {
    const courtCounts = new Map<string, number>()
    const jurisdictionCounts = new Map<string, number>()
    const typeCounts = new Map<string, number>()
    const yearCounts = new Map<string, number>()

    for (const r of results) {
      courtCounts.set(r.court_level, (courtCounts.get(r.court_level) || 0) + 1)
      jurisdictionCounts.set(r.jurisdiction_order, (jurisdictionCounts.get(r.jurisdiction_order) || 0) + 1)
      typeCounts.set(r.resolution_type, (typeCounts.get(r.resolution_type) || 0) + 1)
      const year = r.resolution_date.slice(0, 4)
      yearCounts.set(year, (yearCounts.get(year) || 0) + 1)
    }

    return [
      {
        field: 'court',
        label: 'Tribunal',
        values: COURT_LEVELS
          .filter(c => courtCounts.has(c.id))
          .map(c => ({ value: c.id, label: c.name, count: courtCounts.get(c.id)! })),
      },
      {
        field: 'jurisdiction',
        label: 'Jurisdiccion',
        values: JURISDICTION_ORDERS
          .filter(j => jurisdictionCounts.has(j.id))
          .map(j => ({ value: j.id, label: j.label, count: jurisdictionCounts.get(j.id)! })),
      },
      {
        field: 'resolution_type',
        label: 'Tipo de resolucion',
        values: RESOLUTION_TYPES
          .filter(t => typeCounts.has(t.id))
          .map(t => ({ value: t.id, label: t.label, count: typeCounts.get(t.id)! })),
      },
      {
        field: 'year',
        label: 'Ano',
        values: Array.from(yearCounts.entries())
          .sort(([a], [b]) => b.localeCompare(a))
          .map(([year, count]) => ({ value: year, label: year, count })),
      },
    ]
  }
}
