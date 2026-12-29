// @ts-check
import { existsSync } from 'node:fs';
import { defineConfig } from 'astro/config';

// Astro does not load .env into its own config. Real environment variables win.
if (existsSync('.env')) process.loadEnvFile('.env');

/**
 * Accepts values such as "example.com" or " https://example.com ".
 * A bad value must not break the deployment, so it is reported and skipped.
 * @param {string | undefined} value
 */
function toSiteUrl(value) {
  const text = value?.trim().replace(/^["']|["']$/g, '');
  if (!text) return undefined;

  const url = /^https?:\/\//i.test(text) ? text : `https://${text}`;
  if (URL.canParse(url)) return url;

  console.warn('[config] SITE_URL is not a valid URL and was ignored.');
  return undefined;
}

// https://astro.build/config
export default defineConfig({
  // Vercel provides the production domain, used when SITE_URL is missing or invalid.
  site: toSiteUrl(process.env.SITE_URL) ?? toSiteUrl(process.env.VERCEL_PROJECT_PRODUCTION_URL),
});
