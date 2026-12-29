# Web de brzdev

Sitio de Braulio Reyes para cotizar páginas, tiendas y apps web. Una sola página estática hecha con [Astro](https://astro.build), sin base de datos ni cookies.

## Publicar en Vercel

Importa el repositorio. Vercel reconoce Astro y no hay que configurar nada más. Mientras no haya dominio propio, el sitio usa la dirección del proyecto en Vercel para la imagen al compartir.

En `src/config.ts` puedes cambiar:

- `whatsapp` y `correo`: sin al menos uno, el formulario no puede enviar.
- `url`: el dominio propio, cuando lo tengas.

## Trabajar en el sitio

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run check && npm run build
```

El resultado queda en `dist/` y sirve en cualquier hosting estático.

## Dónde está cada cosa

| Carpeta | Contenido |
|---|---|
| `src/config.ts` | Contacto, dominio y descripción |
| `src/components` | Una sección por archivo, con sus textos arriba |
| `src/styles/base.css` | Base del sitio y olas |
| `src/assets` | Chungungo y paisaje separados en capas |
| `marca` | Manual y kit. Colores, letra y logos salen de aquí |

El formulario no guarda datos: arma el mensaje y abre WhatsApp o el correo para que la persona lo envíe.
