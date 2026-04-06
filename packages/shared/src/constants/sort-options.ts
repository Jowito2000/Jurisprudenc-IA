import type { SortOption } from '../types/search'

export interface SortOptionDefinition {
  id: SortOption
  label: string
}

export const SORT_OPTIONS: SortOptionDefinition[] = [
  { id: 'relevance', label: 'Relevancia' },
  { id: 'date_desc', label: 'Fecha (mas reciente)' },
  { id: 'date_asc', label: 'Fecha (mas antigua)' },
  { id: 'authority', label: 'Mayor autoridad' },
  { id: 'most_cited', label: 'Mas citada' },
  { id: 'similarity', label: 'Mas similar' },
]
