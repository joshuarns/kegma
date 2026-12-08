/**
 * Datos generales del sitio: navegación, contacto, cifras y certificaciones.
 * Los valores marcados con «PENDIENTE» deben confirmarse con el cliente.
 */

export const SITE_URL = 'https://grupokegma.com' // PENDIENTE: dominio definitivo
export const SITE_NAME = 'Grupo Kegma'

export const HELLIOS_URL = 'https://hellios.mx' // PENDIENTE: link de la página web de Hellios

export const nav = [
  { label: 'Nosotros', to: '/nosotros/' },
  {
    label: 'Servicios',
    to: '/servicios/',
    children: [
      { label: 'Desarrollo y ejecución de plantas alimentarias', to: '/servicios/desarrollo-de-plantas/' },
      { label: 'Ingeniería para plantas alimentarias', to: '/servicios/ingenieria-de-plantas/' },
      { label: 'Desarrollo de productos alimenticios', to: '/servicios/desarrollo-de-productos/' },
      { label: 'Maquila especializada', to: '/servicios/maquila-especializada/' },
    ],
  },
  {
    label: 'Hellios',
    to: '/hellios/',
    children: [
      { label: 'Autoclaves', to: '/hellios/autoclaves/' },
      { label: 'Maquinaria para proceso de alimentos', to: '/hellios/maquinaria-para-proceso/' },
      { label: 'Manejo de producto', to: '/hellios/manejo-de-producto/' },
      { label: 'Equipos de higiene industrial', to: '/hellios/higiene-industrial/' },
    ],
  },
  { label: 'Sectores', to: '/sectores/' },
]

export const contact = {
  email: 'contacto@grupokegma.com', // PENDIENTE
  phone: '+52 667 000 0000', // PENDIENTE
  whatsapp: '526670000000', // PENDIENTE (solo dígitos)
  offices: [
    { country: 'México', name: 'Grupo Kegma', city: 'Culiacán, Sinaloa', address: 'Dirección pendiente' },
    { country: 'Estados Unidos', name: 'Kegma Engineering & Design LLC', city: 'Tucson, Arizona', address: 'Dirección pendiente' },
  ],
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/grupokegma/' },
    { label: 'LinkedIn', href: '#' }, // PENDIENTE
    { label: 'Facebook', href: '#' }, // PENDIENTE
  ],
}

// El documento dice «más de 20 años» en Quiénes somos y «+25 años» en los datos destacados.
// Se usa +25 en todo el sitio: PENDIENTE confirmar.
export const stats = [
  { value: 25, prefix: '+', label: 'años de experiencia' },
  { value: 1000, prefix: '+', label: 'proyectos ejecutados' },
  { value: 300, prefix: '+', label: 'negocios en México y EE.UU.' },
  { value: 2, prefix: '', label: 'países con presencia directa' },
]

export const certifications = [
  { code: 'TIF', label: 'Tipo Inspección Federal' },
  { code: 'NOM', label: 'Normas Oficiales Mexicanas' },
  { code: 'USDA', label: 'U.S. Department of Agriculture' },
  { code: 'FDA', label: 'Food and Drug Administration' },
  { code: 'COFEPRIS', label: 'Regulación sanitaria en México' },
  { code: 'ASME', label: 'Diseños bajo código ASME' },
]

export const highlights = [
  { icon: 'shield', title: 'Normativa nacional e internacional', text: 'Equipos y plantas que cumplen TIF, NOM, USDA y FDA.' },
  { icon: 'gauge', title: 'Diseños bajo código ASME', text: 'Recipientes y sistemas a presión diseñados con criterio de ingeniería certificable.' },
  { icon: 'check', title: 'Pruebas FAT en planta', text: 'Cada equipo se prueba en nuestra planta bajo condiciones operativas antes de entregarse.' },
  { icon: 'globe', title: 'Soporte técnico en México y el extranjero', text: 'Atención en sitio y remota para clientes en México y Estados Unidos.' },
  { icon: 'wrench', title: 'Refaccionamiento', text: 'Refacciones disponibles para todos nuestros equipos.' },
  { icon: 'flag', title: 'Diseñado en México', text: 'Ingeniería, manufactura y software desarrollados por nuestro equipo.' },
]
