export const meta = {
  university: 'Universidad San Ignacio de Loyola',
  faculty: 'Facultad de Ciencias Empresariales',
  eyebrow: 'Tercer entregable · Capítulo de métodos',
  title: 'Ecosistemas emprendedores y\npercepción de *oportunidades*',
  fullTitle:
    'Ecosistemas emprendedores y percepción de oportunidades para la creación de empresas en estudiantes universitarios con el apoyo de incubadoras en Lima Metropolitana, Perú, al año 2026',
  degree: 'Tesis para optar el Título Profesional de Licenciado en Administración y Emprendimiento',
  subtitle:
    'Metodología para analizar la relación entre el ecosistema emprendedor universitario y la capacidad de identificar oportunidades de negocio.',
  author: { name: 'Jesús Daniel Ayllón Napa', orcid: '0000-0002-2089-4916' },
  advisor: { name: 'Dra. África Calanchez Urribarri', orcid: '0000-0002-9246-9927' },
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
  { id: 'hipotesis', label: 'Hipótesis' },
  { id: 'poblacion', label: 'Población' },
  { id: 'muestra', label: 'Muestra' },
  { id: 'unidad', label: 'Unidad de análisis' },
  { id: 'instrumento', label: 'Instrumento' },
  { id: 'validacion', label: 'Validación' },
  { id: 'procedimiento', label: 'Procedimiento' },
  { id: 'referencias', label: 'Referencias' },
  { id: 'cierre', label: 'Síntesis' },
] as const

export type SectionId = (typeof sections)[number]['id']

export const journey = [
  { num: '01', label: 'Método', target: 'metodo' },
  { num: '02', label: 'Diseño', target: 'diseno' },
  { num: '03', label: 'Variables', target: 'variables' },
  { num: '04', label: 'Hipótesis', target: 'hipotesis' },
  { num: '05', label: 'Población', target: 'poblacion' },
  { num: '06', label: 'Muestra', target: 'muestra' },
  { num: '07', label: 'Instrumento', target: 'instrumento' },
  { num: '08', label: 'Procedimiento', target: 'procedimiento' },
]

export interface Source {
  cite: string
  role: string
}

export const method = {
  quantitative: {
    label: 'Enfoque cuantitativo',
    headline: 'Medir con números la relación entre dos variables.',
    text: 'Se mide la relación entre ecosistemas emprendedores y percepción de oportunidades mediante datos numéricos recogidos con un cuestionario estructurado tipo Likert, aplicado directamente a los estudiantes vinculados a incubadoras universitarias de Lima Metropolitana.',
    sources: [
      {
        cite: 'Boscán Carroz et al. (2023)',
        role: 'Estudiaron el emprendimiento peruano frente al desarrollo sostenible y procesaron sus datos con SPSS, lo que permite comparar magnitudes y establecer relaciones de manera objetiva.',
      },
      {
        cite: 'Rubio Hernández et al. (2024)',
        role: 'Sostienen que el enfoque cuantitativo es pertinente para valorar competencias y actitudes del universitario frente al emprendimiento con instrumentos estandarizados.',
      },
    ] as Source[],
  },
  deductive: {
    label: 'Método deductivo',
    headline: 'Partir de la teoría y llevarla a los datos.',
    text: 'Se parte de teorías consolidadas para luego contrastarlas empíricamente en un grupo específico de estudiantes. Las hipótesis se derivan del marco teórico del capítulo anterior y se someten a verificación estadística con la información recogida en campo.',
    sources: [
      {
        cite: 'Stam y Van de Ven (2021)',
        role: 'Teoría base sobre ecosistemas emprendedores.',
      },
      {
        cite: 'Ardichvili et al. (2003)',
        role: 'Teoría base sobre identificación y desarrollo de oportunidades.',
      },
      {
        cite: 'Choque-Yarasca et al. (2025)',
        role: 'Partieron de los dominios de Isenberg (2010) y comprobaron con datos reales su relación con la intención emprendedora de universitarios de Ica.',
      },
    ] as Source[],
  },
  flow: ['Teoría', 'Hipótesis', 'Datos', 'Contraste'],
  closing:
    'Un cuestionario estructurado aplicado a estudiantes de incubadoras limeñas permite contrastar empíricamente la teoría revisada.',
}

