import type { ResolutionType } from '../types/resolution'

export interface ResolutionTypeDefinition {
  id: ResolutionType
  label: string
  plural: string
}

export const RESOLUTION_TYPES: ResolutionTypeDefinition[] = [
  { id: 'sentencia', label: 'Sentencia', plural: 'Sentencias' },
  { id: 'auto', label: 'Auto', plural: 'Autos' },
  { id: 'decreto', label: 'Decreto', plural: 'Decretos' },
]

export function getResolutionTypeLabel(id: ResolutionType): string {
  return RESOLUTION_TYPES.find(r => r.id === id)?.label ?? id
}
