export const meta = {
  university: 'Universidad San Ignacio de Loyola',
  faculty: 'Facultad de Ciencias Empresariales',
  eyebrow: 'Seminario de Trabajo de Investigación · Sustentación',
  title: 'Ecosistemas emprendedores y\npercepción de *oportunidades*',
  fullTitle:
    'Ecosistemas emprendedores y percepción de oportunidades para la creación de empresas en estudiantes universitarios con el apoyo de incubadoras en Lima Metropolitana, Perú, al año 2026',
  degree: 'Tesis para optar el Título Profesional de Licenciado en Administración y Emprendimiento',
  subtitle:
    'Del problema a la evidencia: ¿se relaciona el apoyo de una incubadora con la capacidad de ver oportunidades de negocio? Una medición con 57 estudiantes de Lima.',
  author: { name: 'Jesús Daniel Ayllón Napa', orcid: '0000-0002-2089-4916' },
  advisor: { name: 'Dra. África del Valle Calanchez Urribarri', orcid: '0000-0002-9246-9927' },
  career: 'Administración y Emprendimiento',
  place: 'Lima Metropolitana · 2026',
  course: 'Seminario de Trabajo de Investigación',
  year: '2026',
}

/** `min`: minutos sugeridos de exposición (suman ~14). */
export const sections = [
  { id: 'hero', label: 'Inicio', min: 0.5 },
  { id: 'recorrido', label: 'Recorrido', min: 0.25 },
  { id: 'problema', label: 'Problema', min: 1.25 },
  { id: 'marco', label: 'Marco teórico', min: 1 },
  { id: 'hipotesis', label: 'Hipótesis', min: 0.75 },
  { id: 'metodo', label: 'Método', min: 0.75 },
  { id: 'diseno', label: 'Diseño', min: 0.75 },
  { id: 'variables', label: 'Variables', min: 0.75 },
  { id: 'poblacion', label: 'Población', min: 0.75 },
  { id: 'muestra', label: 'Muestra', min: 0.75 },
  { id: 'unidad', label: 'Unidad de análisis', min: 0.25 },
  { id: 'instrumento', label: 'Instrumento', min: 0.5 },
  { id: 'validacion', label: 'Validez y confiabilidad', min: 0.75 },
  { id: 'procedimiento', label: 'Procedimiento', min: 0.75 },
  { id: 'analisis', label: 'Análisis de datos', min: 0.75 },
  { id: 'descriptivo', label: 'Resultados descriptivos', min: 0.75 },
  { id: 'inferencial', label: 'Contraste de hipótesis', min: 1 },
  { id: 'discusion', label: 'Discusión', min: 1 },
  { id: 'conclusiones', label: 'Conclusiones', min: 0.75 },
  { id: 'recomendaciones', label: 'Recomendaciones', min: 0.75 },
  { id: 'referencias', label: 'Referencias', min: 0 },
  { id: 'cierre', label: 'Síntesis', min: 0.25 },
] as const

export type SectionId = (typeof sections)[number]['id']

export const journey = [
  { num: '01', label: 'Problema', target: 'problema' },
  { num: '02', label: 'Marco teórico', target: 'marco' },
  { num: '03', label: 'Hipótesis', target: 'hipotesis' },
  { num: '04', label: 'Método', target: 'metodo' },
  { num: '05', label: 'Procedimiento', target: 'procedimiento' },
  { num: '06', label: 'Resultados', target: 'descriptivo' },
  { num: '07', label: 'Discusión', target: 'discusion' },
  { num: '08', label: 'Conclusiones', target: 'conclusiones' },
]

export interface Source {
  cite: string
  role: string
}

/* ------------------------------------------------------------------ Problema */

export const problem = {
  source: 'Ibáñez y Linares-Torres (2026), Reporte Nacional GEM Perú 2025/2026',
  funnel: [
    { value: 84.2, label: 'identifica oportunidades para emprender' },
    { value: 78.2, label: 'cree tener las capacidades para hacerlo' },
    { value: 19.9, label: 'piensa iniciar un negocio en los próximos tres años' },
    { value: 12.8, label: 'está en actividad emprendedora temprana' },
    { value: 5.3, label: 'logra consolidar su negocio' },
  ],
  facts: [
    { value: '44,9 %', label: 'reconoce que el miedo a fracasar le podría ganar' },
    { value: '46 / 53', label: 'puesto del Perú en el índice NECI de contexto emprendedor' },
  ],
  gap: {
    kicker: 'El vacío',
    text: 'Ningún estudio revisa de forma específica la relación del ecosistema emprendedor con la percepción de oportunidades en sus cuatro dimensiones, en estudiantes de Lima con apoyo de incubadoras.',
    cites: 'Choque-Yarasca et al. (2025) · Paricahua y Padilla (2022) · Cordova-Buiza et al. (2023)',
  },
  question:
    '¿Cuál es la relación entre los ecosistemas emprendedores y la percepción de oportunidades para la creación de empresas en estudiantes universitarios con el apoyo de incubadoras en Lima Metropolitana en el año 2026?',
  justification: [
    {
      kind: 'Teórica',
      text: 'Amplía lo que se sabe sobre ambas variables, que comparten una lógica de interdependencia entre individuo y entorno.',
      cite: 'Stam y Van De Ven (2021) · Ardichvili et al. (2003) · Maguiña-Ballón (2026)',
    },
    {
      kind: 'Práctica',
      text: 'No alcanza con percibir la oportunidad: saber qué componente del ecosistema pesa más permite a las incubadoras usar mejor sus recursos.',
      cite: 'Cáceres et al. (2023) · Cordova-Buiza et al. (2023)',
    },
    {
      kind: 'Metodológica',
      text: 'Un cuestionario con confiabilidad probada queda como referencia para medir estas variables en otras universidades.',
      cite: 'González-Betanzos et al. (2023) · Aiken (1980)',
    },
  ],
}

