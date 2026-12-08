# Grupo Kegma · sitio web

Sitio corporativo de Grupo Kegma (KEGMA Ingeniería y Diseño, HELLIOS, SIMSA y Kegma Engineering & Design LLC).

**Stack:** React 19 · React Router 8 · Vite 8 · Tailwind CSS 4 · Archivo Variable (eje de ancho) + Geist Mono.
Cada página se **prerenderiza a HTML estático** en el build (SEO y carga instantánea) y luego React la hidrata.
Sin servidor Node: se sube tal cual a cPanel. El formulario usa un PHP (`api/contact.php`).

Detalles modernos sin librerías extra: View Transitions entre páginas, animaciones ligadas al scroll
(`animation-timeline`), menú móvil con Popover API, formulario con `useActionState` y metadatos con React 19.

## Comandos

```bash
npm install
npm run dev        # http://localhost:5190
npm run build      # dist/ listo para cPanel (HTML prerenderizado + sitemap.xml + robots.txt)
npm run preview    # prueba el build en http://localhost:4190
npm run lint
```

## Publicar en cPanel

1. `npm run build`
2. Sube **el contenido** de `dist/` a `public_html/` (incluye `.htaccess`, actívalo con «mostrar archivos ocultos»).
3. En `public_html/api/` copia `config.example.php` como `config.php` y llena los correos.
   El remitente (`from`) debe ser un buzón del mismo dominio creado en cPanel.
4. Requiere PHP 8.1+ y Apache con `mod_rewrite` (estándar en cPanel).

Para una subcarpeta: `APP_BASE=/carpeta/ npm run build`.

## Editar contenido

| Qué | Archivo |
| --- | --- |
| Menú, contacto, cifras, certificaciones | `src/data/site.js` |
| Quiénes somos, unidades, misión/visión/historia | `src/data/group.js` |
| Sectores y clientes | `src/data/sectors.js` |
| Servicios (4 páginas) | `src/data/services.js` |
| Hellios: autoclaves y líneas de equipo | `src/data/hellios.js` |
| Mapa de clientes (pines) | `src/data/map.js` |
| Colores y tipografía | `src/styles/index.css` (`@theme`) |

**Fotos:** las fotos del cliente están optimizadas en WebP en `public/img/fotos/`, los planos de cada autoclave en
`public/img/modelos/` y los logos (fondo transparente) en `public/img/logos/`. Para cambiar una foto, reemplaza el
archivo con el mismo nombre o cambia el `src` en el dato. Si un dato no trae `src`, `<Photo>` muestra un marcador
con la descripción de la foto que falta.

## Pendientes del cliente

- Logo de El Rey (cliente de vegetales): mientras, se muestra el nombre.
- Logo de la Universidad de Guanajuato en mejor resolución (el recibido es pequeño y claro).
- Logos oficiales en SVG o PNG con fondo transparente (los actuales se recortaron del PNG con fondo blanco).
- Misión, visión, valores e historia: el documento está vacío, hay **textos propuestos** en `src/data/group.js`.
- Maquila especializada: sin contenido en el documento, hay **textos propuestos** en `src/data/services.js`.
- Años de experiencia: el documento dice «más de 20» y «+25». Se usa +25.
- TASH600C: descripción incompleta y sin capacidad.
- Dominio, correo, teléfono, WhatsApp, direcciones, redes y link del sitio Hellios (`src/data/site.js`).
- Imagen para compartir en redes: `public/og.jpg` (1200×630).
