/**
 * Profesionales que dan las supervisiones.
 *
 * Integran la Red Federal de Supervisión en Trabajo Social, impulsada
 * por Innova. Alimenta el carrusel de la pestaña "Supervisión
 * Profesional" en /servicios y la página de perfil
 * /servicios/supervisiones/:slug.
 *
 * Fuente: "CV abreviados para página" (versión editorial unificada que
 * envió Innova en noviembre de 2026), con correcciones de forma.
 *
 * Cómo sumar o editar un profesional:
 *   1. Copiá un bloque { ... } y completá los campos.
 *   2. `slug` es la parte final de la URL: minúsculas, sin acentos ni
 *      espacios (ej.: 'laura-lombardi'). Tiene que ser único.
 *   3. Foto: guardala en public/supervisores/ (vertical 4:5, 800×1000 px,
 *      en .webp de menos de 200 KB, SIN la franja con el nombre) y poné la
 *      ruta empezando con /supervisores/. Si `foto` queda en null se
 *      muestran las iniciales.
 *   4. El orden del array es el orden del carrusel.
 *
 * Campos:
 *   slug         → identificador para la URL (obligatorio).
 *   nombre       → nombre completo (obligatorio).
 *   nombreCorto  → cómo se lo nombra en "Sobre …" (si falta, el primer nombre).
 *   titulo       → título de grado; va debajo del nombre en el perfil.
 *   localidad    → ciudad y provincia, o null si no está confirmada.
 *   resumen      → texto corto de la tarjeta del carrusel (máx. 3 líneas).
 *   foto         → ruta a la foto, o null.
 *   matricula    → número de matrícula, o null para no mostrarla.
 *   areas        → áreas de especialización; se muestran como etiquetas.
 *   bio          → perfil ampliado: un string por párrafo.
 *   formacion    → títulos, posgrados y cursos: un string por ítem.
 *   modalidad    → { encuentro, formato }. Omitilo si no se informa.
 *   activo       → false para ocultarlo sin borrar los datos.
 */

