import type { Topic, ResolutionSummary } from '@justicia/shared'
import { MOCK_TOPICS } from './data/topics'
import { MOCK_RESOLUTIONS } from './data/resolutions'

const TOPIC_KEYWORD_MAP: Record<string, string[]> = {
  'civil-obligaciones': ['clausula suelo', 'contrato'],
  'civil-familia': ['custodia', 'divorcio', 'familia'],
  'civil-consumo': ['consumidores', 'clausula suelo', 'transparencia'],
  'civil-arrendamientos': ['desahucio', 'arrendamiento'],
  'civil-propiedad-intelectual': ['propiedad intelectual', 'derechos de autor'],
  'civil-responsabilidad': ['responsabilidad', 'consentimiento informado'],
  'penal-patrimonio': ['estafa', 'phishing'],
  'social-despido': ['despido', 'correo electronico', 'desconexion digital'],
  'social-teletrabajo': ['teletrabajo', 'desconexion digital'],
  'contencioso-tributario': ['sancion tributaria', 'AEAT'],
  'contencioso-datos': ['proteccion de datos', 'derecho al olvido'],
  'const-derechos': ['tutela judicial', 'derechos fundamentales'],
  'const-competencias': ['competencias autonomicas', 'vivienda'],
  'const-amparo': ['amparo', 'prescripcion'],
  'const-inconstitucionalidad': ['inconstitucionalidad'],
}

export class MockBrowseService {
  async getTopicTree(): Promise<Topic[]> {
    return MOCK_TOPICS
  }

  async getResolutionsByTopic(topicId: string): Promise<ResolutionSummary[]> {
    const keywords = TOPIC_KEYWORD_MAP[topicId] || []
    if (keywords.length === 0) return []

    return MOCK_RESOLUTIONS
      .filter(r =>
        r.keywords.some(k =>
          keywords.some(tk => k.toLowerCase().includes(tk.toLowerCase()))
        )
      )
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
}
