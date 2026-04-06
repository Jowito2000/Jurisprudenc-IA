import type { Resolution, ResolutionEnrichment, ResolutionSummary } from '@justicia/shared'
import { MOCK_RESOLUTIONS } from './data/resolutions'
import { MOCK_ENRICHMENTS } from './data/enrichments'

export class MockDocumentService {
  async getById(id: string): Promise<(Resolution & { enrichment?: ResolutionEnrichment }) | null> {
    const resolution = MOCK_RESOLUTIONS.find(r => r.document_id === id)
    if (!resolution) return null
    return {
      ...resolution,
      enrichment: MOCK_ENRICHMENTS[id],
    }
  }

  async getRelated(id: string): Promise<ResolutionSummary[]> {
    const resolution = MOCK_RESOLUTIONS.find(r => r.document_id === id)
    if (!resolution) return []

    return MOCK_RESOLUTIONS
      .filter(r =>
        r.document_id !== id &&
        (r.jurisdiction_order === resolution.jurisdiction_order ||
         r.keywords.some(k => resolution.keywords.includes(k)))
      )
      .slice(0, 5)
      .map(r => ({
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
      }))
  }

  async getSummary(id: string): Promise<ResolutionEnrichment | null> {
    return MOCK_ENRICHMENTS[id] || null
  }
}
