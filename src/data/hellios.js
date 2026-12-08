/**
 * HELLIOS: autoclaves (página propia) y líneas de equipo (plantilla DetailPage).
 */

export const helliosIndex = {
  title: 'Maquinaria diseñada y fabricada en México.',
  lead: 'HELLIOS es nuestra marca especializada en el diseño y fabricación de maquinaria y equipos industriales para el proceso de alimentos, con tecnología propia de automatización y control.',
}

export const autoclaves = {
  seo: 'Autoclave multiproceso HELLIOS: esterilización, pasteurización y cocción con Sistema de Seguridad Activo y software propio. Modelos TASH50C a TASH600C.',
  hero: {
    title: 'La autoclave multiproceso.',
    text: 'Nuestro producto insignia. Diseñada y fabricada en México, integra tecnología de punta, ingeniería aplicada y sistemas avanzados de automatización para realizar distintos procesos térmicos en la industria alimentaria.',
    photo: 'Autoclave HELLIOS · foto hero', src: '/img/fotos/autoclave-hero.webp',
  },
  versatility:
    'Su versatilidad permite ejecutar diferentes procesos en un mismo equipo, de forma independiente o secuencial y con control automático:',
  processes: [
    'Esterilización',
    'Cocción atmosférica',
    'Pasteurización',
    'Cocción con control de presión',
    'Cocción seguida de esterilización automática',
  ],
  evolution: {
    title: 'Evolución continua.',
    text: 'Cada equipo es resultado de una evolución continua, integrando mejoras año con año en diseño mecánico, software y sistemas de seguridad.',
    before: 'Generación anterior',
    after: 'Nueva generación',
    beforeSrc: '/img/fotos/autoclave-modelo-viejo.webp',
    afterSrc: '/img/fotos/autoclave-modelo-nuevo.webp',
  },
  safety: {
    name: 'Sistema de Seguridad Activo HELLIOS',
    photo: '/img/fotos/pantalla-ssah.webp',
    code: 'SSAH',
    intro:
      'Todos nuestros equipos incorporan el Sistema de Seguridad Activo HELLIOS, desarrollado para supervisar y proteger la operación durante cada proceso.',
    text: 'Desarrollado por nuestro equipo de ingeniería, este sistema supervisa en tiempo real las condiciones de operación de la autoclave, monitoreando servicios críticos como vapor, agua y aire para asegurar que se encuentren dentro de los parámetros requeridos. Ante cualquier desviación o condición de riesgo, genera alertas y activa medidas de protección para mantener una operación segura.',
    features: [
      { icon: 'activity', title: 'Monitoreo de servicios', text: 'Supervisión de las condiciones de vapor, agua y aire.' },
      { icon: 'valve', title: 'Sensores en válvulas neumáticas', text: 'Detectan fallas en los mecanismos de apertura y cierre.' },
      { icon: 'door', title: 'Seguridad en puerta', text: 'Verifica que la puerta permanezca en condiciones seguras durante la operación.' },
      { icon: 'battery', title: 'Respaldo de energía (UPS)', text: 'Mantiene el control ante interrupciones eléctricas: paro controlado o continuidad del proceso.' },
      { icon: 'users', title: 'Control de usuarios', text: 'Administra distintos niveles de acceso y permisos.' },
      { icon: 'remote', title: 'Monitoreo remoto', text: 'Facilita el diagnóstico, soporte técnico y actualización de software.' },
    ],
  },
  software: {
    title: 'Estandarización y control total del proceso.',
    text: 'Todos nuestros modelos cuentan con software propio HELLIOS. Esto garantiza repetibilidad, control y cumplimiento en procesos térmicos críticos.',
    screens: [
      { src: '/img/fotos/interfaz-proceso.webp', label: 'Proceso en tiempo real' },
      { src: '/img/fotos/interfaz-menu.webp', label: 'Menú principal' },
      { src: '/img/fotos/interfaz-receta.webp', label: 'Recetas' },
    ],
    items: [
      'Configuración y almacenamiento de recetas',
      'Control preciso de temperatura, presión y tiempos',
      'Registro y trazabilidad de procesos',
      'Visualización gráfica de variables en tiempo real',
      'Gráfica de temperatura, presión y ventilador homogenizador',
    ],
  },
  modelsIntro: 'Línea completa de autoclaves diseñadas para adaptarse a diferentes etapas de crecimiento.',
  // capacity: bolsas pouch aproximadas (null = sin dato en el documento).
  models: [
    { code: 'TASH50C', plan: '/img/modelos/tash50c.webp', carts: null, type: 'Eléctrica con generador de vapor', text: 'Equipo totalmente autónomo, ideal para desarrollos de producto, muestreo de mercado o producción a baja escala.', capacity: 65, unit: 'pouch 100 g' },
    { code: 'TASH100A', plan: '/img/modelos/tash100a.webp', carts: 1, type: 'Modelo piloto', text: 'Ideal para desarrollo de producto y producción a pequeña escala.', capacity: 150, unit: 'pouch 1 lb' },
    { code: 'TASH200A', plan: '/img/modelos/tash200a.webp', carts: 2, type: 'Doble propósito', text: 'Equipo versátil con doble propósito: desarrollo y producción en serie.', capacity: 300, unit: 'pouch 1 lb' },
    { code: 'TASH300A', plan: '/img/modelos/tash300a.webp', carts: 3, type: 'Intermedio', text: 'Modelo intermedio enfocado en producción continua con mayor capacidad.', capacity: 450, unit: 'pouch 1 lb' },
    { code: 'TASH400A', plan: '/img/modelos/tash400a.webp', carts: 4, type: 'Mayor diámetro', text: 'Equipo de mayor diámetro para empresas con demanda consolidada.', capacity: 1000, unit: 'pouch 1 lb' },
    { code: 'TASH600A', plan: '/img/modelos/tash600a.webp', carts: 6, type: 'Máxima capacidad', text: 'Nuestro modelo de mayor capacidad, diseñado para operación industrial intensiva.', capacity: 1500, unit: 'pouch 1 lb' },
    // PENDIENTE: el documento corta la descripción del TASH600C y no trae capacidad.
    { code: 'TASH600C', plan: '/img/modelos/tash600c.webp', carts: 6, type: 'Cascada de agua', text: 'Diseñada con el principio de «Cascada de Agua», ofrece una solución de esterilización industrial confiable.', capacity: null, unit: 'pouch 1 lb' },
  ],
  closing: {
    title: 'Tecnología diseñada para crecer contigo.',
    text: [
      'Desde el modelo piloto hasta los equipos de producción industrial, nuestras autoclaves están diseñadas bajo estándares industriales, preparadas para operar en jornadas continuas de trabajo.',
      'Mantenemos una misma base tecnológica en toda la línea, permitiendo ampliar la capacidad de producción sin cambiar de sistema.',
      'En HELLIOS desarrollamos soluciones a la medida. Adaptamos nuestros equipos e integramos funciones adicionales según las características del producto, el empaque y las necesidades de cada proceso.',
    ],
    photo: 'Autoclave HELLIOS · foto de cierre', src: '/img/fotos/autoclave-foto.webp',
  },
}