/* -------------------------------------------------------------- Marco teórico */

export interface Milestone {
  cite: string
  year: string
  text: string
}

export const framework = {
  ecosystem: {
    kicker: 'Variable 01',
    name: 'Ecosistemas emprendedores',
    milestones: [
      { cite: 'Spilling', year: '1996', text: 'El emprendimiento se entiende como un sistema: actores, roles y entorno que determinan el desempeño empresarial de una región.' },
      { cite: 'Isenberg', year: '2010', text: 'Ese entorno se organiza en dominios que deben articularse: financiamiento, cultura, capital humano, mercados, políticas.' },
      { cite: 'Stam y Van De Ven', year: '2021', text: 'Actores y factores interdependientes que se acomodan entre sí para impulsar el emprendimiento productivo en un territorio.' },
    ] as Milestone[],
    dims: 'Formación e investigación · Asesoramiento · Difusión de información',
    anchor: 'Dimensiones tomadas de Choque-Yarasca et al. (2025).',
  },
  perception: {
    kicker: 'Variable 02',
    name: 'Percepción de oportunidades',
    milestones: [
      { cite: 'Kirzner', year: '1973', text: 'El emprendedor se distingue por su alerta: nota oportunidades de ganancia que otros todavía no han visto.' },
      { cite: 'Shane', year: '2000', text: 'La alerta no basta: depende del conocimiento previo que cada persona tiene sobre un mercado o problema.' },
      { cite: 'Ardichvili et al.', year: '2003', text: 'Integran ambos aportes: rasgos personales, redes sociales y conocimiento previo en un solo proceso.' },
    ] as Milestone[],
    dims: 'Conocimiento previo · Alerta emprendedora · Autoeficacia · Creatividad',
    anchor: 'Autoeficacia desde Bandura (1977); creatividad desde el modelo componencial de Amabile (1983).',
  },
  relation:
    'Si el ecosistema aporta formación, asesoramiento y difusión de manera adecuada, el estudiante cuenta con mejores insumos para desarrollar su conocimiento previo, su alerta, su autoeficacia y su creatividad.',
  relationCite: 'Lógica de interdependencia de Stam y Van De Ven (2021)',
  antecedents: [
    { cite: 'Choque-Yarasca et al. (2025)', where: 'Ica, Perú', n: 322, finding: 'Formación, asesoramiento y difusión incidieron en el espíritu emprendedor.' },
    { cite: 'Rodríguez Matto et al. (2024)', where: 'Perú', n: 375, finding: 'Financiamiento y formación empresarial favorecieron la consolidación de negocios.' },
    { cite: 'Paricahua y Padilla (2022)', where: 'Perú', n: 384, finding: 'Un ecosistema sólido favoreció rasgos para generar negocios sostenibles.' },
    { cite: 'Briseño-Aguirre et al. (2024)', where: 'México', n: 1141, finding: 'Cultura, capital humano y mercadotecnia explicaron el 33,8 % de la intención de emprender.' },
    { cite: 'Rubio Hernández et al. (2024)', where: 'España', n: 2458, finding: 'Los estudiantes valoraron a su universidad como ecosistema emprendedor.' },
  ],
}

/* ----------------------------------------------------------------------- Método */

