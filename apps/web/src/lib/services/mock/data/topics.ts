import type { Topic } from '@justicia/shared'

export const MOCK_TOPICS: Topic[] = [
  {
    id: 'civil',
    label: 'Derecho Civil',
    parent_id: null,
    resolution_count: 5,
    children: [
      { id: 'civil-obligaciones', label: 'Obligaciones y contratos', parent_id: 'civil', resolution_count: 2 },
      { id: 'civil-familia', label: 'Derecho de familia', parent_id: 'civil', resolution_count: 1 },
      { id: 'civil-reales', label: 'Derechos reales', parent_id: 'civil', resolution_count: 0 },
      { id: 'civil-sucesiones', label: 'Sucesiones', parent_id: 'civil', resolution_count: 0 },
      { id: 'civil-consumo', label: 'Consumidores y usuarios', parent_id: 'civil', resolution_count: 1 },
      { id: 'civil-arrendamientos', label: 'Arrendamientos', parent_id: 'civil', resolution_count: 1 },
      { id: 'civil-propiedad-intelectual', label: 'Propiedad intelectual', parent_id: 'civil', resolution_count: 1 },
      { id: 'civil-responsabilidad', label: 'Responsabilidad civil', parent_id: 'civil', resolution_count: 1 },
    ],
  },
  {
    id: 'penal',
    label: 'Derecho Penal',
    parent_id: null,
    resolution_count: 1,
    children: [
      { id: 'penal-patrimonio', label: 'Delitos contra el patrimonio', parent_id: 'penal', resolution_count: 1 },
      { id: 'penal-personas', label: 'Delitos contra las personas', parent_id: 'penal', resolution_count: 0 },
      { id: 'penal-administracion', label: 'Delitos contra la Administracion', parent_id: 'penal', resolution_count: 0 },
      { id: 'penal-seguridad', label: 'Delitos contra la seguridad', parent_id: 'penal', resolution_count: 0 },
    ],
  },
  {
    id: 'social',
    label: 'Derecho Social y Laboral',
    parent_id: null,
    resolution_count: 2,
    children: [
      { id: 'social-despido', label: 'Despido', parent_id: 'social', resolution_count: 2 },
      { id: 'social-seguridad-social', label: 'Seguridad Social', parent_id: 'social', resolution_count: 0 },
      { id: 'social-negociacion', label: 'Negociacion colectiva', parent_id: 'social', resolution_count: 0 },
      { id: 'social-prevencion', label: 'Prevencion de riesgos', parent_id: 'social', resolution_count: 0 },
      { id: 'social-teletrabajo', label: 'Teletrabajo y desconexion digital', parent_id: 'social', resolution_count: 1 },
    ],
  },
  {
    id: 'contencioso',
    label: 'Derecho Administrativo',
    parent_id: null,
    resolution_count: 2,
    children: [
      { id: 'contencioso-tributario', label: 'Derecho tributario', parent_id: 'contencioso', resolution_count: 1 },
      { id: 'contencioso-urbanismo', label: 'Urbanismo', parent_id: 'contencioso', resolution_count: 0 },
      { id: 'contencioso-datos', label: 'Proteccion de datos', parent_id: 'contencioso', resolution_count: 1 },
      { id: 'contencioso-medio-ambiente', label: 'Medio ambiente', parent_id: 'contencioso', resolution_count: 0 },
      { id: 'contencioso-contratacion', label: 'Contratacion publica', parent_id: 'contencioso', resolution_count: 0 },
    ],
  },
  {
    id: 'constitucional',
    label: 'Derecho Constitucional',
    parent_id: null,
    resolution_count: 2,
    children: [
      { id: 'const-derechos', label: 'Derechos fundamentales', parent_id: 'constitucional', resolution_count: 1 },
      { id: 'const-competencias', label: 'Distribucion competencial', parent_id: 'constitucional', resolution_count: 1 },
      { id: 'const-amparo', label: 'Recurso de amparo', parent_id: 'constitucional', resolution_count: 1 },
      { id: 'const-inconstitucionalidad', label: 'Inconstitucionalidad', parent_id: 'constitucional', resolution_count: 1 },
    ],
  },
]
