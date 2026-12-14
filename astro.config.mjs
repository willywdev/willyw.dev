// @ts-check
import { defineConfig } from 'astro/config';
import { readFile, writeFile } from 'node:fs/promises';

import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';
import icon from 'astro-icon';
import sitemap from '@astrojs/sitemap';

// Header für alle Antworten. Die CSP setzt Astro als <meta>-Tag in jede Seite
// (security.csp), so gilt sie auch für die 404-Seite und jede URL-Variante.
const securityHeaders = {
  'Strict-Transport-Security': 'max-age=63072000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), browsing-topics=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
};

/** @returns {import('astro').AstroIntegration} */
function vercelSecurityHeaders() {
  return {
    name: 'vercel-security-headers',
    hooks: {
      'astro:build:done': async ({ logger }) => {
        const file = new URL('./.vercel/output/config.json', import.meta.url);
        let config;
        try {
          config = JSON.parse(await readFile(file, 'utf-8'));
        } catch {
          logger.warn('.vercel/output/config.json nicht gefunden, Security-Header übersprungen');
          return;
        }
        config.routes = [
          { src: '/(.*)', headers: securityHeaders, continue: true },
          ...(config.routes ?? []),
        ];
        await writeFile(file, JSON.stringify(config, null, '\t'));
      },
    },
  };
}

// https://astro.build/config
export default defineConfig({
  site: "https://willyw.dev",
  integrations: [
    icon(),
    sitemap({
      filter: (page) => !/\/downloads\/?$/.test(new URL(page).pathname),
      i18n: { defaultLocale: "de", locales: { de: "de", en: "en" } },
    }),
    vercelSecurityHeaders(),
  ],

  vite: {
    plugins: [tailwindcss()]
  },

  adapter: vercel(),

  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'none'",
      ],
    },
  },

  i18n: {
    defaultLocale: "de",
    locales: ["de", "en"],
    routing: { prefixDefaultLocale: false },
  },
});