export const supervisores = [
  {
    slug: 'lorena-avellaneda',
    nombre: 'Lorena Avellaneda',
    titulo: 'Lic. en Trabajo Social',
    localidad: 'CABA',
    resumen: 'Salud mental · Trabajo Social Forense · Supervisión interdisciplinaria',
    foto: '/supervisores/lorena-avellaneda.webp',
    matricula: null,
    areas: ['Salud mental', 'Trabajo Social Forense', 'Supervisión interdisciplinaria'],
    bio: [
      'Su experiencia comprende la salud mental, la intervención sociojurídica y la gestión institucional en contextos de alta complejidad. Ha coordinado equipos interdisciplinarios y desarrollado actividades de docencia universitaria y supervisión de residentes de salud mental y estudiantes de Trabajo Social. Su práctica integra el análisis de las instituciones y una perspectiva crítica orientada a la garantía de derechos.',
    ],
    formacion: [
      'Licenciada en Trabajo Social',
      'Especialista en Políticas y Gestión en Salud Mental',
      'Formación de posgrado en Trabajo Social Forense y Derechos Humanos',
    ],
    activo: true,
  },
  {
    slug: 'esteban-damian-martin',
    nombre: 'Esteban Damián Martin',
    nombreCorto: 'Esteban',
    titulo: 'Lic. en Trabajo Social',
    localidad: 'CABA',
    resumen: 'Salud mental · Intervención sociojurídica familiar · Gestión de servicios',
    foto: '/supervisores/esteban-damian-martin.webp',
    matricula: null,
    areas: ['Salud mental', 'Intervención sociojurídica familiar', 'Gestión de servicios'],
    bio: [
      'Su experiencia articula el campo forense, la salud mental y el abordaje de procesos vinculares. Ha desarrollado tareas de gestión y coordinación de servicios en ámbitos hospitalarios y penitenciarios, así como actividades de supervisión profesional y formación de residentes. Participa también en docencia universitaria e investigación vinculadas con la intervención sociojurídica y la salud mental.',
    ],
    formacion: [
      'Licenciado en Trabajo Social',
      'Formación de posgrado en Trabajo Social Forense, Salud Mental Comunitaria, gestión de servicios de salud mental y criminología',
    ],
    activo: true,
  },
  {
    slug: 'maria-eva-sanz',
    nombre: 'María Eva Sanz',
    nombreCorto: 'María Eva',
    titulo: 'Lic. en Trabajo Social',
    localidad: 'CABA',
    resumen: 'Violencia familiar y de género · Masculinidades · Supervisión de equipos',
    foto: '/supervisores/maria-eva-sanz.webp',
    matricula: null,
    areas: ['Violencia familiar y de género', 'Masculinidades', 'Supervisión de equipos'],
    bio: [
      'Con más de 30 años de experiencia en violencia familiar y de género, ha desarrollado una práctica especialmente orientada al abordaje de varones que ejercen violencia. Cuenta con antecedentes en supervisión de equipos y dispositivos de intervención, docencia universitaria e investigación. Su labor incluye la articulación de redes profesionales nacionales e internacionales y la formación en abordajes grupales.',
    ],
    formacion: [
      'Licenciada en Trabajo Social',
      'Especialista en Violencia Familiar',
      'Magíster en Investigación Integrativa',
    ],
    activo: true,
  },
  {
    slug: 'paola-andrea-quiroga',
    nombre: 'Paola Andrea Quiroga',
    nombreCorto: 'Paola',
    titulo: 'Lic. en Trabajo Social',
    localidad: 'CABA',
    resumen: 'Trabajo Social Forense · Violencia institucional · Supervisión profesional',
    foto: '/supervisores/paola-andrea-quiroga.webp',
    matricula: null,
    areas: ['Trabajo Social Forense', 'Violencia institucional', 'Supervisión profesional'],
    bio: [
      // PENDIENTE (Innova): confirmar "presidente" o "presidenta".
      'Su experiencia se concentra en el ámbito sociojurídico, particularmente en la intervención pericial, el acceso a la justicia y las situaciones de violencia institucional. Desarrolla actividades de docencia universitaria, formación profesional e investigación vinculadas con la especificidad del Trabajo Social Forense. También trabaja en procesos grupales y supervisión profesional, articulando el análisis crítico de las prácticas con sus dimensiones metodológicas y ético-políticas. Fue presidente de la Federación Argentina de Asociaciones Profesionales de Servicio Social (FAAPSS) y del Consejo Profesional de Trabajo Social de CABA.',
    ],
    formacion: [
      'Licenciada en Trabajo Social',
      'Formación de posgrado en Trabajo Social Forense, Supervisión, Criminología y Seguridad Ciudadana',
    ],
    activo: true,
  },
  {
    slug: 'roxana-isabel-bello',
    nombre: 'Roxana Isabel Bello',
    nombreCorto: 'Roxana',
    titulo: 'Lic. en Trabajo Social',
    localidad: 'CABA',
    resumen: 'Salud mental · Intervención sociojurídica · Gestión institucional',
    foto: '/supervisores/roxana-isabel-bello.webp',
    matricula: null,
    areas: ['Salud mental', 'Intervención sociojurídica', 'Gestión institucional'],
    bio: [
      'Con más de 30 años de experiencia en ámbitos hospitalarios y judiciales, su práctica articula salud mental, intervención sociojurídica y políticas sociales. Cuenta con antecedentes en gestión institucional y abordaje de situaciones de crisis y alta complejidad. Ha desarrollado tareas de supervisión profesional, formación de residentes y docencia, con una perspectiva interdisciplinaria sobre los procesos de intervención.',
    ],
    formacion: [
      'Licenciada en Trabajo Social',
      'Magíster en Intervención Social',
      'Especialista en Diseño y Gestión de Políticas Públicas',
    ],
    activo: true,
  },
  {
    slug: 'maria-isabel-gonzalez',
    nombre: 'María Isabel González',
    nombreCorto: 'Isabel',
    titulo: 'Dra. en Trabajo Social',
    localidad: 'Mar del Plata, Buenos Aires',
    resumen: 'Trabajo Social Forense · Justicia penal juvenil · Violencias de género',
    foto: '/supervisores/maria-isabel-gonzalez.webp',
    matricula: null,
    areas: ['Trabajo Social Forense', 'Justicia penal juvenil', 'Violencias de género'],
    bio: [
      'Su trayectoria se desarrolla en la Defensa Pública de la provincia de Buenos Aires, con experiencia en intervención pericial penal, responsabilidad penal juvenil y violencias de género. Participa en formación profesional, supervisión de prácticas y dirección de tesis. Su producción académica aborda los desafíos del trabajo interdisciplinario en el ámbito judicial y las particularidades de la intervención sociojurídica.',
    ],
    formacion: [
      'Licenciada en Servicio Social y Procuración',
      'Doctora en Trabajo Social',
      'Formación de posgrado en Supervisión en Trabajo Social',
    ],
    activo: true,
  },
  {
    slug: 'hernan-gabriel-franco',
    nombre: 'Hernán Gabriel Franco',
    nombreCorto: 'Hernán',
    titulo: 'Lic. en Servicio Social',
    localidad: 'Pergamino, Buenos Aires',
    resumen: 'Políticas sociales · Gestión socioeducativa · Intervención territorial',
    foto: '/supervisores/hernan-gabriel-franco.webp',
    matricula: null,
    areas: ['Políticas sociales', 'Gestión socioeducativa', 'Intervención territorial'],
    bio: [
      'Su experiencia se centra en políticas sociales municipales, gestión de dispositivos socioeducativos e intervención territorial. Dirige el Programa Cabaña Joven de Pergamino y cuenta con antecedentes en coordinación de equipos y trabajo institucional. Desarrolla actividades de docencia y producción académica, con especial interés en el análisis de las prácticas profesionales, las subjetividades y los procesos de intervención social.',
    ],
    formacion: [
      'Licenciado en Servicio Social',
      'Maestrando en Trabajo Social',
      'Formación de posgrado en Supervisión en Trabajo Social',
    ],
    activo: true,
  },
  {
    slug: 'silvia-fossini',
    nombre: 'Silvia Fossini',
    titulo: 'Lic. en Trabajo Social',
    localidad: 'San Antonio de Arredondo, Córdoba',
    resumen: 'Políticas sociales · Gestión en salud · Sistematización de prácticas',
    foto: '/supervisores/silvia-fossini.webp',
    matricula: null,
    areas: ['Políticas sociales', 'Gestión en salud', 'Sistematización de prácticas'],
    bio: [
      'Con más de 40 años de experiencia, ha desarrollado tareas de gestión de políticas públicas y conducción de servicios hospitalarios, además de desempeñarse en espacios de gestión política. Su actividad académica y su participación en organizaciones profesionales se vinculan con el análisis crítico de las prácticas, las condiciones laborales y la dimensión ético-política del ejercicio del Trabajo Social.',
    ],
    formacion: [
      'Licenciada en Trabajo Social',
      'Diplomada en Criminología y Criminalística',
      'Diplomada en Sistematización de la Práctica',
      'Formación de posgrado en Supervisión en Trabajo Social',
    ],
    activo: true,
  },
  {
    slug: 'jorgelina-luz-maria-schmidt',
    nombre: 'Jorgelina Luz María Schmidt',
    nombreCorto: 'Jorgelina',
    titulo: 'Lic. en Trabajo Social',
    localidad: 'Granadero Baigorria, Santa Fe',
    resumen: 'Salud mental comunitaria · Atención primaria de la salud · Gestión territorial',
    foto: '/supervisores/jorgelina-luz-maria-schmidt.webp',
    matricula: null,
    areas: ['Salud mental comunitaria', 'Atención primaria de la salud', 'Gestión territorial'],
    bio: [
      'Su experiencia comprende la salud pública y la atención primaria, con énfasis en gestión territorial, coordinación de equipos y abordaje comunitario de problemáticas complejas. Interviene en situaciones de violencia armada en Rosario mediante estrategias sociosanitarias y trabajo interdisciplinario. Es docente de la Universidad Nacional de Rosario y desarrolla una práctica orientada al análisis institucional y la articulación comunitaria.',
    ],
    formacion: [
      'Licenciada en Trabajo Social',
      'Formación de posgrado y residencia interdisciplinaria en Salud Mental',
      'Formación de posgrado en Supervisión en Trabajo Social',
    ],
    activo: true,
  },
  {
    slug: 'juan-ignacio-irigoitia',
    nombre: 'Juan Ignacio Irigoitía',
    nombreCorto: 'Juan',
    titulo: 'Lic. en Trabajo Social',
    localidad: 'Pergamino, Buenos Aires',
    resumen: 'Gestión de políticas sociales · Intervención territorial · Diversidad sexual y de género',
    foto: '/supervisores/juan-ignacio-irigoitia.webp',
    matricula: null,
    areas: ['Gestión de políticas sociales', 'Intervención territorial', 'Diversidad sexual y de género'],
    bio: [
      'Su experiencia abarca la gestión de políticas sociales, la intervención territorial y la conducción institucional en organismos municipales, servicios de salud y PAMI. Desarrolla actividades de docencia, investigación y formación profesional, con aportes sobre intervención social y diversidad sexual y de género. Fue presidente del Colegio de Trabajadores Sociales de Pergamino, desde donde participó en espacios de organización profesional.',
    ],
    formacion: [
      'Licenciado en Trabajo Social',
      'Maestrando en Trabajo Social e Investigación Social',
      'Formación de posgrado en Supervisión en Trabajo Social',
    ],
    activo: true,
  },
  {
    slug: 'gabriela-elvira-vinas',
    nombre: 'Gabriela Elvira Viñas',
    nombreCorto: 'Gabriela',
    titulo: 'Lic. en Servicio Social',
    localidad: 'Toay, La Pampa',
    resumen: 'Salud mental comunitaria · Maltrato infantojuvenil · Supervisión profesional',
    foto: '/supervisores/gabriela-elvira-vinas.webp',
    matricula: null,
    areas: ['Salud mental comunitaria', 'Maltrato infantojuvenil', 'Supervisión profesional'],
    bio: [
      'Con más de 30 años de experiencia en salud pública, se ha especializado en salud mental comunitaria y salud mental infantojuvenil. Su práctica incluye el abordaje de situaciones de maltrato infantil y adolescente, la intervención clínica y comunitaria y la coordinación de dispositivos grupales. Cuenta también con formación metodológica y experiencia en equipos interdisciplinarios desde una perspectiva de derechos.',
    ],
    formacion: [
      'Licenciada en Servicio Social',
      'Especialista en Salud Mental Comunitaria',
      'Especialista en Metodología de la Investigación Científica y Técnica',
      'Formación de posgrado en Supervisión en Trabajo Social',
    ],
    activo: true,
  },
  {
    slug: 'diego-martin-barla',
    nombre: 'Diego Martín Barla',
    nombreCorto: 'Diego',
    titulo: 'Lic. en Trabajo Social',
    localidad: 'San Juan',
    resumen: 'Salud pública y salud mental · Discapacidad · Género y masculinidades',
    foto: '/supervisores/diego-martin-barla.webp',
    matricula: null,
    areas: ['Salud pública y salud mental', 'Discapacidad', 'Género y masculinidades'],
    bio: [
      'Su experiencia abarca la salud pública, la salud mental, la discapacidad y la intervención comunitaria. Desarrolla actividades de docencia y formación profesional, con aportes sobre la dimensión ético-política del Trabajo Social y los informes sociales. Fue presidente de la Federación Argentina de Asociaciones Profesionales de Servicio Social (FAAPSS) y del Colegio Profesional de Trabajo Social de San Juan.',
    ],
    formacion: [
      'Licenciado en Trabajo Social',
      'Posgrado en Género y Masculinidades',
      'Posgrado en Supervisión en Trabajo Social',
    ],
    activo: true,
  },
  {
    slug: 'lucila-miramontes',
    nombre: 'Lucila Miramontes',
    titulo: 'Lic. en Trabajo Social',
    localidad: 'CABA',
    resumen: 'Trabajo Social Forense · Antropología Social · Infancias y adolescencias · Género y diversidades',
    foto: '/supervisores/lucila-miramontes.webp',
    matricula: null,
    areas: [
      'Trabajo Social Forense',
      'Antropología Social',
      'Infancias y adolescencias',
      'Género y diversidades',
      'Planificación y políticas públicas',
    ],
    bio: [
      'Su práctica se centra en problemáticas de género, familias, infancias y adolescencias, con experiencia en intervención sociojurídica y acompañamiento de situaciones familiares complejas. Ha trabajado en planificación y evaluación de políticas sociales. Es docente e investigadora universitaria, con trayectoria en metodología de la investigación, formación profesional y orientación de trabajos académicos.',
    ],
    formacion: [
      'Licenciada en Trabajo Social',
      'Formación académica en Antropología Social, Trabajo Social Forense, Derechos Humanos, Género, Políticas Públicas, Infancias y Adolescencias',
    ],
    activo: true,
  },
  {
    slug: 'pamela-rearte',
    nombre: 'Pamela Rearte',
    titulo: 'Lic. en Trabajo Social',
    localidad: 'La Matanza, Buenos Aires',
    resumen: 'Trabajo Social Forense · Violencia familiar y de género · Infancias y familias',
    foto: '/supervisores/pamela-rearte.webp',
    matricula: null,
    areas: ['Trabajo Social Forense', 'Violencia familiar y de género', 'Infancias y familias'],
    bio: [
      'Su experiencia se desarrolla en el ámbito sociojurídico, especialmente en justicia de familia, intervención pericial y abordaje de situaciones de violencia familiar. Cuenta con antecedentes de intervención con jóvenes en conflicto con la ley penal. Es docente e investigadora de la Universidad Nacional de La Matanza, con producción académica sobre familias, género y diversidad.',
    ],
    formacion: [
      'Licenciada en Trabajo Social',
      'Especialista en Violencia Familiar',
      'Diplomada en Infancia e Instituciones, con orientación jurídico-social',
    ],
    activo: true,
  },
  {
    slug: 'ariela-kliger',
    nombre: 'Ariela Kliger',
    titulo: 'Lic. en Trabajo Social',
    localidad: 'CABA',
    resumen: 'Trabajo Social Forense · Familias y vínculos · Infancias y adopción',
    foto: '/supervisores/ariela-kliger.webp',
    matricula: null,
    areas: ['Trabajo Social Forense', 'Familias y vínculos', 'Infancias y adopción'],
    bio: [
      'Su experiencia se concentra en la justicia de familia, la protección de derechos de niñas, niños y adolescentes y el abordaje de situaciones de violencia familiar. Integra el Cuerpo Interdisciplinario Forense de la Justicia Nacional Civil. Ha intervenido en procesos de adopción, situaciones de maltrato infantojuvenil y acompañamiento de dinámicas familiares complejas, tanto en ámbitos judiciales como en dispositivos de protección.',
    ],
    formacion: [
      'Licenciada en Trabajo Social',
      'Especialista en el abordaje interdisciplinario del maltrato infantojuvenil y la violencia familiar e institucional',
      'Especialista en intervención y estimulación temprana',
      'Formación de posgrado como operadora familiar',
    ],
    activo: true,
  },
  {
    slug: 'ana-elsa-sato',
    nombre: 'Ana Elsa Sato',
    nombreCorto: 'Ana',
    titulo: 'Lic. en Trabajo Social',
    localidad: null, // PENDIENTE (Innova): localidad "a confirmar".
    resumen: 'Clínica vincular y familiar · Maltrato infantojuvenil · Intervención grupal',
    foto: '/supervisores/ana-elsa-sato.webp',
    matricula: null,
    areas: ['Clínica vincular y familiar', 'Maltrato infantojuvenil', 'Intervención grupal'],
    bio: [
      'Su experiencia comprende la clínica vincular, el abordaje del maltrato y abuso sexual infantojuvenil y la intervención con familias y grupos. Integra el equipo interdisciplinario del CIENA y ha coordinado dispositivos de atención a mujeres en situación de violencia de género. Es docente universitaria y autora de publicaciones sobre clínica, vínculos familiares y procesos grupales.',
    ],
    formacion: [
      'Licenciada en Trabajo Social',
      'Magíster en Vínculos, Familia y Diversidad Sociocultural',
      'Especialista en Psicología Vincular',
      'Diplomada en Vínculos, con formación clínica gestáltica',
    ],
    activo: true,
  },
  {
    slug: 'maria-alicia-hugo',
    nombre: 'María Alicia Hugo',
    nombreCorto: 'Alicia',
    titulo: 'Lic. en Trabajo Social',
    localidad: 'Ayacucho, Buenos Aires',
    resumen: 'Trabajo Social Forense · Gestión territorial · Familias y violencia de género',
    foto: '/supervisores/maria-alicia-hugo.webp',
    matricula: null,
    areas: ['Trabajo Social Forense', 'Gestión territorial', 'Familias y violencia de género'],
    bio: [
      // PENDIENTE (Innova): la última oración reescribe las líneas sueltas
      // del PDF ("Co fundadora de TRAMA. Supervisora de ONGs… Perito de
      // Oficio"). "Perito de oficio" se omitió porque ya está dicho antes.
      'Con más de 30 años de experiencia, se ha desempeñado en intervención sociojurídica, políticas públicas y abordaje de situaciones familiares complejas. Actúa como perito auxiliar de la Justicia en los fueros de familia, civil y laboral y trabaja en planificación e implementación de políticas sociales. Desarrolla además consultoría independiente, orientación familiar y actividades de formación profesional. Es cofundadora de TRAMA y supervisa organizaciones vinculadas a la discapacidad que trabajan en convenio con organismos oficiales.',
    ],
    formacion: [
      'Licenciada en Trabajo Social',
      'Especialista en Planificación e Implementación de Políticas Públicas en Estrategias de Abordaje Territorial de Problemáticas Sociales',
      'Diplomada en Violencia de Género',
      'Diplomada en Consumos Problemáticos',
    ],
    activo: true,
  },
  {
    // PENDIENTE (Innova): el PDF habla de 17 integrantes; confirmar que
    // Laura se suma, y su localidad exacta.
    slug: 'laura-lombardi',
    nombre: 'Laura Lombardi',
    titulo: 'Lic. en Trabajo Social',
    localidad: 'Provincia de Buenos Aires',
    resumen: 'Trabajo Social Forense · Familias y vínculos · Infancias y adopción',
    foto: '/supervisores/laura-lombardi.webp',
    matricula: null,
    areas: ['Trabajo Social Forense', 'Familias y vínculos', 'Infancias y adopción'],
    bio: [
      'Realizó la Residencia de Trabajo Social en un hospital de salud mental de la Ciudad Autónoma de Buenos Aires. Su experiencia profesional comprende la intervención con familias, niñas, niños y adolescentes en procesos de vinculación y adopción, con trayectoria en el equipo especializado del Hospital Tobar García. Integra el equipo forense de vinculación del Poder Judicial de la Nación. Es docente en actividades de Extensión Universitaria de la UBA y en la Maestría en Trabajo Social Forense de la Universidad Católica de Salta (UCASal).',
    ],
    formacion: [
      'Licenciada en Trabajo Social',
      'Magíster en Vínculos, Familia y Diversidad Sociocultural',
      'Especialista en Psicología Vincular de Familias con Niños y Adolescentes',
    ],
    activo: true,
  },
];

/** Profesionales visibles, en el orden del array. */
export const getSupervisores = () => supervisores.filter((s) => s.activo !== false);

/** Un profesional visible por slug, o null. */
export const getSupervisorBySlug = (slug) =>
  getSupervisores().find((s) => s.slug === slug) || null;

/** Iniciales para cuando no hay foto (ej.: 'Laura Lombardi' → 'LL'). */
export const getIniciales = (nombre = '') =>
  nombre
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');