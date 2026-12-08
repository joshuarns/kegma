/** Íconos de línea (24×24, trazo 1.5). Agrega nuevos al diccionario `paths`. */
const paths = {
  arrow: 'M5 12h14M13 6l6 6-6 6',
  arrowUpRight: 'M7 17 17 7M8 7h9v9',
  plus: 'M12 5v14M5 12h14',
  check: 'M4 12.5 9 17.5 20 6.5',
  menu: 'M4 7h16M4 12h16M4 17h10',
  close: 'M6 6l12 12M18 6 6 18',
  chevron: 'm6 9 6 6 6-6',
  shield: 'M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3Zm-3.2 9 2.2 2.2 4.2-4.4',
  gauge: 'M12 21a9 9 0 1 1 9-9M12 12l4.5-4.5M3.5 12H6M12 3.5V6M18 12h2.5M12 21v-2',
  globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-18c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3ZM3.5 9h17M3.5 15h17',
  wrench: 'M14.7 6.3a4 4 0 0 0 5 5L21 13l-8 8-1.3-1.3a4 4 0 0 0-5-5L3 18.3V21h2.7l3.6-3.6M14.7 6.3 17 4a4 4 0 0 1 0 0l-2.3 2.3Zm0 0L10 11',
  flag: 'M5 21V4M5 4h11l-2 4 2 4H5',
  activity: 'M3 12h4l3-8 4 16 3-8h4',
  valve: 'M4 9v6M20 9v6M4 12h16M12 12V6M8.5 6h7M10 15h4v4h-4z',
  door: 'M6 21V4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21M3 21h18M14.5 12.5h.01',
  battery: 'M4 8h14a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Zm17 3v2M11 9.5 9 12h3l-2 2.5',
  users: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-6 9c0-3.3 2.7-6 6-6s6 2.7 6 6M16 4.2a3.5 3.5 0 0 1 0 6.6M18 14.3c1.8.8 3 2.6 3 5.7',
  remote: 'M12 18.5h.01M8.5 15a5 5 0 0 1 7 0M5.5 12a9 9 0 0 1 13 0M2.5 9a13 13 0 0 1 19 0',
  factory: 'M3 21V10l6 4V10l6 4V5h4l2 16H3Zm4-4h2m4 0h2',
  blueprint: 'M3 5h14l4 4v10H3V5Zm4 4h6v6H7zM13 12h4M17 5v4h4',
  flask: 'M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3M7 15h10',
  box: 'M12 3 20 7.5v9L12 21l-8-4.5v-9L12 3Zm0 0v0M4 7.5l8 4.5 8-4.5M12 12v9',
  cog: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-2.7-1.1l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 3.6 14H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.1-2.7l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.6 1.6 0 0 0 10 3.6V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 2.7 1.1l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.6 1.6 0 0 0 20.4 10H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1Z',
  conveyor: 'M5 15h14a3 3 0 1 1 0 6H5a3 3 0 1 1 0-6ZM7 18h.01M12 18h.01M17 18h.01M7 12V5h5v7M14 12V8h4v4',
  droplet: 'M12 3s6.5 6.8 6.5 11.2A6.5 6.5 0 0 1 12 20.7a6.5 6.5 0 0 1-6.5-6.5C5.5 9.8 12 3 12 3Zm-3 12a3 3 0 0 0 3 3',
  thermo: 'M14 14.8V4.5a2 2 0 1 0-4 0v10.3a4 4 0 1 0 4 0ZM12 18v-6',
  pin: 'M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z',
  mail: 'M3 6h18v12H3V6Zm0 0 9 7 9-7',
  chat: 'M4 20l1.5-4A8 8 0 1 1 9 19.5L4 20Z',
  play: 'M8 5v14l11-7L8 5Z',
}

export default function Icon({ name, className = 'size-6', strokeWidth = 1.5, title }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
    >
      {title && <title>{title}</title>}
      <path d={paths[name] ?? paths.plus} />
    </svg>
  )
}
