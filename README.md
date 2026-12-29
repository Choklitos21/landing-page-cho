# Diego Morales: portfolio

My personal site, with the projects I've built, my experience and how to reach me.

**Live:** [landing-page-cho.vercel.app](https://landing-page-cho.vercel.app)

![Diego Morales, software developer](public/og-image.png)

## Built with

- [Astro](https://astro.build) and TypeScript, generating a fully static site
- Plain CSS with design tokens, no UI framework
- [Three.js](https://threejs.org) and [Vanta](https://www.vantajs.com) for the animated globe
- Vercel for hosting

## Features

- Case study page for each project, with an image gallery
- GitHub contribution calendar
- Images resized and converted to WebP at build time
- Animated globe that falls back to a still image on phones, on devices without GPU rendering, and for reduced motion
- Keyboard navigation, sitemap, `robots.txt` and social previews

## Run it locally

You need Node 22.12 or later and [pnpm](https://pnpm.io).

```sh
pnpm install
pnpm dev
```

The site opens at `localhost:4321`.

| Command | What it does |
| :-- | :-- |
| `pnpm dev` | Start the development server |
| `pnpm check` | Check types |
| `pnpm build` | Build the site into `dist/` |
| `pnpm preview` | Preview the build |
| `pnpm update:github` | Download the latest GitHub contributions |

## Environment variables

Both are optional.

| Variable | Used for |
| :-- | :-- |
| `SITE_URL` | Public address used in canonical links, the sitemap and social previews. Read from the environment or `.env`. On Vercel it defaults to the production domain. |
| `GITHUB_TOKEN` | Used by `pnpm update:github`. Must be set in the shell, since the script does not read `.env`. |

To refresh the contribution calendar on every deploy, use `pnpm update:github; pnpm build` as the build command.

## Project structure

```text
src/
├── data/site.ts      All the site's content
├── pages/            Routes
├── components/       Page sections and UI
├── assets/           Images processed at build time
└── styles/           Design tokens and shared styles
```

To add a project, add an entry to `works` in `src/data/site.ts`. Its page and sitemap entry are created automatically.

## Contact

[LinkedIn](https://www.linkedin.com/in/diego-morales-montoya/) · [GitHub](https://github.com/Choklitos21) · [Email](mailto:diego.mm09@hotmail.com)
