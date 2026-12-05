# Paul Staab Homepage

## Local development with mise

Install [mise](https://mise.jdx.dev/getting-started), then run these commands from the repository root:

```sh
mise trust
mise install
mise exec -- npm ci
mise exec -- npm run dev
```

Open the local URL printed by Astro. The mise configuration selects Node.js 24 and npm 11 to match the dev container and CI.

To build and preview the production site:

```sh
mise exec -- npm run build
mise exec -- npm run preview
```

## Legal contact details

Set `LEGAL_STREET` (street and house number), `LEGAL_CITY` (postal code and city),
and `LEGAL_EMAIL` in your local `.env.local` and as repository Actions secrets.
The build requires all three values. Astro renders them as HTML character
references on the two legal pages. The rendered contact details are public
and can be read without JavaScript.

## GitHub Pages

In the repository's **Settings → Pages**, select **GitHub Actions** as the
source and set `paulstaab.de` as the custom domain. The website uses root-relative
URLs and expects that custom domain. Verify the domain in your GitHub account
and point the website's DNS records to GitHub Pages. Keep mail-related DNS
records when switching the website. Enable **Enforce HTTPS** once the
certificate is ready.

Push to `main` or run **Homepage CI and deploy** manually after configuring
the Actions secrets and Pages settings. Verify the homepage and both legal
pages on the custom domain after the DNS cutover.

Pull requests targeting `main` run **Build and check homepage** with sample
contact details. The check builds the site, validates HTML and links, and
scans the output for Google Fonts and Analytics.

[GitHub Pages custom domain setup](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
