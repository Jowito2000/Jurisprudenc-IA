import type { CourtLevel } from '../types/resolution'

export interface CourtDefinition {
  id: CourtLevel
  name: string
  abbreviation: string
  level: number
}

export const COURT_LEVELS: CourtDefinition[] = [
  { id: 'tribunal_constitucional', name: 'Tribunal Constitucional', abbreviation: 'TC', level: 0 },
  { id: 'tribunal_supremo', name: 'Tribunal Supremo', abbreviation: 'TS', level: 1 },
  { id: 'audiencia_nacional', name: 'Audiencia Nacional', abbreviation: 'AN', level: 2 },
  { id: 'tribunal_superior_justicia', name: 'Tribunal Superior de Justicia', abbreviation: 'TSJ', level: 3 },
  { id: 'audiencia_provincial', name: 'Audiencia Provincial', abbreviation: 'AP', level: 4 },
  { id: 'juzgado', name: 'Juzgado', abbreviation: 'JDO', level: 5 },
]

export const COURT_NAMES: Record<string, string[]> = {
  tribunal_supremo: [
    'Tribunal Supremo. Sala de lo Civil',
    'Tribunal Supremo. Sala de lo Penal',
    'Tribunal Supremo. Sala de lo Contencioso-Administrativo',
    'Tribunal Supremo. Sala de lo Social',
    'Tribunal Supremo. Sala de lo Militar',
  ],
  audiencia_nacional: [
    'Audiencia Nacional. Sala de lo Penal',
    'Audiencia Nacional. Sala de lo Contencioso-Administrativo',
    'Audiencia Nacional. Sala de lo Social',
  ],
  tribunal_superior_justicia: [
    'TSJ de Madrid',
    'TSJ de Cataluña',
    'TSJ de Andalucía',
    'TSJ del País Vasco',
    'TSJ de la Comunidad Valenciana',
    'TSJ de Galicia',
    'TSJ de Castilla y León',
    'TSJ de Canarias',
    'TSJ de Aragón',
    'TSJ de Castilla-La Mancha',
    'TSJ de Navarra',
    'TSJ de Extremadura',
    'TSJ de Murcia',
    'TSJ de las Islas Baleares',
    'TSJ de Asturias',
    'TSJ de Cantabria',
    'TSJ de La Rioja',
  ],
  audiencia_provincial: [
    'Audiencia Provincial de Madrid',
    'Audiencia Provincial de Barcelona',
    'Audiencia Provincial de Valencia',
    'Audiencia Provincial de Sevilla',
    'Audiencia Provincial de Bilbao',
    'Audiencia Provincial de Zaragoza',
    'Audiencia Provincial de Málaga',
    'Audiencia Provincial de A Coruña',
  ],
  tribunal_constitucional: [
    'Tribunal Constitucional. Pleno',
    'Tribunal Constitucional. Sala Primera',
    'Tribunal Constitucional. Sala Segunda',
  ],
}

export function getCourtByLevel(level: CourtLevel): CourtDefinition | undefined {
  return COURT_LEVELS.find(c => c.id === level)
}

export function getCourtAbbreviation(level: CourtLevel): string {
  return getCourtByLevel(level)?.abbreviation ?? level
}
