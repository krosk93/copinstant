# Copinstant · Rediseño web

Web corporativa de **Copinstant**, copistería e imprenta en León (C. Jaime Balmes, 8, Bajo).
Rediseño moderno, bilingüe (castellano / inglés) y responsive construido con Next.js 16,
App Router, TypeScript y Tailwind CSS 4.

## Puesta en marcha

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # compilación de producción
npm run start    # servidor de producción
npm run lint
```

La raíz `/` redirige a `/es` en el servidor. En el export estático de GitHub Pages, la portada generada elige `/es/` o `/en/` según el idioma del navegador.

## Rutas

| Ruta | Contenido |
| --- | --- |
| `/[lang]` | Inicio: hero, servicios, calculadora de precios, cómo funciona, tarifas, tesis, papelería, FAQ y contacto |
| `/[lang]/impresion` | Tarifas de impresión, acabados y formatos |
| `/[lang]/encuadernacion` | Tipos de encuadernación y tablas de precios de espiral y térmica |
| `/[lang]/papeleria` | Categorías, formas de compra y catálogo online |
| `/[lang]/tesis` | Formatos, tapas, encuadernación y proceso para tesis doctorales |
| `/[lang]/contacto` | Teléfono, email, dirección, horario y mapa |

`lang` admite `es` y `en`. Los pedidos online enlazan con la plataforma existente
[`imprime.copinstant.com`](https://imprime.copinstant.com/).

## Estructura

```text
src/
  app/[lang]/            Páginas y layout raíz bilingüe
  app/globals.css        Tokens de diseño, utilidades y animaciones
  components/            Header, footer, calculadora, tablas, FAQ, iconos…
  lib/
    dictionaries/        Textos ES/EN tipados (el diccionario ES es la fuente de tipos)
    i18n.ts              Utilidades de idioma, rutas y formato de precios
    prices.ts            Tarifas de impresión, encuadernación y extras
    site.ts              Datos de contacto, horario y enlaces
    assets.ts            Prefijo de assets para el basePath de GitHub Pages
  app/global-not-found.tsx  404 global de marca
scripts/pages-postbuild.mjs Portada e idioma para GitHub Pages
```

## Datos y contenido

- Los precios, horarios y datos de contacto se han tomado de la web actual de Copinstant
  (copinstant.com) y de su plataforma de pedidos.
- Las fotografías son las de la web original (`public/images`).
- Los textos se han reescrito para hacerlos más claros y directos, manteniendo la voz
  cercana de la marca ("en un pispás").
- La calculadora aplica las tarifas por tramos en tienda y la tarifa plana online.

## Accesibilidad y rendimiento

- Navegación con teclado, enlace "saltar al contenido", `aria-*` en menús y controles.
- Animaciones de entrada con `IntersectionObserver`, respetando `prefers-reduced-motion`.
- Imágenes optimizadas con `next/image`, fuentes autohospedadas con `next/font`.
- Metadatos, `hreflang`, sitemap, robots y datos estructurados `LocalBusiness`.

## Despliegue

### Docker

Imagen publicada en GitHub Container Registry:

```text
ghcr.io/krosk93/copinstant:latest
```

```bash
docker run --rm -p 3000:3000 ghcr.io/krosk93/copinstant:latest
```

El `Dockerfile` usa una build multi-stage con `output: "standalone"` de Next.js:
solo se copian al runtime el servidor standalone, los estáticos y los assets públicos.
La imagen final corre con usuario no-root sobre `node:22-alpine`.

Build local:

```bash
docker build -t copinstant:local .
docker run --rm -p 3000:3000 copinstant:local
```

El workflow `.github/workflows/docker.yml` compila y publica `linux/amd64` con caché
de Docker Buildx en GitHub Actions (GHA) y etiquetas `latest`, rama y SHA.

### GitHub Pages

Sitio estático:

```text
https://krosk93.github.io/copinstant/
```

El workflow `.github/workflows/pages.yml` genera un export estático con
`basePath` `/copinstant`, lo publica como artefacto de Pages y añade una portada
raíz que redirige a `/es/` o `/en/` según el idioma del navegador.

Para reproducirlo en local:

```bash
STATIC_EXPORT=true \
NEXT_PUBLIC_BASE_PATH=/copinstant \
NEXT_PUBLIC_SITE_URL=https://krosk93.github.io/copinstant \
npm run build

NEXT_PUBLIC_BASE_PATH=/copinstant \
NEXT_PUBLIC_SITE_URL=https://krosk93.github.io/copinstant \
npm run pages:postbuild
```

El resultado queda en `out/`.
