export type SourceSystem = 'CENDOJ' | 'TC' | 'BOE'

export type CourtLevel =
  | 'tribunal_supremo'
  | 'audiencia_nacional'
  | 'tribunal_superior_justicia'
  | 'audiencia_provincial'
  | 'tribunal_constitucional'
  | 'juzgado'

export type JurisdictionOrder =
  | 'civil'
  | 'penal'
  | 'social'
  | 'contencioso-administrativo'
  | 'militar'
  | 'constitucional'

export type ResolutionType = 'sentencia' | 'auto' | 'decreto'

export type Language = 'es' | 'ca' | 'gl' | 'eu'

export interface Resolution {
  document_id: string
  source_system: SourceSystem
  official_id: string
  court_level: CourtLevel
  court_name: string
  chamber?: string
  jurisdiction_order: JurisdictionOrder
  resolution_type: ResolutionType
  resolution_date: string
  publication_date: string
  appeal_number?: string
  resolution_number?: string
  ponente?: string
  language: Language
  summary_official: string
  full_text: string
  legal_provisions_cited: string[]
  ecli: string
  roj: string
  territory: string
  keywords: string[]
  procedural_stage?: string
  outcome?: string
  is_anonymized: boolean
  source_url: string
  checksum?: string
  version: number
}

export interface ResolutionEnrichment {
  document_id: string
  extracted_facts: string
  ruling: string
  ratio_decidendi: string
  cited_provisions: CitedProvision[]
  cited_jurisprudence: CitedJurisprudenceItem[]
  dissenting_votes?: string[]
  normalized_topics: string[]
  precedent_authority_score: number
  resolution_relationships: ResolutionRelationship[]
}

export interface CitedProvision {
  norm_name: string
  article: string
  boe_url?: string
}

export interface CitedJurisprudenceItem {
  document_id?: string
  ecli?: string
  roj?: string
  court: string
  date: string
  summary: string
}

export interface ResolutionRelationship {
  related_document_id: string
  relationship_type: 'appeals' | 'cites' | 'overrules' | 'follows' | 'distinguishes'
  description?: string
}

export interface ResolutionSummary {
  document_id: string
  source_system: SourceSystem
  court_level: CourtLevel
  court_name: string
  chamber?: string
  jurisdiction_order: JurisdictionOrder
  resolution_type: ResolutionType
  resolution_date: string
  ponente?: string
  summary_official: string
  ecli: string
  roj: string
  territory: string
  keywords: string[]
  legal_provisions_cited: string[]
  highlighted_fragments?: string[]
}
