// @ts-check
import { defineConfig } from 'astro/config';
import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
  integrations: [
    icon({
      iconDir: 'src',
      include: { lucide: ['phone', 'mail', 'menu', 'x'] },
    }),
  ],
});
