import { defineConfig } from 'astro/config';
import { sitio } from './src/config.ts';

const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  site: sitio.url || (vercel && `https://${vercel}`) || undefined,
  devToolbar: { enabled: false },
});
