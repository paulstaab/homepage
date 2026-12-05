import { defineConfig, envField } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://paulstaab.de',
  env: {
    schema: {
      LEGAL_STREET: envField.string({ context: 'server', access: 'secret' }),
      LEGAL_CITY: envField.string({ context: 'server', access: 'secret' }),
      LEGAL_EMAIL: envField.string({ context: 'server', access: 'secret' }),
    },
  },
  integrations: [
    sitemap({
      filter: (page) => !/^\/(impressum|datenschutz)\/?$/.test(new URL(page).pathname),
    }),
  ],
});