export const researchType = {
  headline: 'Investigación *básica*',
  intro:
    'Según su finalidad, la tesis busca generar conocimiento y comprender la relación entre el ecosistema emprendedor universitario y la percepción de oportunidades, sin diseñar todavía una intervención o solución concreta para las incubadoras.',
  definitions: [
    {
      cite: 'Hernández-Sampieri y Mendoza (2018)',
      quote:
        'La investigación básica, también llamada pura o fundamental, amplía el conocimiento científico sobre un fenómeno y deja en segundo plano su aplicación inmediata.',
    },
    {
      cite: 'Arias Odón (2012)',
      quote:
        'Este tipo de estudio se interesa por descubrir principios y relaciones que expliquen un fenómeno, antes que por resolver un problema práctico puntual.',
    },
    {
      cite: 'Ñaupas Paitán et al. (2018)',
      quote:
        'La investigación básica suele servir de insumo para investigaciones aplicadas posteriores, que sí buscan intervenir sobre la realidad estudiada.',
    },
  ],
  application:
    'Esta tesis se limita a describir y relacionar estadísticamente ambas variables. La propuesta de mejora para las incubadoras quedaría para un estudio aplicado posterior.',
}

export interface DesignCriterion {
  kicker: string
  value: string
  summary: string
  definitions: { cite: string; text: string }[]
  application: string
}

export const design: DesignCriterion[] = [
  {
    kicker: 'Según su alcance',
    value: 'Descriptivo correlacional',
    summary: 'Describe ambas variables y mide si existe asociación estadística entre ellas.',
    definitions: [
      {
        cite: 'Hernández-Sampieri y Mendoza (2018)',
        text: 'El estudio descriptivo especifica propiedades, características y rasgos de un fenómeno; el correlacional, además, evalúa el grado de asociación entre dos o más variables, sin pretender explicar una relación de causa y efecto.',
      },
      {
        cite: 'Ñaupas Paitán et al. (2018)',
        text: 'Un diseño correlacional permite determinar si dos variables están vinculadas y en qué magnitud, sin manipular ninguna de ellas.',
      },
    ],
    application:
      'Primero se describe cómo se percibe el ecosistema y la percepción de oportunidades; luego se determina si la relación es estadísticamente significativa.',
  },
  {
    kicker: 'Según la manipulación',
    value: 'No experimental',
    summary: 'No se interviene ninguna variable; se observan tal como ocurren.',
    definitions: [
      {
        cite: 'Arias Odón (2012)',
        text: 'En un diseño no experimental el investigador no provoca ni controla intencionalmente ninguna variable: observa el fenómeno tal como se presenta en su contexto natural.',
      },
      {
        cite: 'Hernández-Sampieri y Mendoza (2018)',
        text: 'Las variables ya existen antes del estudio y el investigador solo las mide, sin intervenir sobre ellas.',
      },
    ],
    application:
      'No se interviene el ecosistema de las incubadoras ni la manera en que el estudiante percibe las oportunidades.',
  },
  {
    kicker: 'Según la temporalidad',
    value: 'Transversal',
    summary: 'Los datos se recogen una sola vez, durante 2026.',
    definitions: [
      {
        cite: 'Ñaupas Paitán et al. (2018)',
        text: 'Un estudio transversal recoge la información en un único momento del tiempo, a diferencia del longitudinal, que observa a los mismos sujetos durante varios periodos.',
      },
      {
        cite: 'Arias Odón (2012)',
        text: 'Resulta apropiado cuando interesa conocer el estado de una o más variables en un momento determinado, sin seguimiento posterior.',
      },
    ],
    application: 'No se volverá a encuestar a los mismos estudiantes en una fecha posterior.',
  },
  {
    kicker: 'Según la fuente',
    value: 'De campo y documental',
    summary: 'Cuestionario propio, interpretado con el marco teórico revisado.',
    definitions: [
      {
        cite: 'Baena Paz (2017)',
        text: 'La investigación de campo obtiene el dato directamente de la realidad donde ocurre el fenómeno, mediante instrumentos como la encuesta o la entrevista.',
      },
      {
        cite: 'Arias Odón (2012)',
        text: 'La investigación documental se apoya en fuentes bibliográficas, hemerográficas y otros materiales ya existentes sobre el tema.',
      },
    ],
    application:
      'De campo, porque los datos vienen de un cuestionario propio; documental, porque los antecedentes y el marco teórico sirven para discutir los resultados.',
  },
]

