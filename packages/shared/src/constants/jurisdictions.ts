import type { JurisdictionOrder } from '../types/resolution'

export interface JurisdictionDefinition {
  id: JurisdictionOrder
  label: string
  abbreviation: string
}

export const JURISDICTION_ORDERS: JurisdictionDefinition[] = [
  { id: 'civil', label: 'Civil', abbreviation: 'CIV' },
  { id: 'penal', label: 'Penal', abbreviation: 'PEN' },
  { id: 'social', label: 'Social', abbreviation: 'SOC' },
  { id: 'contencioso-administrativo', label: 'Contencioso-Administrativo', abbreviation: 'CA' },
  { id: 'militar', label: 'Militar', abbreviation: 'MIL' },
  { id: 'constitucional', label: 'Constitucional', abbreviation: 'CON' },
]

export function getJurisdictionLabel(id: JurisdictionOrder): string {
  return JURISDICTION_ORDERS.find(j => j.id === id)?.label ?? id
}