export const method = {
  quantitative: {
    label: 'Enfoque cuantitativo',
    headline: 'Medir con números la relación entre dos variables.',
    text: 'Se mide la relación entre ecosistemas emprendedores y percepción de oportunidades mediante datos numéricos recogidos con un cuestionario estructurado tipo Likert, aplicado a estudiantes vinculados a incubadoras universitarias de Lima Metropolitana.',
    sources: [
      {
        cite: 'Boscán Carroz et al. (2023)',
        role: 'Estudiaron el emprendimiento peruano con este enfoque y procesaron sus datos con SPSS, lo que permite comparar magnitudes y establecer relaciones de manera objetiva.',
      },
      {
        cite: 'Rubio Hernández et al. (2024)',
        role: 'Sostienen que es pertinente para valorar competencias y actitudes del universitario frente al emprendimiento con instrumentos estandarizados.',
      },
    ] as Source[],
  },
  deductive: {
    label: 'Método deductivo',
    headline: 'Partir de la teoría y llevarla a los datos.',
    text: 'Se parte de teorías consolidadas para contrastarlas empíricamente en un grupo específico de estudiantes. Las hipótesis se derivan del marco teórico y se someten a verificación estadística.',
    sources: [
      { cite: 'Stam y Van de Ven (2021)', role: 'Teoría base sobre ecosistemas emprendedores.' },
      { cite: 'Ardichvili et al. (2003)', role: 'Teoría base sobre identificación de oportunidades.' },
      {
        cite: 'Choque-Yarasca et al. (2025)',
        role: 'Partieron de los dominios de Isenberg (2010) y comprobaron con datos reales su relación con la intención emprendedora en Ica.',
      },
    ] as Source[],
  },
  flow: ['Teoría', 'Hipótesis', 'Datos', 'Contraste'],
  closing: 'Un cuestionario estructurado aplicado a estudiantes de incubadoras limeñas permite contrastar empíricamente la teoría revisada.',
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
    kicker: 'Según su finalidad',
    value: 'Investigación básica',
    summary: 'Genera conocimiento sin diseñar todavía una intervención para las incubadoras.',
    definitions: [
      {
        cite: 'Hernández-Sampieri y Mendoza (2018)',
        text: 'La investigación básica, también llamada pura o fundamental, amplía el conocimiento científico sobre un fenómeno y deja en segundo plano su aplicación inmediata.',
      },
      {
        cite: 'Ñaupas Paitán et al. (2018)',
        text: 'Suele servir de insumo para investigaciones aplicadas posteriores, que sí buscan intervenir sobre la realidad estudiada.',
      },
    ],
    application: 'Se describe y relaciona estadísticamente ambas variables; la propuesta de mejora queda para un estudio aplicado posterior.',
  },
  {
    kicker: 'Según su alcance',
    value: 'Descriptivo correlacional',
    summary: 'Describe ambas variables y mide si existe asociación estadística entre ellas.',
    definitions: [
      {
        cite: 'Hernández-Sampieri y Mendoza (2018)',
        text: 'El estudio descriptivo especifica propiedades y rasgos de un fenómeno; el correlacional, además, evalúa el grado de asociación entre variables, sin pretender explicar causa y efecto.',
      },
      {
        cite: 'Ñaupas Paitán et al. (2018)',
        text: 'Un diseño correlacional permite determinar si dos variables están vinculadas y en qué magnitud, sin manipular ninguna de ellas.',
      },
    ],
    application: 'Primero se describe cómo se percibe cada variable; luego se determina si la relación es estadísticamente significativa.',
  },
  {
    kicker: 'Según la manipulación',
    value: 'No experimental',
    summary: 'No se interviene ninguna variable; se observan tal como ocurren.',
    definitions: [
      {
        cite: 'Arias Odón (2012)',
        text: 'El investigador no provoca ni controla intencionalmente ninguna variable: observa el fenómeno tal como se presenta en su contexto natural.',
      },
      {
        cite: 'Hernández-Sampieri y Mendoza (2018)',
        text: 'Las variables ya existen antes del estudio y el investigador solo las mide, sin intervenir sobre ellas.',
      },
    ],
    application: 'No se interviene el ecosistema de las incubadoras ni la manera en que el estudiante percibe las oportunidades.',
  },
  {
    kicker: 'Según la temporalidad',
    value: 'Transversal',
    summary: 'Los datos se recogen una sola vez, durante 2026.',
    definitions: [
      {
        cite: 'Ñaupas Paitán et al. (2018)',
        text: 'La información se recoge en un único momento del tiempo, a diferencia del diseño longitudinal, que observa a los mismos sujetos durante varios periodos.',
      },
      {
        cite: 'Arias Odón (2012)',
        text: 'Resulta apropiado cuando interesa conocer el estado de una o más variables en un momento determinado.',
      },
    ],
    application: 'No se vuelve a encuestar a los mismos estudiantes en una fecha posterior.',
  },
  {
    kicker: 'Según la fuente',
    value: 'De campo y documental',
    summary: 'Cuestionario propio, interpretado con el marco teórico revisado.',
    definitions: [
      {
        cite: 'Baena Paz (2017)',
        text: 'La investigación de campo obtiene el dato directamente de la realidad donde ocurre el fenómeno, mediante instrumentos como la encuesta.',
      },
      {
        cite: 'Arias Odón (2012)',
        text: 'La investigación documental se apoya en fuentes bibliográficas y otros materiales ya existentes sobre el tema.',
      },
    ],
    application: 'De campo, porque los datos vienen de un cuestionario propio; documental, porque antecedentes y marco teórico sirven para discutir los resultados.',
  },
]

