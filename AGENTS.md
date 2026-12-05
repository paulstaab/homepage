# Paul Staab Homepage

This is a small Astro-based personal homepage deployed at `paulstaab.de`.

## Project Shape

- `src/pages/index.astro`: homepage content and project cards.
- `src/pages/impressum.astro`: German legal notice.
- `src/pages/datenschutz.astro`: German privacy policy.
- `src/components/LegalContact.astro`: shared contact details for the legal pages.
- `src/layouts/BaseLayout.astro`: shared HTML shell, navigation, footer, and global styles.
- `public/`: static assets served from the site root.
- `astro.config.mjs`: Astro config, including the canonical `site` URL and sitemap integration.

## Commands

- Install dependencies: `npm ci`
- Start local development server: `npm run dev`
- Build production output: `npm run build`
- Preview the built site: `npm run preview`

Build output is written to `dist/`.

## Development Notes

- Use Astro components and page routes; do not add Jekyll, Ruby, Bundler, or Makefile workflows.
- Use the latest Node.js LTS with npm LTS major `11` in CI, devcontainer setup, and `package.json` engines.
- Keep shared layout, metadata, navigation, footer, and global CSS in `src/layouts/BaseLayout.astro`.
- Add top-level pages under `src/pages/`; file names define routes.
- The homepage fetches selected GitHub repository metadata at build time and falls back to hardcoded project data if the GitHub API is unavailable.
- Keep the legal contact values in the ignored local environment file and GitHub Actions secrets. Preserve HTML character-reference encoding so the details remain readable without JavaScript.

## Legal and Privacy Rules

- Keep the site self-contained: do not load runtime assets, scripts, fonts, styles, or analytics from third-party services.
- Do not add Google Analytics or any other analytics/tracking scripts.
- Do not use Google Fonts or externally hosted fonts; use local assets or system fonts only.
- Do not set cookies or add code that requires cookie consent.

## Validation

After changes, run:

1. `npm run build`
2. `npm run preview` when a visual/manual check is useful.

Manually check `/`, `/impressum`, and `/datenschutz` for layout or content changes.
