// @ts-check
import { existsSync } from 'node:fs';
import { defineConfig } from 'astro/config';

// Astro does not load .env into its own config. Real environment variables win.
if (existsSync('.env')) process.loadEnvFile('.env');

// https://astro.build/config
export default defineConfig({
  site: process.env.SITE_URL || undefined,
});