/* -------------------------------------------------------------------- Variables */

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
    conceptualCite: 'Stam y Van de Ven (2021)',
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
      'Capacidad del individuo para identificar una idea de negocio a partir de la combinación entre sus rasgos personales, sus redes sociales y su conocimiento previo.',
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
        authors: 'Castillo-Chinchay et al., 2024 · Amabile, 1983',
        indicators: [
          'Generación de ideas novedosas a partir de información del entorno',
          'Capacidad de combinar recursos de forma original',
          'Flexibilidad para replantear soluciones ante obstáculos',
        ],
      },
    ],
  },
]

/* ------------------------------------------------------------------- Hipótesis */

const specificDims = [
  { id: 'H1', dimension: 'Conocimiento previo', phrase: 'el conocimiento previo', rho: 0.664 },
  { id: 'H2', dimension: 'Alerta emprendedora', phrase: 'la alerta emprendedora', rho: 0.631 },
  { id: 'H3', dimension: 'Autoeficacia', phrase: 'la autoeficacia', rho: 0.584 },
  { id: 'H4', dimension: 'Creatividad', phrase: 'la creatividad', rho: 0.638 },
]

export const hypotheses = {
  general: {
    label: 'Hipótesis general',
    text: 'Existe una relación significativa entre los ecosistemas emprendedores y la percepción de oportunidades para la creación de empresas en estudiantes universitarios con el apoyo de incubadoras en Lima Metropolitana.',
    objective:
      'Analizar la relación entre los ecosistemas emprendedores y la percepción de oportunidades para la creación de empresas en estudiantes universitarios con el apoyo de incubadoras en Lima Metropolitana al año 2026.',
    rho: 0.729,
  },
  specific: specificDims.map((h) => ({
    ...h,
    text: `Existe una relación significativa entre los ecosistemas emprendedores y ${h.phrase} para la creación de empresas en estudiantes universitarios con el apoyo de incubadoras en Lima Metropolitana.`,
    objective: `Determinar la relación entre los ecosistemas emprendedores y ${h.phrase}.`,
  })),
}

/* ------------------------------------------------------------ Población y muestra */

export const population = {
  text: 'Estudiantes universitarios de Lima Metropolitana vinculados a programas de incubación empresarial durante 2026.',
  undetermined: 'Población de tamaño no determinado',
  undeterminedText:
    'Cada incubadora administra su propia base de datos y no existe un registro único con la cantidad exacta de estudiantes. Por eso se trata como población infinita para el cálculo muestral, criterio que siguen Boscán Carroz et al. (2023) al trabajar con emprendimientos sin censo unificado.',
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
  samplingType: 'No probabilístico · Por conveniencia',
  samplingText:
    'Se apoyó en la red de contactos del investigador dentro de tres incubadoras universitarias, codificadas como Incubadora 1, 2 y 3 porque sus representantes pidieron no revelar su nombre. Cada incubadora facilitó el contacto con estudiantes que cumplían los criterios, y ellos decidieron voluntariamente si participar. Al no existir un registro único, Cordova-Buiza et al. (2023) reconocen que un muestreo probabilístico puro es difícil de aplicar.',
  probabilistic: ['Aleatorio simple', 'Estratificado', 'Por conglomerados', 'Sistemático'],
  nonProbabilistic: ['Conveniencia', 'Intencional', 'Por cuotas', 'Bola de nieve'],
  extra: 'Clasificación de Hernández-Sampieri y Mendoza (2018). Ñaupas Paitán et al. (2018) añaden el muestreo mixto, el teórico y el censal.',
  flow: ['Investigador', 'Incubadoras 1, 2 y 3', 'Estudiantes que cumplen criterios', 'Participación voluntaria'],
}

export const sample = {
  referenceTotal: 385,
  actual: 57,
  formula: { numerator: 'Z² × p × q', denominator: 'e²' },
  params: [
    { symbol: 'Z', value: '1,96', label: 'Confianza del 95 %' },
    { symbol: 'p', value: '0,5', label: 'Proporción de éxito' },
    { symbol: 'q', value: '0,5', label: 'Proporción de fracaso' },
    { symbol: 'e', value: '0,05', label: 'Margen de error del 5 %' },
  ],
  raw: 384.16,
  note:
    'El cálculo de 385 estudiantes es la muestra de referencia de la población infinita, repartida de forma equitativa entre las tres incubadoras. La muestra efectiva de este estudio son los 57 estudiantes que respondieron el cuestionario, por lo que los resultados no se generalizan todavía a otras poblaciones.',
  demographics: [
    {
      label: 'Género',
      parts: [
        { name: 'Masculino', pct: 50.9 },
        { name: 'Femenino', pct: 49.1 },
      ],
    },
    {
      label: 'Edad',
      parts: [
        { name: '18 a 20 años', pct: 19.3 },
        { name: '21 a 23 años', pct: 35.1 },
        { name: '24 años a más', pct: 45.6 },
      ],
    },
  ],
  cycle: 'Concentrados entre el octavo y el décimo ciclo: estudiantes con una idea de negocio más madura que se acercan a su incubadora.',
}