export interface Dimension {
  name: string
  authors: string
  indicators: string[]
}

export interface Variable {
  id: 'ecosystem' | 'perception'
  kicker: string
  name: string
  short: string
  conceptual: string
  conceptualCite: string
  operational: string
  items: number
  dimensions: Dimension[]
}

export const variables: Variable[] = [
  {
    id: 'ecosystem',
    kicker: 'Variable 01',
    name: 'Ecosistemas emprendedores',
    short: 'Ecosistema',
    conceptual:
      'Un grupo de actores y factores interdependientes que se coordinan para propiciar el emprendimiento productivo en una región determinada, y que evolucionan junto con el territorio.',
    conceptualCite: 'Stam y Van de Ven (2021), citados en Cuartas Torres y Marín Cardona',
    operational:
      'Se mide a partir de la percepción del propio estudiante sobre la formación, el asesoramiento y la difusión de información que recibe de su incubadora, con escala Likert de cinco puntos: un puntaje mayor indica una percepción más favorable del ecosistema.',
    items: 10,
    dimensions: [
      {
        name: 'Formación e investigación',
        authors: 'Choque-Yarasca et al., 2025 · Isenberg, 2010',
        indicators: [
          'Participación en programas de formación o capacitación emprendedora',
          'Competencias emprendedoras desarrolladas durante la formación universitaria',
          'Utilidad percibida de los talleres o cursos de las incubadoras',
        ],
      },
      {
        name: 'Asesoramiento / mentoría',
        authors: 'Choque-Yarasca et al., 2025 · Astuty et al., 2022 · Isenberg, 2010',
        indicators: [
          'Frecuencia y calidad del acompañamiento de mentores',
          'Confianza generada por el asesoramiento recibido',
          'Validación de la idea de negocio a través de la mentoría',
          'Tipo de apoyo brindado: técnico, estratégico, comercial',
        ],
      },
      {
        name: 'Difusión de información',
        authors: 'Choque-Yarasca et al., 2025 · Ayala-Gaytán et al., 2024',
        indicators: [
          'Conocimiento de casos de éxito difundidos por la incubadora',
          'Canales de difusión de oportunidades y recursos',
          'Visibilidad percibida del ecosistema emprendedor universitario',
          'Influencia de los casos de éxito en la confianza para emprender',
        ],
      },
    ],
  },
  {
    id: 'perception',
    kicker: 'Variable 02',
    name: 'Percepción de oportunidades',
    short: 'Percepción',
    conceptual:
      'Situaciones en las que los recursos, servicios o métodos organizativos pueden ofrecerse con un valor superior al costo necesario para producirlos, y que el individuo identifica gracias a su ingenio personal y sus habilidades cognitivas.',
    conceptualCite: 'Ardichvili, Cardozo y Ray (2003)',
    operational:
      'Se mide a partir de la valoración que el estudiante hace de su conocimiento previo, alerta emprendedora, autoeficacia y creatividad, con la misma escala Likert: un puntaje mayor indica una percepción de oportunidades más desarrollada.',
    items: 12,
    dimensions: [
      {
        name: 'Conocimiento previo',
        authors: 'Espinoza-Torres y Segarra-Oña, 2022 · Shane, 2000',
        indicators: [
          'Experiencia o conocimiento previo del sector o mercado',
          'Formación específica relacionada con el rubro del emprendimiento',
          'Manejo de información técnica relevante para identificar oportunidades',
        ],
      },
      {
        name: 'Alerta emprendedora',
        authors: 'Cenci, Machado y Carvalho, 2022 · Kirzner, 1973',
        indicators: [
          'Sensibilidad ante necesidades o problemas no resueltos del entorno',
          'Capacidad de detectar señales de mercado no percibidas por otros',
          'Rapidez para reconocer cambios o tendencias emergentes',
        ],
      },
      {
        name: 'Autoeficacia',
        authors: 'González-Betanzos et al., 2023 · Bandura, 1977',
        indicators: [
          'Confianza en las propias capacidades para actuar sobre la oportunidad',
          'Percepción de control frente a los retos de emprender',
          'Disposición a asumir riesgos calculados',
        ],
      },
      {
        name: 'Creatividad',
        authors: 'Aranibar Ramos et al., 2022 · Amabile, 1983',
        indicators: [
          'Generación de ideas novedosas a partir de información del entorno',
          'Capacidad de combinar recursos de forma original',
          'Flexibilidad para replantear soluciones ante obstáculos',
        ],
      },
    ],
  },
]

