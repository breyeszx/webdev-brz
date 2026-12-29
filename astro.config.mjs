import { defineConfig } from 'astro/config';
import { sitio } from './src/config.ts';

export default defineConfig({
  site: sitio.url || undefined,
  devToolbar: { enabled: false },
});