export const unit = {
  title: 'El estudio observa a una persona: el *estudiante incubado*',
  text: 'La unidad de análisis es el estudiante universitario vinculado a un programa de incubación empresarial en Lima Metropolitana, porque es quien responde directamente el cuestionario y aporta la información para medir tanto el ecosistema que percibe como su propia capacidad de identificar oportunidades.',
  compare:
    'Choque-Yarasca et al. (2025) y Junes-del Pozo et al. (2025) usan esta misma unidad en estudios con universitarios peruanos, lo que permite comparar los resultados con los hallazgos nacionales.',
  actions: [
    { verb: 'Percibe', object: 'el ecosistema emprendedor' },
    { verb: 'Responde', object: 'el cuestionario' },
    { verb: 'Identifica', object: 'oportunidades de negocio' },
  ],
}

/* ------------------------------------------------------------------ Instrumento */

export const instrument = {
  total: 22,
  ecosystem: 10,
  perception: 12,
  technique:
    'Hernández-Sampieri y Mendoza (2018) definen la encuesta como el procedimiento que recoge información de un grupo de personas mediante preguntas estructuradas, sin intervenir sobre su comportamiento. Arias Odón (2012) describe el cuestionario como su modalidad escrita, en papel o digital.',
  facts: [
    { label: 'Técnica', value: 'Encuesta' },
    { label: 'Instrumento', value: 'Cuestionario de 22 ítems' },
    { label: 'Aplicación', value: 'Virtual · Google Forms' },
  ],
  likert: ['Totalmente en desacuerdo', '', '', '', 'Totalmente de acuerdo'],
  filter: 'Un bloque inicial de preguntas filtro verifica que el estudiante cumpla los criterios de inclusión antes de responder.',
}

export const reliability = {
  rows: [
    { name: 'Ecosistemas emprendedores', items: 10, alpha: 0.869, omega: 0.872 },
    { name: 'Percepción de oportunidades', items: 12, alpha: 0.833, omega: 0.836 },
    { name: 'Instrumento completo', items: 22, alpha: 0.913, omega: 0.915 },
  ],
  scale: [
    { from: 0.7, to: 0.8, label: 'Aceptable' },
    { from: 0.8, to: 0.9, label: 'Bueno' },
    { from: 0.9, to: 1, label: 'Excelente' },
  ],
  scaleCite: 'Escala de interpretación de Hernández-Sampieri y Mendoza (2018)',
  steps: [
    {
      title: 'Construcción',
      text: 'El cuestionario nace de los indicadores de las dos tablas operacionales: 22 ítems con escala Likert de cinco puntos.',
      status: 'hecho',
    },
    {
      title: 'Prueba piloto',
      text: 'Se aplica a los primeros 57 estudiantes que respondieron el cuestionario.',
      status: 'hecho',
    },
    {
      title: 'Confiabilidad',
      text: 'En Jamovi: Analizar › Escala › Análisis de fiabilidad. Alfa de Cronbach y, como complemento, Omega de McDonald (1999), que no asume que todos los ítems pesen igual.',
      status: 'hecho',
    },
    {
      title: 'Interpretación',
      text: 'Los coeficientes se leen con la escala de Hernández-Sampieri y Mendoza (2018): aceptable, bueno o excelente.',
      status: 'hecho',
    },
    {
      title: 'Validez de contenido',
      text: 'Juicio de expertos con el coeficiente V de Aiken (1980), que cuantifica el acuerdo entre jueces en claridad, pertinencia y relevancia. Es el siguiente paso de validación.',
      status: 'pendiente',
    },
  ],
}

/* ----------------------------------------------------------------- Procedimiento */

export const procedure = [
  {
    title: 'Elaboración',
    text: 'Se construye el cuestionario estructurado a partir de los indicadores de las Tablas 3 y 4.',
  },
  {
    title: 'Difusión',
    text: 'El formulario de Google Forms se comparte con estudiantes de las tres incubadoras, contactados directamente por el investigador. Ninguna entregó un listado oficial de sus estudiantes.',
  },
  {
    title: 'Participación voluntaria',
    text: 'Cada estudiante lee el propósito de la investigación y acepta el consentimiento informado incluido al inicio del cuestionario antes de decidir si participa.',
  },
  {
    title: 'Depuración y procesamiento',
    text: 'Las respuestas se descargan a una hoja de Excel, se depuran los casos sin consentimiento o con datos incoherentes y se procesan en Jamovi.',
  },
]

export const ethics = {
  intro: 'Principios éticos que señalan Hernández-Sampieri y Mendoza (2018) y Ñaupas Paitán et al. (2018) para toda investigación con seres humanos.',
  items: [
    { name: 'Consentimiento informado', text: 'Voluntario, aceptado antes de responder.' },
    { name: 'Confidencialidad', text: 'El cuestionario nunca pregunta a qué incubadora pertenece el estudiante ni el nombre de su emprendimiento.' },
    { name: 'Beneficencia', text: 'La participación no representa ningún riesgo para el encuestado.' },
    { name: 'Transparencia', text: 'La base de datos queda disponible para revisión si la universidad lo solicita.' },
  ],
}

