import type { ResolutionEnrichment } from '@justicia/shared'

export const MOCK_ENRICHMENTS: Record<string, ResolutionEnrichment> = {
  'res-001': {
    document_id: 'res-001',
    extracted_facts: 'El prestatario suscribio un contrato de prestamo hipotecario con Banco XYZ, S.A. en junio de 2008. El contrato incluia una clausula suelo que limitaba la variabilidad del tipo de interes a la baja. No se acredito que se informara al prestatario sobre la existencia y consecuencias de dicha clausula, ni se realizaron simulaciones de escenarios.',
    ruling: 'Se desestima el recurso de casacion y se confirma la nulidad de la clausula suelo, asi como la obligacion de restitucion integra de las cantidades cobradas en exceso desde la fecha de celebracion del contrato.',
    ratio_decidendi: 'La clausula suelo no supera el control de transparencia material exigido por la doctrina de esta Sala. El consumidor no tuvo posibilidad real de conocer la carga economica que la clausula le imponia. La restitucion debe ser integra conforme a la STJUE de 21 de diciembre de 2016.',
    cited_provisions: [
      { norm_name: 'Codigo Civil', article: 'Art. 1303' },
      { norm_name: 'TRLGDCU', article: 'Art. 80' },
      { norm_name: 'TRLGDCU', article: 'Art. 82' },
      { norm_name: 'Directiva 93/13/CEE', article: 'Art. 6.1' },
    ],
    cited_jurisprudence: [
      { court: 'Tribunal Supremo', date: '2013-05-09', summary: 'Sentencia sobre control de transparencia de clausulas suelo', ecli: 'ECLI:ES:TS:2013:1916', roj: 'STS 1916/2013' },
      { court: 'TJUE', date: '2016-12-21', summary: 'Efectos restitutorios de clausulas abusivas', ecli: 'ECLI:EU:C:2016:980' },
    ],
    normalized_topics: ['Derecho Civil', 'Contratos bancarios', 'Consumidores', 'Clausulas abusivas'],
    precedent_authority_score: 92,
    resolution_relationships: [
      { related_document_id: 'res-012', relationship_type: 'cites', description: 'Cita doctrina general sobre contratos' },
    ],
  },
  'res-002': {
    document_id: 'res-002',
    extracted_facts: 'El trabajador fue despedido por usar el correo corporativo para fines personales de forma esporadica. La empresa tenia una politica de uso pero el uso detectado fue minimo y no causo perjuicio.',
    ruling: 'Se confirma la declaracion de despido improcedente al considerar desproporcionada la sancion de despido por uso esporadico y no lesivo del correo corporativo.',
    ratio_decidendi: 'El control empresarial del correo corporativo debe respetar los principios de proporcionalidad e informacion previa al trabajador. El despido por un uso esporadico que no causa perjuicio es desproporcionado.',
    cited_provisions: [
      { norm_name: 'Estatuto de los Trabajadores', article: 'Art. 54.2.d)' },
      { norm_name: 'Estatuto de los Trabajadores', article: 'Art. 55' },
      { norm_name: 'Constitucion Espanola', article: 'Art. 18' },
      { norm_name: 'Estatuto de los Trabajadores', article: 'Art. 20.3' },
    ],
    cited_jurisprudence: [
      { court: 'TEDH', date: '2017-09-05', summary: 'Caso Barbulescu: privacidad en el correo corporativo' },
    ],
    normalized_topics: ['Derecho Laboral', 'Despido', 'Derechos fundamentales', 'Privacidad'],
    precedent_authority_score: 88,
    resolution_relationships: [],
  },
  'res-003': {
    document_id: 'res-003',
    extracted_facts: 'La recurrente interpuso recurso de amparo contra la sentencia del TS que caso parcialmente la sentencia de la AP, fijando un dies a quo de prescripcion que la recurrente consideraba irrazonable.',
    ruling: 'Se otorga el amparo y se declara vulnerado el derecho a la tutela judicial efectiva del art. 24.1 CE.',
    ratio_decidendi: 'La interpretacion del dies a quo del plazo de prescripcion fue manifiestamente irrazonable al fijar el inicio del computo en una fecha anterior al descubrimiento de los hechos delictivos.',
    cited_provisions: [
      { norm_name: 'Constitucion Espanola', article: 'Art. 24.1' },
      { norm_name: 'Codigo Penal', article: 'Art. 131' },
      { norm_name: 'Codigo Penal', article: 'Art. 132' },
    ],
    cited_jurisprudence: [],
    normalized_topics: ['Derecho Constitucional', 'Tutela judicial', 'Prescripcion penal'],
    precedent_authority_score: 95,
    resolution_relationships: [],
  },
  'res-005': {
    document_id: 'res-005',
    extracted_facts: 'El acusado envio de forma sistematica durante ocho meses mensajes SMS y correos electronicos suplantando la identidad de entidades bancarias, obteniendo credenciales de acceso de multiples victimas.',
    ruling: 'Condenado como autor de un delito continuado de estafa informatica del art. 248.2 CP en relacion con el art. 74 CP.',
    ratio_decidendi: 'El phishing constituye una manipulacion informatica subsumible en el art. 248.2 CP. La pluralidad de victimas y el plan preconcebido determinan la continuidad delictiva.',
    cited_provisions: [
      { norm_name: 'Codigo Penal', article: 'Art. 248' },
      { norm_name: 'Codigo Penal', article: 'Art. 249' },
      { norm_name: 'Codigo Penal', article: 'Art. 250.1.5' },
      { norm_name: 'Codigo Penal', article: 'Art. 74' },
    ],
    cited_jurisprudence: [],
    normalized_topics: ['Derecho Penal', 'Ciberdelincuencia', 'Estafa', 'Delitos patrimoniales'],
    precedent_authority_score: 85,
    resolution_relationships: [],
  },
}