export const hypotheses = {
  general: {
    label: 'Hipótesis general',
    text: 'Existe una relación significativa entre los ecosistemas emprendedores y la percepción de oportunidades para la creación de empresas en estudiantes universitarios con el apoyo de incubadoras en Lima Metropolitana.',
    objective:
      'Analizar la relación entre los ecosistemas emprendedores y la percepción de oportunidades para la creación de empresas en estudiantes universitarios con el apoyo de incubadoras en Lima Metropolitana al año 2026.',
  },
  specific: [
    { id: 'H1', dimension: 'Conocimiento previo', phrase: 'el conocimiento previo' },
    { id: 'H2', dimension: 'Alerta emprendedora', phrase: 'la alerta emprendedora' },
    { id: 'H3', dimension: 'Autoeficacia', phrase: 'la autoeficacia' },
    { id: 'H4', dimension: 'Creatividad', phrase: 'la creatividad' },
  ].map((h) => ({
    ...h,
    text: `Existe una relación significativa entre los ecosistemas emprendedores y ${h.phrase} para la creación de empresas en estudiantes universitarios con el apoyo de incubadoras en Lima Metropolitana.`,
  })),
}

export const incubators = ['USIL Ventures', 'Emprende UP', 'UTEC Ventures']

export const population = {
  text: 'La población está conformada por estudiantes universitarios de Lima Metropolitana vinculados a programas de incubación empresarial, durante el año 2026.',
  undetermined: 'Población de tamaño no determinado',
  undeterminedText:
    'Cada incubadora administra su propia base de datos, así que no existe un registro único con la cantidad exacta de estudiantes. Por eso se trata como población infinita para el cálculo muestral, criterio que siguen Boscán Carroz et al. (2023) al trabajar sin un censo unificado. A diferencia de Rodríguez Matto et al. (2024), que partieron de datos oficiales de consolidación de negocios.',
  include: [
    'Estudiantes matriculados en una universidad de Lima Metropolitana',
    'Vinculados de forma activa o reciente a un programa de incubación',
    'Con disposición a responder voluntariamente el cuestionario',
  ],
  exclude: [
    'Quienes no cursan actualmente estudios universitarios',
    'Quienes nunca han participado en un programa de incubación',
    'Quienes residen fuera de Lima Metropolitana',
  ],
  criteriaNote:
    'Misma lógica de Cordova-Buiza et al. (2023), que delimitaron su muestra para que todos los participantes compartieran una experiencia comparable.',
  samplingLabel: 'Muestreo',
  samplingType: 'Probabilístico · Aleatorio simple',
  samplingText:
    'Cuando USIL Ventures, Emprende UP y UTEC Ventures entreguen su listado de estudiantes activos, cada integrante tendrá la misma probabilidad de ser elegido mediante un sorteo con generador de números al azar, aplicado de forma independiente dentro de cada listado. Cordova-Buiza et al. (2023) reconocen que la dispersión institucional dificulta un muestreo probabilístico puro sobre toda la población; este estudio enfrenta la misma dificultad.',
  probabilistic: ['Aleatorio simple', 'Estratificado', 'Por conglomerados', 'Sistemático'],
  nonProbabilistic: ['Conveniencia', 'Intencional', 'Por cuotas', 'Bola de nieve'],
  extra: 'Ñaupas Paitán et al. (2018) añaden el muestreo mixto, el teórico y el censal.',
}

export const sample = {
  total: 385,
  unit: 'estudiantes',
  formula: { numerator: 'Z² × p × q', denominator: 'e²' },
  params: [
    { symbol: 'Z', value: '1,96', label: 'Confianza del 95 %' },
    { symbol: 'p', value: '0,5', label: 'Proporción de éxito' },
    { symbol: 'q', value: '0,5', label: 'Proporción de fracaso' },
    { symbol: 'e', value: '0,05', label: 'Margen de error del 5 %' },
  ],
  raw: 384.16,
  distribution: [
    { name: incubators[0], n: 128, pct: 33.2 },
    { name: incubators[1], n: 128, pct: 33.2 },
    { name: incubators[2], n: 129, pct: 33.5 },
  ],
  totalPct: 100,
  rounding:
    'Se redondea hacia arriba. La meta se mantiene en 385 sin reducirla, pues una muestra aleatoria simple con estos parámetros arroja siempre un número cercano a 384 o 385.',
  note: 'El reparto es referencial y equitativo, porque aún no se conoce el número exacto de estudiantes activos en cada incubadora. Si alguna cuenta con más disponibles, la distribución se ajusta de forma proporcional, manteniendo siempre la meta total de 385.',
}