/* ------------------------------------------------------------- Análisis de datos */

export const analysis = {
  intro:
    'Todo el procesamiento se hizo en Jamovi, con cuatro decisiones encadenadas: cada una determina la siguiente.',
  steps: [
    {
      kicker: 'Paso 1',
      title: 'Baremos de tres niveles',
      text: 'Se suman los ítems de cada estudiante y el rango observado se divide entre tres para fijar los cortes bajo, medio y alto. El mismo procedimiento se repite para cada variable y cada dimensión.',
      cite: 'Mismo procedimiento para las 2 variables y las 7 dimensiones',
    },
    {
      kicker: 'Paso 2',
      title: 'Prueba de normalidad',
      text: 'Kolmogorov-Smirnov con corrección de Lilliefors, recomendada para muestras de más de 50 casos (n = 57). Solo los ecosistemas emprendedores resultaron normales.',
      cite: 'Jamovi · p < 0,05 indica distribución no normal',
    },
    {
      kicker: 'Paso 3',
      title: 'Elección del coeficiente',
      text: 'Como no todas las variables distribuyen de forma normal, se usa el coeficiente de Spearman para las cinco hipótesis: no exige normalidad y mantiene un único criterio para todas las relaciones.',
      cite: 'Spearman en lugar de Pearson',
    },
    {
      kicker: 'Paso 4',
      title: 'Contraste de hipótesis',
      text: 'Se calcula rho con su valor p en Jamovi (Regresión › Correlación › Matriz de correlación). Si p < 0,05 se rechaza la hipótesis nula y se acepta la hipótesis de investigación.',
      cite: 'Cinco contrastes: uno general y cuatro específicos',
    },
  ],
  baremo: { min: 27, max: 50, range: 23, step: 7.67, cuts: [34.7, 42.3] },
  normality: [
    { name: 'Ecosistemas emprendedores', d: 0.078, p: 0.524, normal: true },
    { name: 'Percepción de oportunidades', d: 0.119, p: 0.044, normal: false },
    { name: 'Conocimiento previo', d: 0.137, p: 0.009, normal: false },
    { name: 'Alerta emprendedora', d: 0.127, p: 0.022, normal: false },
    { name: 'Autoeficacia', d: 0.155, p: 0.002, normal: false },
    { name: 'Creatividad', d: 0.158, p: 0.001, normal: false },
  ],
}

/* ------------------------------------------------------------------- Resultados */

export interface LevelRow {
  name: string
  low: number
  mid: number
  high: number
}

export const levels = {
  n: 57,
  ecosystem: {
    total: { name: 'Ecosistemas emprendedores', low: 13, mid: 29, high: 15 } as LevelRow,
    dims: [
      { name: 'Formación e investigación', low: 15, mid: 23, high: 19 },
      { name: 'Asesoramiento / mentoría', low: 12, mid: 23, high: 22 },
      { name: 'Difusión de información', low: 16, mid: 30, high: 11 },
    ] as LevelRow[],
    insights: [
      { title: '77,2 % en nivel medio o alto', text: 'La mayoría percibe un ecosistema que va en buen camino de consolidarse; el 22,8 % lo percibe bajo.' },
      { title: 'La mentoría destaca', text: 'Asesoramiento es la dimensión con más estudiantes en nivel alto (38,6 %), incluso un poco por encima de la formación (33,3 %).' },
    ],
  },
  perception: {
    total: { name: 'Percepción de oportunidades', low: 16, mid: 29, high: 12 } as LevelRow,
    dims: [
      { name: 'Conocimiento previo', low: 15, mid: 23, high: 19 },
      { name: 'Alerta emprendedora', low: 6, mid: 35, high: 16 },
      { name: 'Autoeficacia', low: 16, mid: 18, high: 23 },
      { name: 'Creatividad', low: 21, mid: 26, high: 10 },
    ] as LevelRow[],
    insights: [
      { title: 'La alerta es la mejor percibida', text: '61,4 % en nivel medio y apenas 10,5 % en nivel bajo.' },
      { title: 'La creatividad es la más débil', text: 'Concentra más estudiantes en nivel bajo (36,8 %): un vacío concreto para las incubadoras.' },
    ],
  },
}

export interface Relation {
  id: 'general' | 'H1' | 'H2' | 'H3' | 'H4'
  label: string
  yLabel: string
  col: number
  rho: number
  yMin: number
  yMax: number
  caption: string
}

