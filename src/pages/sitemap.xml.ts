import type { APIRoute } from "astro";
import { works } from "../data/site";

const paths = ["/", "/project/", ...works.map((work) => `/project/${work.slug}/`)];

/** Sitemap URLs must be absolute, so the list is empty until SITE_URL is set. */
export const GET: APIRoute = ({ site }) => {
  const urls = site ? paths.map((path) => `  <url><loc>${new URL(path, site)}</loc></url>`) : [];
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    "</urlset>",
  ].join("\n");
  return new Response(xml + "\n", { headers: { "Content-Type": "application/xml" } });
};