export const unit = {
  title: 'El estudio observa a una persona: el *estudiante incubado*',
  text: 'La unidad de análisis es el estudiante universitario vinculado a un programa de incubación empresarial en Lima Metropolitana, porque es quien responde directamente el cuestionario y aporta la información para medir tanto el ecosistema que percibe como su propia capacidad de identificar oportunidades.',
  compare:
    'Choque-Yarasca et al. (2025) y Junes-del Pozo et al. (2025) usan esta misma unidad en estudios con universitarios peruanos, lo que permite comparar los resultados con los hallazgos nacionales existentes.',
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
  technique:
    'Hernández-Sampieri y Mendoza (2018) definen la encuesta como el procedimiento que recoge información de un grupo de personas mediante preguntas estructuradas, sin intervenir sobre su comportamiento. Permite llegar a muchos estudiantes de las tres incubadoras en poco tiempo.',
  facts: [
    { label: 'Técnica', value: 'Encuesta' },
    { label: 'Instrumento', value: 'Cuestionario estructurado' },
    { label: 'Escala', value: 'Likert de 5 puntos' },
  ],
  likert: ['Totalmente en desacuerdo', '', '', '', 'Totalmente de acuerdo'],
  filter:
    'Un bloque inicial de preguntas filtro verifica que el estudiante cumpla los criterios de inclusión.',
}

export const validation = {
  steps: [
    {
      title: 'Construcción',
      text: 'El cuestionario se construye a partir de los indicadores de las dos tablas operacionales.',
    },
    {
      title: 'Juicio de expertos',
      text: 'Al menos tres especialistas, entre metodólogos y conocedores del emprendimiento universitario, revisan claridad, pertinencia y relevancia de cada ítem (Hernández-Sampieri y Mendoza, 2018).',
    },
    {
      title: 'Prueba piloto',
      text: 'Se aplica a un grupo reducido de estudiantes que no formará parte de la muestra final.',
    },
    {
      title: 'Confiabilidad',
      text: 'Se calculan el Alfa de Cronbach y el Omega de McDonald para cada variable, siguiendo a González-Betanzos et al. (2023). Los valores se reportan recién en el capítulo de resultados.',
    },
    {
      title: 'Instrumento listo',
      text: 'Con validez y confiabilidad aceptables, el cuestionario sale al campo.',
    },
  ],
}

export const procedure = [
  {
    title: 'Autorización',
    text: 'Se solicita autorización formal a USIL Ventures, Emprende UP y UTEC Ventures para contactar a sus estudiantes incubados.',
  },
  {
    title: 'Coordinación',
    text: 'Con cada incubadora se define la fecha y el medio de aplicación: formulario en línea o sesiones de mentoría presenciales.',
  },
  {
    title: 'Consentimiento',
    text: 'Cada estudiante recibe el propósito del estudio y da su consentimiento informado y voluntario, con anonimato y confidencialidad; las respuestas se usan solo con fines académicos.',
  },
  {
    title: 'Aplicación',
    text: 'El cuestionario se aplica en el periodo que cada incubadora autorice durante 2026, siguiendo el sorteo aleatorio simple de su listado.',
  },
  {
    title: 'Consolidación',
    text: 'Las respuestas se integran en una base de datos única, depurada de valores perdidos o incoherentes antes del análisis estadístico del siguiente capítulo.',
  },
]

export const synthesis = {
  flow: ['Incubadora', 'Ecosistema emprendedor', 'Estudiante', 'Percepción de oportunidades', 'Evidencia cuantitativa'],
  tags: ['Cuantitativa', 'Deductiva', 'Básica', 'Descriptivo-correlacional', 'No experimental', 'Transversal'],
  thanks: 'Gracias',
}
