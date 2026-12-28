# Kit de marca brzdev

Versión 1.0. Las reglas de uso están en `brzdev-manual-de-marca.pdf`.

| Carpeta | Qué trae |
|---|---|
| `logo` | Horizontal, asomado y solo nombre. SVG y PNG |
| `icono` | Ícono en durazno, teal, marino y lima. SVG y PNG |
| `chungungo` | Cinco expresiones, asomado y celebrando. SVG y PNG |
| `ilustracion` | Portada para computador y para celular |
| `favicon` | Pestaña del navegador, celular e imagen para compartir |
| `web` | `brzdev.css`, `brzdev.json` y la letra Onest |

- Usa SVG siempre que puedas. El nombre ya viene en trazos: no necesitas instalar la letra para ver el logo.
- Botón marino sobre fondos claros. Botón lima solo sobre teal o marino.
- Onest es gratuita, con licencia SIL Open Font License 1.1 (`web/fonts/OFL.txt`).

## Favicon en la web

```html
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:image" content="https://TU-DOMINIO/imagen-para-compartir.png">
```
