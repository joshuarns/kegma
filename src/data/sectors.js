/** Sectores e industrias destacadas, con los clientes de cada uno. */

export const sectorsIntro = {
  title: 'Soluciones para cada industria.',
  text: 'En Grupo Kegma desarrollamos proyectos para distintos sectores de la industria alimentaria y agroindustrial. Nuestra experiencia en ingeniería y diseño, construcción de plantas hasta el suministro e integración de maquinaria y servicios especializados nos permite responder a las necesidades particulares de cada industria.',
  notListed: 'Si tu industria no aparece aquí, contáctanos. Seguro podemos desarrollar una solución para tu sector.',
  trust: 'Nuestra experiencia se refleja en los proyectos desarrollados junto a empresas de distintos sectores industriales.',
  closingTitle: 'Conocimiento industrial, soluciones a la medida.',
  closingText:
    'Cada industria presenta retos distintos. En Grupo Kegma contamos con la experiencia y capacidad para desarrollar proyectos que respondan a sus necesidades de producción.',
}

// `image`: textura de referencia del documento; `tone`: color de respaldo si no hay imagen.
export const sectors = [
  {
    id: 'carnicos',
    name: 'Cárnicos',
    text: 'Soluciones para la transformación y procesamiento de productos cárnicos con valor agregado.',
    image: '/img/fotos/textura-carnicos.webp',
    tone: '#7a1d22',
    clients: ['SuKarne', 'Chata', 'Proan', 'Keken', 'Grupo Alsea', 'La Cuarta', 'Dilusa', 'Sucabrito'],
  },
  {
    id: 'vegetales',
    name: 'Vegetales',
    text: 'Experiencia en el procesamiento y transformación de vegetales y sus derivados.',
    image: '/img/fotos/textura-vegetales.webp',
    tone: '#2f6b3a',
    clients: ['Fiesta Canning', 'Grupo Alsea', 'Guacamaya', 'El Rey', 'Citrofruit', 'Campo Fresco', 'Casa Martínez', 'Productos Sara'],
  },
  {
    id: 'agro',
    name: 'Agricultura y agroquímicos',
    text: 'Soluciones para la industria agrícola y la formulación de productos agroquímicos.',
    image: '/img/fotos/textura-agro.webp',
    tone: '#6b5a2a',
    clients: ['Agrícola Chaparral', 'Farmers Best', 'Grupo Versa', 'Gruindag'],
  },
  {
    id: 'bebidas',
    name: 'Bebidas',
    text: 'Experiencia en proyectos para la industria de bebidas y sus distintas categorías.',
    image: '/img/fotos/textura-bebidas.webp',
    tone: '#1f4f7a',
    clients: ['Jaztea', 'Arca Continental', 'Te Verdi'],
  },
  {
    id: 'lacteos',
    name: 'Lácteos',
    text: 'Experiencia en proyectos de procesamiento y transformación para la industria láctea.',
    image: '/img/fotos/textura-lacteos.webp',
    tone: '#e9e4d8',
    light: true,
    clients: ['Cazares', 'Exaly Foods', 'La Cuarta'],
  },
]

/** Logo de cada cliente en public/img/logos/<archivo>.webp (PENDIENTE: logo de El Rey; mientras, se muestra el nombre). */
export const clientLogos = {
  SuKarne: 'sukarne', Chata: 'chata', Proan: 'proan', Keken: 'keken', 'Grupo Alsea': 'alsea', 'La Cuarta': 'la-cuarta',
  Dilusa: 'dilusa', Sucabrito: 'sucabrito', 'Fiesta Canning': 'fiesta-canning', Guacamaya: 'guacamaya', Citrofruit: 'citrofruit',
  'Campo Fresco': 'campo-fresco', 'Casa Martínez': 'casa-martinez', 'Productos Sara': 'productos-sara', 'Agrícola Chaparral': 'chaparral',
  'Farmers Best': 'farmers-best', 'Grupo Versa': 'grupo-versa', Gruindag: 'gruindag', Jaztea: 'jaztea', 'Arca Continental': 'arca-continental',
  'Te Verdi': 'te-verdi', Cazares: 'cazares', 'Exaly Foods': 'exaly-foods',
}
export const logoSrc = (name) => (clientLogos[name] ? `/img/logos/${clientLogos[name]}.webp` : null)

/** Lista única de clientes para el carrusel de logos. */
export const allClients = [...new Set(sectors.flatMap((s) => s.clients))]
