import type { ChatResponse } from '@justicia/shared'

interface ChatPattern {
  keywords: string[]
  response: ChatResponse
}

export const MOCK_CHAT_PATTERNS: ChatPattern[] = [
  {
    keywords: ['despido', 'correo', 'email', 'corporativo'],
    response: {
      brief_answer: 'El Tribunal Supremo ha establecido que el uso esporadico del correo electronico corporativo para fines personales no justifica, por si solo, un despido disciplinario. La sancion debe ser proporcionada a la gravedad de la conducta y el empresario debe haber informado previamente al trabajador de la politica de uso y control.',
      legal_criteria: [
        'El control empresarial del correo corporativo esta sujeto al principio de proporcionalidad',
        'Es necesaria la informacion previa al trabajador sobre la posibilidad y alcance del control (doctrina TEDH, caso Barbulescu)',
        'El despido por uso esporadico y no danoso se considera desproporcionado',
        'Debe valorarse la existencia de perjuicio real para la empresa',
      ],
      cited_resolutions: [
        {
          document_id: 'res-002',
          title: 'STS 1856/2024 - Despido por uso correo corporativo',
          court: 'Tribunal Supremo. Sala de lo Social',
          date: '2024-09-23',
          ecli: 'ECLI:ES:TS:2024:1856',
          roj: 'STS 1856/2024',
          relevant_excerpt: 'El uso personal detectado fue esporadico y no causo perjuicio alguno a la empresa. La sancion de despido resulta desproporcionada.',
        },
      ],
      relevant_fragments: [
        {
          text: 'Siguiendo la doctrina del TEDH (caso Barbulescu v. Rumania, STEDH de 5 de septiembre de 2017), es necesario que el empresario haya informado previamente al trabajador de la posibilidad de control y de su alcance.',
          source_document_id: 'res-002',
          source_title: 'STS 1856/2024',
          source_ecli: 'ECLI:ES:TS:2024:1856',
        },
      ],
      confidence_level: 4,
      disclaimer: 'Esta respuesta se basa en jurisprudencia disponible y no constituye asesoramiento juridico profesional. Consulte con un abogado para su caso concreto.',
    },
  },
  {
    keywords: ['clausula suelo', 'hipoteca', 'transparencia'],
    response: {
      brief_answer: 'La jurisprudencia del Tribunal Supremo ha consolidado la doctrina sobre nulidad de las clausulas suelo por falta de transparencia. Las entidades financieras deben acreditar que informaron adecuadamente al consumidor sobre la existencia y consecuencias de la clausula. La declaracion de nulidad conlleva la restitucion integra de las cantidades cobradas en exceso desde la celebracion del contrato.',
      legal_criteria: [
        'Las clausulas suelo estan sometidas a un doble control de transparencia: incorporacion y comprensibilidad real',
        'La carga de la prueba sobre la informacion precontractual recae en la entidad financiera',
        'La nulidad conlleva restitucion integra desde la celebracion del contrato (STJUE de 21/12/2016)',
        'No basta con la mera inclusion de la clausula en la escritura; debe existir informacion comprensible',
      ],
      cited_resolutions: [
        {
          document_id: 'res-001',
          title: 'STS 2847/2024 - Clausula suelo nulidad',
          court: 'Tribunal Supremo. Sala de lo Civil',
          date: '2024-11-15',
          ecli: 'ECLI:ES:TS:2024:2847',
          roj: 'STS 2847/2024',
          relevant_excerpt: 'La clausula suelo no supera el doble control de transparencia exigido por esta Sala. Procede la restitucion integra.',
        },
      ],
      relevant_fragments: [
        {
          text: 'Esta Sala ha establecido de forma reiterada los criterios para el control de transparencia de las clausulas suelo en contratos de prestamo hipotecario celebrados con consumidores.',
          source_document_id: 'res-001',
          source_title: 'STS 2847/2024',
          source_ecli: 'ECLI:ES:TS:2024:2847',
        },
      ],
      confidence_level: 5,
      disclaimer: 'Esta respuesta se basa en jurisprudencia disponible y no constituye asesoramiento juridico profesional. Consulte con un abogado para su caso concreto.',
    },
  },
  {
    keywords: ['prescripcion', 'plazo', 'computo'],
    response: {
      brief_answer: 'El Tribunal Constitucional ha declarado que la interpretacion del dies a quo del plazo de prescripcion debe ser razonable y compatible con el derecho a la tutela judicial efectiva. Fijar el inicio del computo en una fecha en que los hechos no habian sido descubiertos por la victima resulta manifiestamente irrazonable.',
      legal_criteria: [
        'La interpretacion de la prescripcion debe ser razonable y no arbitraria',
        'El dies a quo no puede fijarse antes del descubrimiento de los hechos por la victima',
        'Una interpretacion irrazonable vulnera el art. 24.1 CE',
      ],
      cited_resolutions: [
        {
          document_id: 'res-003',
          title: 'STC 78/2024 - Prescripcion y tutela judicial',
          court: 'Tribunal Constitucional. Sala Primera',
          date: '2024-06-10',
          ecli: 'ECLI:ES:TC:2024:78',
          roj: 'STC 78/2024',
          relevant_excerpt: 'La interpretacion del dies a quo realizada por la Sala de lo Penal resulta manifiestamente irrazonable.',
        },
      ],
      relevant_fragments: [
        {
          text: 'El derecho a la tutela judicial efectiva comprende el derecho a obtener una resolucion fundada en Derecho, lo que exige que la resolucion judicial sea motivada y que la interpretacion de las normas aplicables no sea arbitraria.',
          source_document_id: 'res-003',
          source_title: 'STC 78/2024',
          source_ecli: 'ECLI:ES:TC:2024:78',
        },
      ],
      confidence_level: 4,
      disclaimer: 'Esta respuesta se basa en jurisprudencia disponible y no constituye asesoramiento juridico profesional. Consulte con un abogado para su caso concreto.',
    },
  },
  {
    keywords: ['inteligencia artificial', 'propiedad intelectual', 'autor', 'IA'],
    response: {
      brief_answer: 'La jurisprudencia espanola ha comenzado a abordar la cuestion de la titularidad de derechos de autor sobre obras generadas con inteligencia artificial. La Audiencia Provincial de Barcelona ha considerado que cuando existe una intervencion humana significativa (seleccion de parametros, instrucciones detalladas, refinamiento), la obra puede gozar de proteccion.',
      legal_criteria: [
        'La LPI exige que la obra sea una creacion original de una persona fisica',
        'La intervencion humana significativa puede fundamentar la proteccion',
        'Factores relevantes: seleccion de parametros, formulacion de prompts, seleccion y refinamiento del resultado',
      ],
      cited_resolutions: [
        {
          document_id: 'res-007',
          title: 'SAP B 6789/2024 - IA y propiedad intelectual',
          court: 'Audiencia Provincial de Barcelona',
          date: '2024-04-22',
          ecli: 'ECLI:ES:APB:2024:6789',
          roj: 'SAP B 6789/2024',
          relevant_excerpt: 'La intervencion humana en la generacion de las imagenes fue significativa, incluyendo la seleccion de parametros y el refinamiento del resultado final.',
        },
      ],
      relevant_fragments: [],
      confidence_level: 3,
      disclaimer: 'Esta respuesta se basa en jurisprudencia disponible y no constituye asesoramiento juridico profesional. Se trata de una materia aun en desarrollo doctrinal. Consulte con un abogado especializado.',
    },
  },
  {
    keywords: ['desconexion digital', 'teletrabajo', 'fuera de horario'],
    response: {
      brief_answer: 'El TSJ de Madrid ha declarado nulo el despido de un trabajador que se negaba a responder comunicaciones laborales fuera de su jornada. El derecho a la desconexion digital, reconocido en el art. 88 LOPDGDD, protege al trabajador frente a requerimientos empresariales fuera de horario.',
      legal_criteria: [
        'El art. 88 LOPDGDD reconoce el derecho a la desconexion digital',
        'El ejercicio de este derecho no puede constituir causa de despido',
        'El despido por ejercer un derecho legal se califica como nulo',
      ],
      cited_resolutions: [
        {
          document_id: 'res-006',
          title: 'STSJ MAD 4521/2024 - Desconexion digital',
          court: 'TSJ de Madrid',
          date: '2024-07-18',
          ecli: 'ECLI:ES:TSJM:2024:4521',
          roj: 'STSJ M 4521/2024',
          relevant_excerpt: 'El despido motivado por el ejercicio legitimo de un derecho reconocido legalmente debe calificarse como nulo.',
        },
      ],
      relevant_fragments: [],
      confidence_level: 4,
      disclaimer: 'Esta respuesta se basa en jurisprudencia disponible y no constituye asesoramiento juridico profesional. Consulte con un abogado para su caso concreto.',
    },
  },
]

export const FALLBACK_RESPONSE: ChatResponse = {
  brief_answer: 'No he encontrado jurisprudencia especifica que responda directamente a tu consulta en mi base de datos actual. Te recomiendo reformular la pregunta utilizando terminos juridicos mas especificos o intentar con alguna de las consultas sugeridas.',
  legal_criteria: [
    'Intenta especificar el area del derecho (civil, penal, social, contencioso)',
    'Incluye referencias a articulos o normas concretas si es posible',
    'Indica el tribunal o nivel jurisdiccional de interes',
  ],
  cited_resolutions: [],
  relevant_fragments: [],
  confidence_level: 1,
  disclaimer: 'Esta respuesta se basa en jurisprudencia disponible y no constituye asesoramiento juridico profesional.',
}
