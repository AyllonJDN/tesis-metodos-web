export const meta = {
  eyebrow: 'Tercer entregable · Capítulo de métodos',
  title: 'Ecosistemas emprendedores y\npercepción de *oportunidades*',
  subtitle:
    'Metodología para analizar la relación entre el ecosistema emprendedor universitario y la capacidad de identificar oportunidades de negocio.',
  author: 'Jesús Daniel Ayllón Napa',
  career: 'Administración y Emprendimiento',
  place: 'Lima Metropolitana · 2026',
  course: 'Seminario de Trabajo de Investigación',
  year: '2026',
}

export const sections = [
  { id: 'hero', label: 'Inicio' },
  { id: 'recorrido', label: 'Recorrido' },
  { id: 'metodo', label: 'Método' },
  { id: 'tipo', label: 'Tipo' },
  { id: 'diseno', label: 'Diseño' },
  { id: 'variables', label: 'Variables' },
  { id: 'poblacion', label: 'Población' },
  { id: 'muestra', label: 'Muestra' },
  { id: 'unidad', label: 'Unidad de análisis' },
  { id: 'instrumento', label: 'Instrumento' },
  { id: 'validacion', label: 'Validación' },
  { id: 'procedimiento', label: 'Procedimiento' },
  { id: 'cierre', label: 'Síntesis' },
] as const

export type SectionId = (typeof sections)[number]['id']

export const journey = [
  { num: '01', label: 'Método', target: 'metodo' },
  { num: '02', label: 'Diseño', target: 'diseno' },
  { num: '03', label: 'Variables', target: 'variables' },
  { num: '04', label: 'Población', target: 'poblacion' },
  { num: '05', label: 'Muestra', target: 'muestra' },
  { num: '06', label: 'Instrumento', target: 'instrumento' },
  { num: '07', label: 'Procedimiento', target: 'procedimiento' },
]

export const method = {
  quantitative: {
    label: 'Enfoque cuantitativo',
    text: 'Se mide la relación entre ecosistemas emprendedores y percepción de oportunidades mediante datos numéricos obtenidos con un cuestionario tipo Likert.',
    support:
      'Los resultados serán procesados estadísticamente para identificar magnitudes y relaciones entre variables.',
  },
  deductive: {
    label: 'Método deductivo',
    text: 'Se parte de teorías consolidadas sobre ecosistemas emprendedores e identificación de oportunidades para contrastarlas con datos reales de estudiantes universitarios.',
  },
  flow: ['Teoría', 'Hipótesis', 'Datos', 'Contraste'],
  closing:
    'Un cuestionario estructurado aplicado a estudiantes de incubadoras limeñas permite contrastar empíricamente la teoría revisada.',
}

export const researchType = {
  headline: 'Investigación *básica*',
  steps: ['Comprender', 'Relacionar', 'Generar conocimiento'],
  text: 'La investigación busca comprender la relación entre el ecosistema emprendedor universitario y la percepción de oportunidades, sin diseñar todavía una intervención o solución concreta para las incubadoras.',
  citation: 'Hernández-Sampieri y Mendoza (2018) · Arias Odón (2012) · Ñaupas Paitán et al. (2018)',
}

export type IconKey = 'scope' | 'manipulation' | 'time' | 'source'

export const design: { icon: IconKey; kicker: string; value: string; text: string }[] = [
  {
    icon: 'scope',
    kicker: 'Alcance',
    value: 'Descriptivo correlacional',
    text: 'Describe ambas variables y mide si existe asociación estadística entre ellas.',
  },
  {
    icon: 'manipulation',
    kicker: 'Manipulación',
    value: 'No experimental',
    text: 'No se interviene ninguna variable; se observan tal como ocurren en la experiencia del estudiante.',
  },
  {
    icon: 'time',
    kicker: 'Temporalidad',
    value: 'Transversal',
    text: 'Los datos se recogen una sola vez durante 2026.',
  },
  {
    icon: 'source',
    kicker: 'Fuente',
    value: 'Campo + documental',
    text: 'Se recogen datos directamente mediante cuestionario y se emplea el marco teórico para interpretar los resultados.',
  },
]

export interface Dimension {
  name: string
  indicators: string[]
}

export interface Variable {
  kicker: string
  name: string
  definition: string
  measurement: string
  dimensions: Dimension[]
}

export const variables: { ecosystem: Variable; perception: Variable; flow: [string, string, string] } = {
  ecosystem: {
    kicker: 'Variable 01',
    name: 'Ecosistemas emprendedores',
    definition:
      'Conjunto de actores y factores interdependientes que impulsan el emprendimiento productivo dentro de un territorio.',
    measurement:
      'Se mide a partir de la percepción del estudiante sobre el apoyo recibido de su incubadora mediante escala Likert de cinco puntos.',
    dimensions: [
      {
        name: 'Formación e investigación',
        indicators: [
          'Participación en programas de formación',
          'Desarrollo de competencias emprendedoras',
          'Utilidad percibida de talleres y cursos',
        ],
      },
      {
        name: 'Asesoramiento / mentoría',
        indicators: [
          'Frecuencia y calidad del acompañamiento',
          'Confianza generada',
          'Validación de la idea de negocio',
          'Apoyo técnico, estratégico y comercial',
        ],
      },
      {
        name: 'Difusión de información',
        indicators: [
          'Conocimiento de casos de éxito',
          'Acceso a oportunidades y recursos',
          'Visibilidad del ecosistema',
          'Influencia en la confianza para emprender',
        ],
      },
    ],
  },
  perception: {
    kicker: 'Variable 02',
    name: 'Percepción de oportunidades',
    definition:
      'Capacidad del individuo para identificar una idea de negocio a partir de sus rasgos personales, redes sociales y conocimiento previo.',
    measurement: 'Se mide mediante escala Likert de cinco puntos sobre cuatro dimensiones.',
    dimensions: [
      {
        name: 'Conocimiento previo',
        indicators: [
          'Experiencia o conocimiento del sector',
          'Formación relacionada con el rubro',
          'Manejo de información técnica relevante',
        ],
      },
      {
        name: 'Alerta emprendedora',
        indicators: [
          'Sensibilidad ante problemas no resueltos',
          'Detección de señales de mercado',
          'Reconocimiento de tendencias emergentes',
        ],
      },
      {
        name: 'Autoeficacia',
        indicators: [
          'Confianza en las propias capacidades',
          'Percepción de control frente a retos',
          'Disposición a asumir riesgos calculados',
        ],
      },
      {
        name: 'Creatividad',
        indicators: [
          'Generación de ideas novedosas',
          'Combinación original de recursos',
          'Flexibilidad para replantear soluciones',
        ],
      },
    ],
  },
  flow: ['Ecosistema', 'Estudiante', 'Percepción de oportunidades'],
}

