/** Grupo Kegma y las unidades que lo conforman (textos del documento del cliente). */

export const about = {
  intro:
    'Grupo Kegma es una empresa 100% mexicana, fundada hace más de 20 años en Culiacán, Sinaloa. Especializada en ingeniería, diseño y fabricación de maquinaria y soluciones industriales para la industria alimentaria, con presencia en México y Estados Unidos.',
  integration:
    'Integramos ingeniería, manufactura, automatización y tecnología para desarrollar desde equipos individuales hasta plantas y sistemas completos de procesamiento de alimentos.',
  approach:
    'Nuestro enfoque se basa en entender a fondo cada operación para diseñar soluciones a la medida, combinando tecnología, funcionalidad, durabilidad y facilidad de operación.',
  stages:
    'A través de nuestras distintas unidades, somos capaces de participar en todas las etapas de un proyecto: desde el diseño conceptual y la ingeniería de proceso, hasta la fabricación de equipos, instalación y puesta en marcha.',
  ally: 'Más que proveedores de maquinaria, somos aliados en el desarrollo y crecimiento de nuestros clientes.',
}

export const stages = [
  { n: '01', title: 'Diseño conceptual', text: 'Entendemos la operación y definimos la solución.' },
  { n: '02', title: 'Ingeniería de proceso', text: 'Distribución, flujos, planos e instalaciones.' },
  { n: '03', title: 'Fabricación', text: 'Manufactura propia de maquinaria y equipos.' },
  { n: '04', title: 'Automatización', text: 'Tableros, software, sensores y control.' },
  { n: '05', title: 'Instalación y arranque', text: 'Montaje, pruebas y puesta en marcha.' },
]

export const units = [
  {
    id: 'kegma',
    logo: '/img/logos/kegma.webp',
    name: 'KEGMA',
    suffix: 'Ingeniería y Diseño',
    color: 'var(--color-unit-kegma)',
    tag: 'Plantas de proceso',
    short: 'Desarrollamos e integramos plantas de proceso de alimentos, de la instalación de equipos a plantas completas.',
    text: [
      'Desarrollamos e integramos plantas de proceso de alimentos, adaptando maquinaria, sistemas y procesos a las necesidades de cada proyecto.',
      'Ofrecemos soluciones que abarcan desde la instalación e integración de equipos hasta el desarrollo de plantas alimentarias completas.',
    ],
    cta: { label: 'Ver servicios', to: '/servicios/' },
  },
  {
    id: 'hellios',
    logo: '/img/logos/hellios.webp',
    name: 'HELLIOS',
    suffix: 'Maquinaria',
    color: 'var(--color-unit-hellios)',
    tag: 'Maquinaria y equipo',
    short: 'Diseño y fabricación de maquinaria y equipos industriales para el proceso de alimentos.',
    text: [
      'HELLIOS es nuestra marca especializada en el diseño y fabricación de maquinaria y equipos industriales para el proceso de alimentos.',
      'Contamos con equipos de alta durabilidad, diseñados y fabricados bajo las normas nacionales e internacionales para tus procesos, de la mano con COFEPRIS, FDA, USDA y TIF.',
      'Integramos tecnología propia de automatización y control, que permite ejecutar procesos mediante recetas configurables, monitoreo remoto, actualizaciones de software y sistemas de sensores y seguridad para el operador.',
    ],
    cta: { label: 'Conocer Hellios', to: '/hellios/' },
  },
  {
    id: 'simsa',
    logo: '/img/logos/simsa.webp',
    name: 'SIMSA',
    suffix: 'Automatización',
    color: 'var(--color-unit-simsa)',
    tag: 'Automatización y control',
    short: 'Automatización y control industrial para optimizar y controlar procesos de producción alimentaria.',
    text: [
      'SIMSA es nuestra unidad especializada en automatización y control industrial, enfocada en desarrollar soluciones tecnológicas para optimizar y controlar procesos de producción alimentaria.',
      'Diseñamos e integramos sistemas eléctricos, tableros de control, software de automatización, instrumentación, sensores y servicios especiales periféricos para maquinaria y procesos industriales.',
    ],
    cta: { label: 'Hablar con SIMSA', to: '/contacto/' },
  },
  {
    id: 'llc',
    logo: '/img/logos/kegma-llc.webp',
    name: 'KEGMA',
    suffix: 'Engineering & Design LLC',
    color: 'var(--color-unit-llc)',
    tag: 'Tucson, Arizona · EE.UU.',
    short: 'Nuestra marca estadounidense para atención y soporte directo a clientes en Estados Unidos.',
    text: [
      'Kegma Engineering & Design LLC es nuestra marca estadounidense, establecida en Tucson, Arizona, para brindar atención y soporte directo a nuestros clientes en Estados Unidos.',
      'Contamos con experiencia en el mercado estadounidense, respaldada por los diversos equipos que hemos exportado a este país.',
      'Nuestra presencia en Estados Unidos nos permite ofrecer soluciones industriales con atención cercana, conocimiento técnico y capacidad de respuesta en el mercado local.',
    ],
    cta: { label: 'Contactar en EE.UU.', to: '/contacto/' },
  },
]

/**
 * Misión, visión, valores e historia: el documento los deja vacíos.
 * PROPUESTA de redacción — validar o reemplazar con el cliente.
 */
export const identity = {
  mission:
    'Diseñar, fabricar e integrar soluciones de ingeniería que hagan más seguros, eficientes y rentables los procesos de la industria alimentaria.',
  vision:
    'Ser el aliado de ingeniería de referencia para la industria alimentaria en México y Estados Unidos, reconocido por su tecnología propia y su capacidad de llevar un proyecto de la idea a la operación.',
  values: [
    { title: 'Ingeniería honesta', text: 'Diseñamos lo que realmente funciona en planta.' },
    { title: 'Seguridad primero', text: 'Para el operador, el producto y el proceso.' },
    { title: 'Mejora continua', text: 'Cada equipo integra lo aprendido el año anterior.' },
    { title: 'Cercanía', text: 'Acompañamos al cliente antes, durante y después.' },
  ],
  history: [
    { year: '2000s', photo: '/img/fotos/fabrica-antes.webp', title: 'Inicio en Culiacán', text: 'Grupo Kegma nace en Culiacán, Sinaloa, fabricando equipos para la industria alimentaria regional.' },
    { year: '—', photo: '/img/fotos/autoclave-modelo-viejo.webp', title: 'Nace HELLIOS', text: 'La maquinaria propia se consolida como marca, con la autoclave multiproceso como producto insignia.' },
    { year: '—', photo: '/img/fotos/pantalla-autoclave.webp', title: 'Automatización con SIMSA', text: 'Tableros, software y sensores desarrollados por un equipo dedicado.' },
    { year: '—', photo: '/img/fotos/planta-exterior.webp', title: 'Llegada a Estados Unidos', text: 'Se establece Kegma Engineering & Design LLC en Tucson, Arizona.' },
    { year: 'Hoy', photo: '/img/fotos/fabrica-despues.webp', title: '+1000 proyectos', text: 'Más de 300 negocios atendidos en México y Estados Unidos.' },
  ],
}
