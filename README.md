# Web de brzdev

Sitio de Braulio Reyes para cotizar páginas, tiendas y apps web. Una sola página estática hecha con [Astro](https://astro.build), sin base de datos ni cookies.

## Antes de publicar

Completa `src/config.ts`:

- `whatsapp` o `correo`: sin al menos uno, el formulario no puede enviar.
- `url`: el dominio final. Activa la dirección canónica y la imagen para compartir.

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