export const incubators = ['USIL Ventures', 'Emprende UP', 'UTEC Ventures']

export const population = {
  text: 'La población está conformada por estudiantes universitarios de Lima Metropolitana vinculados a programas de incubación empresarial.',
  undetermined: 'Población no determinada',
  undeterminedText:
    'No existe un registro único que consolide la cantidad exacta de estudiantes vinculados a las tres incubadoras.',
  samplingLabel: 'Muestreo',
  samplingType: 'Probabilístico · Aleatorio simple',
  samplingText:
    'Una vez obtenidos los listados de estudiantes activos, cada integrante tendrá la misma probabilidad de ser seleccionado mediante sorteo aleatorio simple dentro de cada incubadora.',
}

export const sample = {
  total: 385,
  unit: 'estudiantes',
  formula: { numerator: 'Z² × p × q', denominator: 'e²' },
  params: [
    { symbol: 'Z', value: '1.96', label: 'Confianza', detail: '95%' },
    { symbol: 'p', value: '0.5' },
    { symbol: 'q', value: '0.5' },
    { symbol: 'e', value: '0.05', label: 'Margen de error', detail: '5%' },
  ],
  raw: 384.16,
  distribution: [
    { name: incubators[0], n: 128, pct: 33.2 },
    { name: incubators[1], n: 128, pct: 33.2 },
    { name: incubators[2], n: 129, pct: 33.5 },
  ],
  totalPct: 100,
  note: 'El reparto es referencial y equitativo. Si una incubadora confirma una disponibilidad distinta, la distribución podrá ajustarse proporcionalmente manteniendo la meta total de 385.',
}

export const unit = {
  title: 'El estudio observa a una persona: el *estudiante incubado*',
  text: 'La unidad de análisis es el estudiante universitario vinculado a un programa de incubación empresarial en Lima Metropolitana.',
  actions: [
    { verb: 'Percibe', object: 'el ecosistema emprendedor' },
    { verb: 'Responde', object: 'el cuestionario' },
    { verb: 'Identifica', object: 'oportunidades de negocio' },
  ],
}

export const instrument = {
  total: 22,
  ecosystem: 10,
  perception: 12,
  facts: [
    { label: 'Técnica', value: 'Encuesta' },
    { label: 'Instrumento', value: 'Cuestionario estructurado' },
    { label: 'Escala', value: 'Likert de 5 puntos' },
  ],
  likert: ['Totalmente en desacuerdo', '', '', '', 'Totalmente de acuerdo'],
  filter: 'Más preguntas filtro de elegibilidad.',
}

export const validation = {
  steps: [
    { title: 'Construcción' },
    {
      title: 'Juicio de expertos',
      text: 'Al menos tres especialistas revisarán claridad, pertinencia y relevancia de cada ítem.',
    },
    {
      title: 'Prueba piloto',
      text: 'Se aplicará a un grupo reducido de estudiantes que no formará parte de la muestra final.',
    },
    {
      title: 'Alfa de Cronbach',
      kicker: 'Confiabilidad',
      text: 'Se calculará el coeficiente Alfa de Cronbach para cada variable.',
    },
    { title: 'Instrumento listo' },
  ],
}

export const procedure = [
  {
    title: 'Autorización',
    text: 'Solicitar autorización formal a USIL Ventures, Emprende UP y UTEC Ventures.',
  },
  {
    title: 'Coordinación',
    text: 'Definir con cada incubadora la fecha y el medio de aplicación: virtual o presencial.',
  },
  {
    title: 'Consentimiento',
    text: 'Informar el propósito del estudio y solicitar consentimiento voluntario, garantizando anonimato y confidencialidad.',
  },
  {
    title: 'Aplicación',
    text: 'Aplicar el cuestionario durante 2026 siguiendo el sorteo aleatorio simple dentro de cada listado.',
  },
  {
    title: 'Consolidación',
    text: 'Integrar las respuestas en una sola base de datos y depurarla antes del análisis estadístico.',
  },
]

export const synthesis = {
  flow: [
    'Incubadora',
    'Ecosistema emprendedor',
    'Estudiante',
    'Percepción de oportunidades',
    'Evidencia cuantitativa',
  ],
  tags: ['Cuantitativa', 'Deductiva', 'Básica', 'Descriptivo-correlacional', 'No experimental', 'Transversal'],
  thanks: 'Gracias',
}
