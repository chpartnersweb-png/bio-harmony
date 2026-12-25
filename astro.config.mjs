// @ts-check
import { defineConfig } from 'astro/config';
import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
  site: 'https://bio-harmony.pages.dev',
  trailingSlash: 'always',
  integrations: [
    icon({
      iconDir: 'src',
      include: { lucide: ['phone', 'mail', 'menu', 'x'] },
    }),
  ],
});
