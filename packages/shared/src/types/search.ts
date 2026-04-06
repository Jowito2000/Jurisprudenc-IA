import type { JurisdictionOrder, CourtLevel, ResolutionType, Language, ResolutionSummary } from './resolution'

export type SortOption =
  | 'relevance'
  | 'date_desc'
  | 'date_asc'
  | 'authority'
  | 'most_cited'
  | 'similarity'

export interface SearchQuery {
  text?: string
  court?: CourtLevel
  court_name?: string
  jurisdiction?: JurisdictionOrder
  resolution_type?: ResolutionType
  date_from?: string
  date_to?: string
  ecli?: string
  roj?: string
  appeal_number?: string
  ponente?: string
  cited_legislation?: string
  language?: Language
  page?: number
  page_size?: number
  sort_by?: SortOption
}

export interface SearchFacet {
  field: string
  label: string
  values: SearchFacetValue[]
}

export interface SearchFacetValue {
  value: string
  label: string
  count: number
}

export interface SearchResult {
  items: ResolutionSummary[]
  total_count: number
  page: number
  page_size: number
  facets: SearchFacet[]
}

export interface SearchSuggestion {
  text: string
  type: 'court' | 'norm' | 'topic' | 'ponente' | 'ecli' | 'roj'
  count?: number
}
