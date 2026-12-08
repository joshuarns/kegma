/**
 * Páginas de Servicios. Todas usan la plantilla src/pages/DetailPage.jsx:
 *   hero → intro (+ lista) → «El servicio abarca» (bloques) → franja → contacto.
 * `photo` es el texto del marcador de imagen hasta tener la foto real (carpeta Drive);
 * para usar una foto, agrega `src: '/img/archivo.jpg'` junto a `photo`.
 */

export const servicesIndex = {
  title: 'Servicios',
  lead: 'Participamos en todas las etapas de un proyecto: desde el diseño conceptual y la ingeniería de proceso hasta la fabricación, instalación y puesta en marcha.',
}

export const services = [
  {
    slug: 'desarrollo-de-plantas',
    short: 'Desarrollo y ejecución de plantas',
    title: 'Desarrollo y ejecución integral de plantas de alimentos.',
    seo: 'Desarrollo y ejecución de plantas alimentarias llave en mano: obra civil, infraestructura y servicios especializados.',
    summary: 'Plantas industriales llave en mano, listas para operar.',
    icon: 'factory',
    hero: { photo: 'Obra civil, infraestructura y servicios especializados', src: '/img/fotos/obra-estructura.webp' },
    intro: [
      'Gracias a la participación en diversos proyectos industriales, en Grupo Kegma contamos con la experiencia y capacidad para desarrollar proyectos integrales de valor agregado para la industria.',
      'Integramos cada uno de estos elementos con la maquinaria y los equipos necesarios para los procesos productivos, entregando plantas industriales llave en mano, listas para operar.',
    ],
    list: {
      title: 'Ofrecemos soluciones en',
      items: [
        'Obra civil',
        'Infraestructura industrial',
        'Instalaciones eléctricas',
        'Vapor',
        'Aire comprimido',
        'Glicol',
        'Aceite térmico',
        'Agua',
      ],
    },
    blocks: [
      {
        title: 'Distribución y flujos de proceso',
        text: 'Desarrollamos la distribución de espacios y los flujos de proceso de acuerdo con las necesidades operativas de cada planta y las normativas nacionales e internacionales aplicables.',
        photo: 'Plantas alimentarias', src: '/img/fotos/planta-carnicos.webp',
      },
      {
        title: 'Soluciones integrales',
        text: 'Contamos con un equipo multidisciplinario que respalda cada proyecto, ofreciendo soluciones integrales enfocadas en optimizar los recursos, la ejecución y la operación de las instalaciones.',
        photo: 'Equipo de trabajo', src: '/img/fotos/personal-ingeniero.webp',
      },
      {
        title: 'Plantas listas para exportar',
        text: 'Desarrollamos plantas preparadas para cumplir con los requisitos sanitarios y normativos necesarios para la exportación, considerando los lineamientos de organismos como COFEPRIS, FDA, USDA y TIF.',
        photo: 'Planta alimentaria terminada', src: '/img/fotos/planta-exterior.webp',
        tags: ['COFEPRIS', 'FDA', 'USDA', 'TIF'],
      },
    ],
  },
  {
    slug: 'ingenieria-de-plantas',
    short: 'Ingeniería para plantas',
    title: 'Ingeniería para plantas alimentarias.',
    seo: 'Ingeniería, diseño, planificación y supervisión técnica de obra para plantas de la industria alimentaria.',
    summary: 'Las bases del proyecto y el respaldo técnico para ejecutarlo bien.',
    icon: 'blueprint',
    hero: { photo: 'Planos arquitectónicos y plantas alimentarias', src: '/img/fotos/ingenieria-hero.webp' },
    intro: [
      'Grupo Kegma desarrolla las bases del proyecto y brinda el respaldo técnico para que su ejecución se realice correctamente, trabajando en coordinación con el equipo encargado de la construcción civil del cliente.',
      'Proporcionamos las bases necesarias para ejecutar proyectos de manera ordenada, eficiente y conforme a las normativas aplicables.',
    ],
    list: { title: 'Normativas aplicables', items: ['FDA', 'USDA', 'COFEPRIS', 'NOM', 'TIF'] },
    blocks: [
      {
        title: 'Diseño y planificación',
        text: 'Desarrollamos la ingeniería necesaria para el diseño y planificación de plantas de la industria alimentaria, incluyendo planos arquitectónicos y de instalaciones, distribución de espacios y flujos de proceso, considerando las normativas nacionales e internacionales aplicables.',
        photo: 'Planos arquitectónicos y flujos de proceso', src: '/img/fotos/planos.webp',
      },
      {
        title: 'Supervisión y seguimiento técnico de obra',
        text: 'Brindamos supervisión técnica durante la ejecución del proyecto, verificando que los trabajos se desarrollen conforme a la ingeniería previamente establecida. Damos seguimiento al cumplimiento de especificaciones, resolvemos dudas técnicas y respaldamos las decisiones durante el desarrollo de la obra.',
        photo: 'Supervisión en obra', src: '/img/fotos/equipo-ingenieria.webp',
      },
    ],
    band: {
      title: 'La confianza se construye con experiencia.',
      text: 'Tenemos más de 25 años de experiencia y más de 1000 proyectos realizados para la industria alimentaria.',
      photo: 'Proyectos para la industria alimentaria', src: '/img/fotos/proyecto-tanques-2.webp',
    },
  },
  {
    slug: 'desarrollo-de-productos',
    short: 'Desarrollo de productos',
    title: 'Desarrollo de recetas térmicas de productos.',
    seo: 'Desarrollo, evaluación y validación térmica de productos alimenticios, con autoclave piloto Hellios y Saura Consulting.',
    summary: 'De la formulación a la receta térmica validada.',
    icon: 'flask',
    hero: { photo: 'Desarrollo de productos en laboratorio', src: '/img/fotos/productos-hero.webp' },
    intro: [
      'En Grupo Kegma ofrecemos servicios especializados para el desarrollo, evaluación y optimización de productos alimenticios y sus procesos de conservación térmica.',
      'En alianza con Saura Consulting, empresa especializada en el desarrollo y certificación de productos y procesos térmicos con experiencia nacional e internacional, brindamos acompañamiento técnico desde las primeras pruebas hasta la validación de los procesos.',
    ],
    partners: [
      { name: 'Saura Consulting', logo: '/img/logos/saura.webp' },
      { name: 'Universidad de Guanajuato', logo: '/img/logos/ugto.webp' },
      { name: 'HELLIOS', logo: '/img/logos/hellios.webp' },
    ],
    blocks: [
      {
        title: 'Desarrollo y mejora de productos',
        text: 'Trabajamos en el desarrollo de nuevos productos alimenticios y en la optimización de formulaciones existentes, evaluando sus características y requerimientos para establecer las condiciones adecuadas de procesamiento.',
        photo: 'Desarrollo de productos', src: '/img/fotos/productos-desarrollo.webp',
      },
      {
        title: 'Pruebas en autoclave piloto',
        text: 'Contamos con una autoclave piloto Hellios ubicada en la Universidad de Guanajuato, donde se realizan pruebas a escala piloto para evaluar el comportamiento de los productos durante el procesamiento térmico. Esto permite experimentar con diferentes condiciones y presentaciones antes de llevar el proceso a una escala industrial.',
        photo: 'Showroom con autoclave piloto · Universidad de Guanajuato', src: '/img/fotos/autoclave-piloto.webp',
      },
      {
        title: 'Estudios y validación térmica',
        text: 'Realizamos estudios para determinar y validar las condiciones de procesamiento térmico de cada producto, desarrollando recetas térmicas que establecen los parámetros necesarios para garantizar un proceso seguro y controlado.',
        photo: 'Estudios y validación', src: '/img/fotos/estudios-termicos.webp',
      },
      {
        title: 'Acompañamiento y asesoría especializada',
        text: 'Brindamos asesoramiento técnico durante las distintas etapas del desarrollo, desde las pruebas iniciales hasta la implementación del proceso, respaldados por la experiencia de especialistas en tecnología de alimentos y procesos térmicos de Saura Consulting.',
        photo: 'Especialistas en tecnología de alimentos', src: '/img/fotos/personal-saura.webp',
      },
    ],
  },
  {
    slug: 'maquila-especializada',
    short: 'Maquila especializada',
    title: 'Maquila especializada.',
    seo: 'Maquila especializada de productos alimenticios con equipos e ingeniería de Grupo Kegma.',
    summary: 'Producción con nuestra infraestructura y procesos validados.',
    icon: 'box',
    pending: true, // El documento no trae contenido para esta subpestaña: textos PROPUESTA.
    hero: { photo: 'Línea de producción', src: '/img/fotos/planta-proceso.webp' },
    intro: [
      'Producimos para tu marca con nuestra infraestructura, equipos HELLIOS y procesos térmicos validados, para que puedas llegar al mercado sin invertir de inicio en una planta propia.',
      'Ideal para lanzamientos, muestreo de mercado o para cubrir picos de demanda mientras tu operación crece.',
    ],
    blocks: [
      {
        title: 'Del desarrollo a la producción',
        text: 'Partimos de la receta térmica validada de tu producto y la llevamos a producción en serie con control y trazabilidad de cada lote.',
        photo: 'Producción en serie', src: '/img/fotos/flujo-producto.webp',
      },
      {
        title: 'Calidad y trazabilidad',
        text: 'Registro de cada proceso con software HELLIOS: temperaturas, presiones y tiempos por lote.',
        photo: 'Pantalla de control HELLIOS', src: '/img/fotos/interfaz-proceso.webp',
      },
    ],
  },
]
