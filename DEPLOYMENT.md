# GitHub Pages deployment

This Next.js app publishes a static export to GitHub Pages via **GitHub Actions**. The portfolio uses **https://wensday.co/** for canonical URLs, the sitemap and social cards. The workflow publishes to GitHub Pages only. If the primary domain is hosted separately, publish the complete contents of the same `out/` directory there, including `responsive/`, `_next/`, `robots.txt` and `sitemap.xml`.

## How it works

1. [CI](.github/workflows/ci.yml) builds pull requests targeting `main` or `master`. [Deploy](.github/workflows/deploy.yml) publishes pushes to those branches and supports manual runs.

2. `npm ci` installs dependencies. `npm run export` runs the same production build as `npm run build`.

3. [The preparation script](scripts/prepare-site.cjs) reads `model/data.js` and generates the sitemap, WebP files and `model/image-sets.json`. Use `public/assets/cover.jpg` for the landing artwork. Keep the original project images and gallery files in `public/assets/`. Restart `npm run dev` after adding or replacing source images so the variants are regenerated.

4. [Next.js](next.config.js) writes the site to `out/`. The browser picks static image files using `srcset` and `sizes`. The export needs no image server.

## Search Console

For HTML tag verification of the URL-prefix property `https://wensday.co/`, set `GOOGLE_SITE_VERIFICATION` to the tag's **content value only** in the environment that builds the primary site. GitHub Actions reads the repository variable of the same name. Leave it unset if the property is already verified via DNS.

After publishing to the primary domain, verify that [the sitemap](https://wensday.co/sitemap.xml) returns XML and submit it in [Search Console](https://search.google.com/search-console). Check a project URL and the homepage. Keep the independent `yiwenl.github.io/Sketches/` route available.

## Repository settings

Under **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions** (not “Deploy from a branch”). Do not commit the contents of `out/` to the repo.

## Local development

Use Node.js 22.13+ or 20.19+ for loading the shared ES modules from the build script. Install development dependencies so Sharp is available.

```bash
npm install
npm run dev
```

## Local production preview

```bash
npm run export
```

Then serve `out/` with any static file server, for example:

```bash
npx serve out
```

```bash
python -m http.server 8000 --directory out
```
