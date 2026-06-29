# Club Britania Morelia — Sitio Web Oficial

Sitio web estático premium del Club Britania Morelia, deployado en GitHub Pages.

- **Stack**: HTML5 + CSS3 vanilla + JS (zero dependencies)
- **Diseño**: Glassmorphism dark mode con paleta deportiva (verde esmeralda + dorado)
- **Deploy**: GitHub Pages (rama `main`, root)
- **URL final**: `https://aguitech.github.io/clubbritania/`

## Secciones

| # | Sección | Contenido |
|---|---|---|
| 1 | Hero | Lema, stats animados, badge disc giratorio |
| 2 | Sobre el club | Historia + valores |
| 3 | Categorías | Sub-7, Sub-9, Sub-11, Sub-13, Sub-15, Sub-17, Primera Fuerza |
| 4 | Cuerpo técnico | DT + coordinadores |
| 5 | Horarios | Calendario semanal |
| 6 | Sede | Ubicación + instalaciones |
| 7 | Galería | Grid de imágenes (placeholders) |
| 8 | Inscríbete | Form que abre WhatsApp pre-llenado |
| 9 | Síguenos | Facebook, Instagram, WhatsApp |

## Personalización

### Datos reales a sustituir (marcados con `<!-- TODO: -->`)

- **Historia del club**: completa con año de fundación, fundador, motivación
- **Cuerpo técnico**: nombres reales del DT, coordinadores, preparador físico
- **Horarios**: confirmar días/horarios exactos por categoría
- **Sede**: dirección exacta y link de Google Maps preciso
- **WhatsApp**: número real en `script.js` → `WA_PHONE` (formato internacional sin `+`)
- **Costo**: si quieres agregar una sección de precios/membresías

### Colores

Editar `:root` en `styles.css`:
- `--green`: color primario (cancha)
- `--gold`: acento (trofeos)

## Estructura

```
.
├── index.html      # Página principal
├── styles.css      # Diseño + animaciones + responsive
├── script.js       # Reveal, counters, WhatsApp pre-fill
├── .nojekyll       # Evita Jekyll
└── README.md
```

## Despliegue

Tras push a `main`, GitHub Pages publica automáticamente en:

- `https://aguitech.github.io/clubbritania/`

Para dominio custom (`britaniamorelia.com` o similar):
1. Settings → Pages → Custom domain
2. Crear CNAME en DNS apuntando a `aguitech.github.io`