/** Líneas de equipo HELLIOS (misma forma que los servicios, ver services.js). */
export const helliosLines = [
  {
    slug: 'maquinaria-para-proceso',
    short: 'Maquinaria para proceso',
    title: 'Maquinaria para proceso de alimentos.',
    seo: 'Equipos HELLIOS para cocción, mezclado, pasteurizado, hotfill y molienda, fabricados para operación continua 24/7.',
    summary: 'Cocción, mezclado, pasteurizado, hotfill y molienda.',
    icon: 'cog',
    hero: { photo: 'Equipos y proyectos HELLIOS', src: '/img/fotos/maquinaria-hero.webp' },
    features: [
      { title: 'Calidad industrial y operación continua', text: 'Todos nuestros equipos están diseñados y fabricados por nosotros, bajo estándares de calidad industrial, preparados para operar en esquemas de producción continua (24/7). Nuestro objetivo es cumplir con las exigencias del mercado actual, asegurando equipos robustos, confiables y alineados a las necesidades de cada cliente.' },
      { title: 'Enfoque en soluciones a la medida', text: 'Entendemos que cada proceso es distinto. Por ello, trabajamos de la mano con nuestros clientes para desarrollar soluciones personalizadas que se adapten a su producto, capacidad de producción y proyección de crecimiento.' },
      { title: 'Ingeniería aplicada a cada proceso', text: 'A lo largo de los años hemos participado en el desarrollo de múltiples procesos dentro de la industria alimentaria. Nuestro enfoque combina diseño mecánico, control de procesos y experiencia operativa para lograr equipos que realmente funcionen en planta.' },
    ],
    blocksTitle: 'Líneas de equipo',
    blocks: [
      {
        title: 'Equipos para cocción',
        groups: [
          { label: 'Cárnicos', items: ['Chicharrón (crujiente, prensado o en trozo)', 'Carnes deshebradas de distintas proteínas', 'Cocción de guisos preparados', 'Cochinita, chilorio, entre otros'] },
          { label: 'Vegetales', items: ['Salsas en diferentes presentaciones', 'Pastas de vegetales', 'Extractos y concentrados de frutas y vegetales', 'Frijol en diferentes presentaciones', 'Tamales'] },
        ],
        photo: 'Equipos de cocción', src: '/img/fotos/coccion.webp',
      },
      {
        title: 'Equipos para mezclado y formulación',
        text: 'Nuestros sistemas están diseñados para lograr homogeneidad, control y repetibilidad en cada lote. Desarrollamos soluciones para mezclado adaptadas a distintos productos y consistencias.',
        items: ['Mezcladores para guisos, chorizo, soya, polvos, entre otros', 'Tanques de mezclado y formulación para bebidas', 'Equipos para procesos industriales como formulación de fertilizantes líquidos'],
        photo: 'Mezcladores y tanques', src: '/img/fotos/mezclado.webp',
      },
      {
        title: 'Equipos de pasteurizado y hotfill',
        text: 'Brindamos soluciones para todo tipo de producto, fabricando equipos para pasteurizar o bien realizar procesos hotfill.',
        items: ['Pasteurizadores', 'Enfriador continuo', 'Calentador continuo', 'Equipos para proceso hotfill'],
        photo: 'Línea completa de pasteurizado', src: '/img/fotos/pasteurizado.webp',
      },
      {
        title: 'Equipos para molienda',
        text: 'Contamos con equipos para molienda de distintos tipos de productos, tanto cárnicos como vegetales, adaptando el sistema según la granulometría y capacidad requerida.',
        photo: 'Equipos de molienda', src: '/img/fotos/molienda.webp',
      },
    ],
    band: {
      title: 'Soluciones integrales para toda la línea.',
      text: 'En HELLIOS contamos con una amplia variedad de equipos que cubren distintas etapas del procesamiento de alimentos, permitiendo integrar soluciones completas dentro de una misma planta.',
      photo: 'Equipos y proyectos', src: '/img/fotos/equipos-linea.webp',
    },
  },
  {
    slug: 'manejo-de-producto',
    short: 'Manejo de producto',
    title: 'Equipos para manejo de producto.',
    seo: 'Bandas transportadoras, gusanos helicoidales, bombas, elevadores y líneas de lavado HELLIOS para plantas de alimentos.',
    summary: 'Transporte, alimentación, lavado y accesorios.',
    icon: 'conveyor',
    hero: { photo: 'Bandas y transporte en planta', src: '/img/fotos/manejo-hero.webp' },
    intro: [
      'En HELLIOS desarrollamos y fabricamos equipos para el manejo y transporte de producto dentro de plantas de procesamiento. Cada solución es desarrollada considerando el flujo completo del proceso, buscando optimizar tiempos, reducir esfuerzos operativos y mantener la calidad del producto en todo momento.',
      'Todos nuestros sistemas son diseñados en México y adaptados a las necesidades específicas de cada proceso, considerando tipo de producto, capacidades, espacios disponibles y condiciones de operación.',
    ],
    features: [
      { title: 'Calidad industrial y operación continua', text: 'Todos nuestros equipos están diseñados para uso industrial, preparados para operar en condiciones exigentes y esquemas de trabajo continuo (24/7), manteniendo confiabilidad y desempeño a lo largo del tiempo.' },
      { title: 'Flujo eficiente y controlado del proceso', text: 'El manejo adecuado del producto es clave para mantener la calidad, evitar mermas y asegurar la continuidad operativa. Nuestros equipos están pensados para trabajar en conjunto con otras áreas de producción, facilitando la automatización y reduciendo la manipulación manual.' },
    ],
    blocksTitle: 'Soluciones',
    blocks: [
      { title: 'Transporte y alimentación', items: ['Bandas transportadoras (lineales, inclinadas, de elevación y alimentación)', 'Sistemas diseñados para diferentes tipos de producto: sólidos, granulados o preparados', 'Configuraciones adaptadas a layout y flujo de planta'], photo: 'Bandas transportadoras', src: '/img/fotos/transporte.webp' },
      { title: 'Transporte especializado', items: ['Gusanos helicoidales para transporte de producto a granel', 'Bombas especiales para producto, para materiales con distintas viscosidades o características', 'Elevadores de buguis para manejo eficiente de cargas dentro del proceso'], photo: 'Gusanos helicoidales y elevadores', src: '/img/fotos/transporte-especializado.webp' },
      { title: 'Limpieza y preparación', items: ['Líneas de lavado para vegetales y granos', 'Sistemas diseñados para mejorar la limpieza y calidad del producto desde etapas iniciales'], photo: 'Líneas de lavado', src: '/img/fotos/lineas-lavado.webp' },
      { title: 'Accesorios y manejo interno', items: ['Carritos para manejo de producto', 'Parrillas y soportes diseñados según requerimientos de proceso', 'Parrillas de autoclaves para bolsa pouch o lata'], photo: 'Carritos y parrillas', src: '/img/fotos/accesorios.webp' },
    ],
    band: {
      title: 'No solo fabricamos equipos.',
      text: 'En HELLIOS diseñamos sistemas de manejo que se integran de forma eficiente a tu operación.',
      photo: 'Flujo de producto en planta', src: '/img/fotos/flujo-producto.webp',
    },
  },
  {
    slug: 'higiene-industrial',
    short: 'Higiene industrial',
    title: 'Equipos de higiene industrial.',
    seo: 'Lavabotas, lavamanos, esterilizadores, infraestructura sanitaria y sistemas CIP HELLIOS para plantas de alimentos.',
    summary: 'Control sanitario desde el diseño de la planta.',
    icon: 'droplet',
    hero: { photo: 'Personal con uniforme en aduana sanitaria', src: '/img/fotos/higiene-hero.webp' },
    intro: [
      'En HELLIOS desarrollamos soluciones de higiene industrial para plantas de alimentos, diseñadas para cumplir con las normativas sanitarias y asegurar condiciones adecuadas en cada etapa del proceso.',
      'Contamos con la ingeniería necesaria para desarrollar equipos y accesorios que se integran tanto a líneas de producción como a la infraestructura de la planta, garantizando limpieza, control y seguridad operativa.',
    ],
    statement: {
      title: 'Cumplimiento sanitario desde el diseño.',
      text: 'Entendemos que la higiene no es un complemento, sino una parte fundamental del proceso. Reducimos riesgos de contaminación y mejoramos las condiciones de operación. Cada solución es diseñada considerando el tipo de proceso, flujo de personal y producto, así como los requerimientos específicos de cada planta.',
      steps: ['Control de personal', 'Estaciones de higiene', 'Ambientes seguros', 'Producción segura'],
    },
    blocksTitle: 'Equipos',
    blocks: [
      { title: 'Control de acceso sanitario', items: ['Lavabotas manuales y automáticos', 'Lavamanos industriales para aduanas sanitarias'], text: 'Permiten establecer protocolos adecuados de higiene para el personal antes de ingresar a zonas críticas.', photo: 'Lavabotas y lavamanos', src: '/img/fotos/control-sanitario.webp' },
      { title: 'Equipos para áreas de proceso', items: ['Esterilizadores de cuchillos para salas de corte', 'Módulos de presión constante para suministro de agua en planta o equipos', 'Módulos de filtrado para agua de proceso'], text: 'Diseñados para mantener condiciones sanitarias dentro de áreas productivas.', photo: 'Esterilizadores y módulos', src: '/img/fotos/areas-proceso.webp' },
      { title: 'Infraestructura sanitaria para planta', items: ['Registros sanitarios para piso', 'Canaletas de drenaje', 'Trampas de grasa para plantas de alimentos'], text: 'Diseñados para facilitar limpieza, drenaje adecuado y control de residuos.', photo: 'Registros y canaletas', src: '/img/fotos/infra-sanitaria.webp' },
      { title: 'Sistemas de limpieza CIP', items: ['Sistemas independientes para planta', 'Sistemas integrados directamente a equipos específicos'], text: 'Módulos Clean In Place que permiten procesos de limpieza eficientes, repetibles y controlados, reduciendo tiempos de paro y asegurando condiciones sanitarias consistentes.', photo: 'Módulo CIP', src: '/img/fotos/modulos-cip.webp' },
    ],
    band: {
      title: 'Soluciones integradas a tu operación.',
      text: 'En HELLIOS desarrollamos soluciones de higiene que se integran de forma natural a la operación de la planta, facilitando su implementación y uso diario.',
      photo: 'Planta en operación', src: '/img/fotos/higiene-flujo.webp',
    },
  },
]