export const relations: Relation[] = [
  { id: 'general', label: 'Percepción de oportunidades', yLabel: 'Percepción de oportunidades', col: 8, rho: 0.729, yMin: 35, yMax: 60, caption: 'Relación positiva y considerable: a mejor ecosistema percibido, mayor percepción de oportunidades.' },
  { id: 'H1', label: 'Conocimiento previo', yLabel: 'Conocimiento previo', col: 4, rho: 0.664, yMin: 7, yMax: 16, caption: 'Moderada. Es el vínculo más cercano al ecosistema entre las cuatro dimensiones.' },
  { id: 'H2', label: 'Alerta emprendedora', yLabel: 'Alerta emprendedora', col: 5, rho: 0.631, yMin: 6, yMax: 16, caption: 'Moderada. Quien percibe un ecosistema más sólido está más atento a lo que el mercado no cubre.' },
  { id: 'H3', label: 'Autoeficacia', yLabel: 'Autoeficacia', col: 6, rho: 0.584, yMin: 7, yMax: 16, caption: 'Moderada y la más baja: la confianza depende también de logros personales previos.' },
  { id: 'H4', label: 'Creatividad', yLabel: 'Creatividad', col: 7, rho: 0.638, yMin: 8, yMax: 16, caption: 'Moderada. La creatividad también se cultiva desde el entorno institucional.' },
]

/* ------------------------------------------------------------------- Discusión */

export interface Echo {
  cite: string
  text: string
}

export interface DiscussionStep {
  kicker: string
  title: string
  rho: number
  finding: string
  echoes: Echo[]
  twist: string
}

export const discussion: DiscussionStep[] = [
  {
    kicker: 'Objetivo general',
    title: 'Ecosistema y percepción de oportunidades',
    rho: 0.729,
    finding: 'Relación positiva y considerable. Confirma que los elementos de un ecosistema actúan de forma interdependiente para habilitar el reconocimiento de oportunidades.',
    echoes: [
      { cite: 'Stam y Van De Ven (2021)', text: 'Los elementos del ecosistema se condicionan entre sí para habilitar el emprendimiento.' },
      { cite: 'Queissner et al. (2025)', text: 'Comprobaron esa lógica de forma empírica en 257 ecosistemas de distintas regiones del mundo.' },
      { cite: 'Choque-Yarasca et al. (2025)', text: 'Formación, asesoramiento y difusión incidieron en el espíritu emprendedor de universitarios de Ica.' },
    ],
    twist: 'Los antecedentes miden desenlaces posteriores (espíritu emprendedor, consolidación de negocios, fundar una empresa: Ayala-Gaytán et al., 2024). Esta tesis mide la percepción, un paso previo que ayuda a explicar por qué esa conducta llega después.',
  },
  {
    kicker: 'Objetivo específico 1',
    title: 'Conocimiento previo',
    rho: 0.664,
    finding: 'La dimensión con el vínculo más cercano al ecosistema. La formación y la información de la incubadora son el insumo que permite reconocer una oportunidad.',
    echoes: [
      { cite: 'Shane (2000)', text: 'El conocimiento previo determina en buena medida qué oportunidades identifica una persona.' },
      { cite: 'Adeel et al. (2023)', text: 'En estudiantes de educación superior, el conocimiento previo fue lo que más activó su alerta y motivación.' },
      { cite: 'Espinoza-Torres y Segarra-Oña (2022)', text: 'El conocimiento es un activo central para que una persona llegue a emprender.' },
    ],
    twist: 'Sugiere que la formación no es un requisito administrativo: es la base sobre la que se apoyan las demás dimensiones.',
  },
  {
    kicker: 'Objetivo específico 2',
    title: 'Alerta emprendedora',
    rho: 0.631,
    finding: 'Un ecosistema más sólido se asocia con estar más atento a necesidades de mercado que nadie ha cubierto.',
    echoes: [
      { cite: 'Araujo et al. (2023)', text: 'La alerta sigue siendo uno de los predictores más consistentes del reconocimiento de oportunidades.' },
      { cite: 'Cenci et al. (2022)', text: 'En Brasil, la alerta es un constructo multidimensional ligado a la intención de crecimiento de microempresarios.' },
    ],
    twist: 'La diferencia está en a quién se mide: aquellos trabajaron con microempresarios con negocio en marcha; aquí, con estudiantes que aún exploran su idea.',
  },
  {
    kicker: 'Objetivo específico 3',
    title: 'Autoeficacia',
    rho: 0.584,
    finding: 'La relación más baja de las cuatro, aunque significativa. La incubadora forma y asesora, pero no reemplaza los logros personales que sostienen la confianza.',
    echoes: [
      { cite: 'Bandura (1977)', text: 'La autoeficacia se construye sobre todo con logros personales previos.' },
      { cite: 'González-Betanzos et al. (2023)', text: 'La confianza en las propias capacidades depende de procesos más personales e internos del estudiante.' },
      { cite: 'Laydes et al. (2024)', text: 'Con 701 universitarios, la autoeficacia fue decisiva para su desempeño emprendedor.' },
    ],
    twist: 'Que estudios separados por más de cuarenta años coincidan refuerza la explicación del resultado más bajo.',
  },
  {
    kicker: 'Objetivo específico 4',
    title: 'Creatividad',
    rho: 0.638,
    finding: 'Un buen acompañamiento se asocia con generar ideas de negocio más variadas y menos convencionales.',
    echoes: [
      { cite: 'Amabile (1983)', text: 'La creatividad no depende solo de la persona, también del ambiente que la rodea.' },
      { cite: 'Wach y Bilan (2023)', text: 'Con 719 estudiantes de Cracovia, la creatividad explicó buena parte de su intención de emprender.' },
      { cite: 'Castillo-Chinchay et al. (2024)', text: 'En Lima Norte hallaron una relación de 0,741 entre creatividad e intención emprendedora, valor cercano al de esta tesis.' },
    ],
    twist: 'Aquel trabajo mide intención y este, percepción, un paso previo: el vínculo entre creatividad y emprendimiento parece mantenerse a lo largo del proceso.',
  },
]

