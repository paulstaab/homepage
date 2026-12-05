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

## Positioning Goal (FDE / Frontier AI Labs)

The current strategic goal of this homepage is to appeal to hiring managers for Forward Deployed Engineer (FDE)-type positions at frontier AI labs.

Desired impression:

"This person ships production AI systems, writes code every day, understands distributed software architecture, and can help build the platform behind frontier models."

Additional impression to preserve:

"This person is an experienced consultant who can manage customer relationships and has strong experience delivering in the German enterprise market."

Messaging ratio target:

- Aim for approximately 20% architect framing and 80% builder framing.
- Favor hands-on engineering language over consulting or transformation language.
- Still communicate credible customer-facing leadership: stakeholder management, discovery, alignment, and delivery in complex enterprise environments.
- In homepage messaging, aim for approximately 60% "what AI can be used for" and 40% "how it is implemented."
- Lead with outcomes, use cases, and production value; use technical depth as supporting evidence.

Wording guidance:

- De-emphasize "Enterprise Adoption" in headings and copy.
- Prefer terms such as: AI Systems, Infrastructure, Developer Experience, Runtime Systems, Reliability, and Production Engineering.
- Prefer phrasing that highlights solved problems first (automation, decision support, quality, speed, reliability), then implementation details.

When editing homepage copy, optimize for relevance to FDE/frontier roles at companies such as OpenAI, Anthropic, Mistral, and Microsoft Frontier.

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