export const limitations = [
  'Muestra no probabilística: 57 estudiantes de Administración y Emprendimiento con apoyo de una incubadora.',
  'Diseño transversal: no permite ver si la relación cambia a medida que el estudiante avanza.',
  'Cuestionario autoadministrado: no se descarta sesgo de deseabilidad social.',
]

/* ----------------------------------------------------------------- Conclusiones */

export const conclusions = {
  headline: 'Los cinco objetivos se cumplieron y las cinco hipótesis se aceptaron.',
  items: [
    {
      id: 'General',
      name: 'Ecosistema y percepción de oportunidades',
      rho: 0.729,
      meaning: 'Mientras más fuerte percibe el estudiante el apoyo de su incubadora, mayor es su capacidad de identificar oportunidades reales de negocio. La incubadora contribuye en la etapa previa a cualquier decisión de emprender.',
    },
    {
      id: 'OE1',
      name: 'Conocimiento previo',
      rho: 0.664,
      meaning: 'El vínculo más cercano: funciona como cimiento de toda la percepción de oportunidades, más que como simple contenido de curso.',
    },
    {
      id: 'OE4',
      name: 'Creatividad',
      rho: 0.638,
      meaning: 'Se puede cultivar desde el entorno: invertir en espacios que estimulen ideas fortalece directamente la percepción de oportunidades.',
    },
    {
      id: 'OE2',
      name: 'Alerta emprendedora',
      rho: 0.631,
      meaning: 'Notar una oportunidad antes que otros se entrena exponiendo al estudiante a información variada de su entorno empresarial.',
    },
    {
      id: 'OE3',
      name: 'Autoeficacia',
      rho: 0.584,
      meaning: 'La más débil: tiene un componente personal que excede el alcance de cualquier ecosistema institucional, por bien diseñado que esté.',
    },
  ],
  scope:
    'Estas conclusiones corresponden a los 57 estudiantes encuestados, bajo un diseño transversal y una muestra no probabilística: no corresponde generalizarlas todavía.',
  contribution: {
    theory: 'Evidencia del contexto peruano para una relación explorada sobre todo en otros países.',
    practice: 'Una pista sobre qué dimensión del ecosistema conviene reforzar primero.',
  },
}

export const recommendations = [
  {
    to: 'Incubadoras universitarias',
    title: 'Ruta de mentoría en tres etapas',
    text: 'Primero diferenciar una idea de una oportunidad real de mercado; segundo, identificar necesidades del entorno mediante entrevistas u observación directa; recién después, validar el negocio con herramientas como el Business Model Canvas.',
    why: 'Conocimiento previo: rho = 0,664',
    follow: 'Ficha de avance por estudiante, revisada al cierre de cada ciclo.',
  },
  {
    to: 'Incubadoras universitarias',
    title: 'Dos sesiones individuales por ciclo',
    text: 'Un mínimo de dos asesorías individuales por estudiante, dedicadas a retroalimentar una idea de negocio concreta y no a repasar teoría ya vista en charlas grupales.',
    why: 'El conocimiento depende de aplicarlo, no solo de escucharlo',
    follow: 'Registro compartido entre mentores de sesiones por estudiante e idea.',
  },
  {
    to: 'Incubadoras universitarias',
    title: 'Taller de generación de ideas al inicio',
    text: 'Un taller de medio día en el primer mes del ciclo, antes de que se defina la idea, con retos de innovación entre equipos o análisis de casos poco convencionales.',
    why: 'Creatividad: 36,8 % en nivel bajo',
    follow: 'Cada estudiante registra al menos dos ideas nuevas; el mentor las revisa en la siguiente sesión.',
  },
  {
    to: 'Futuras investigaciones',
    title: 'Más variables personales y más muestra',
    text: 'Explorar si la relación con la autoeficacia cambia al incorporar tolerancia al riesgo, experiencia laboral previa o negocios informales, mediante un modelo de regresión. Ampliar la muestra y comparar incubadoras de distintas universidades.',
    why: 'Autoeficacia: rho = 0,584, la más débil',
    follow: 'Regresión con las dimensiones del ecosistema ya medidas.',
  },
]

export const synthesis = {
  flow: ['Incubadora', 'Ecosistema emprendedor', 'Estudiante', 'Percepción de oportunidades', 'Evidencia: rho = 0,729'],
  tags: ['Cuantitativa', 'Deductiva', 'Básica', 'Descriptivo-correlacional', 'No experimental', 'Transversal'],
  thanks: 'Gracias',
}
