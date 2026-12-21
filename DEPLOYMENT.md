# Portfolio deployment

This Next.js app publishes a static export to GitHub Pages via **GitHub Actions**. The portfolio uses **https://wensday.co/** for canonical URLs, the sitemap and social cards. The workflow publishes to GitHub Pages only. If the primary domain is hosted separately, publish the complete contents of the same `out/` directory there, including `responsive/`, `_next/`, `robots.txt` and `sitemap.xml`.

## How it works

1. [CI](.github/workflows/ci.yml) builds pull requests targeting `main` or `master`. [Deploy](.github/workflows/deploy.yml) publishes pushes to those branches and supports manual runs.

2. `npm ci` installs dependencies. `npm run export` runs the same production build as `npm run build`.

3. [The preparation script](scripts/prepare-site.cjs) reads `model/data.js` and generates the sitemap, WebP files and `model/image-sets.json`. Use `public/assets/cover.jpg` for the landing artwork. Keep the original project images and gallery files in `public/assets/`. Restart `npm run dev` after adding or replacing source images so the variants are regenerated.

4. [Next.js](next.config.js) writes the site to `out/`. The browser picks static image files using `srcset` and `sizes`. The export needs no image server.

## Video previews and fonts

- In `model/data.js`, a local `coverVideo` uses `innerCover` as its preview. Set `coverVideoAspectRatio` for covers wider or narrower than 16:9. Muted inline playback starts automatically unless the browser reports reduced motion, reduced data, or a slow connection (3G or slower). In those cases the MP4 loads on activation. If autoplay is blocked, use the play button.
- For a YouTube or Vimeo item, use `type: "video"`, its original `url`, a descriptive `title` and a local `poster` path. Keep the privacy hash on unlisted Vimeo URLs. The player loads only when the visitor activates the preview. The original link stays available below it.
- Inconsolata Latin 400 is served locally. Keep [the font license](public/fonts/Inconsolata-OFL.txt) with the WOFF2 file. When replacing it, update the filename in both `styles/globals.css` and `pages/_document.js`.

## Cache policy for wensday.co

The export includes [Apache cache rules](public/.htaccess) in the hidden file `out/.htaccess`. GitHub Pages does not apply these rules. On Apache, check that `mod_headers` is enabled and the host permits `AllowOverride FileInfo` or the relevant directives. Merge the rules with the host's existing configuration, preserving redirects and access controls. If the host disallows overrides, configure the same headers at the server or CDN instead.

| Resource | Cache policy |
| --- | --- |
| HTML | Cache for 60 seconds, then revalidate |
| Sitemap, robots.txt and JSON | Revalidate before reuse |
| Original images, video and fonts | Cache for one day |
| Content-hashed WebP, JS and CSS | Cache for one year with `immutable` |

Upload new assets before HTML. Keep the previous build's files available during the transition so existing tabs can finish loading. If an original asset must change immediately, use a new filename or purge the cached response.

After publishing, check the actual headers on the primary host. Run these commands from the matching build directory.

```bash
curl -sSI https://wensday.co/
curl -sSI https://wensday.co/sitemap.xml
curl -sSI https://wensday.co/fonts/inconsolata-v37-latin-400.woff2
image=$(find out/responsive -name 'cover-*.webp' -print -quit)
curl -sSI "https://wensday.co/${image#out/}"
```

Check for HTTP 200 and a single `Cache-Control` policy per file. With browser caching enabled, open the homepage twice and confirm the hashed files are served from cache. On a project page, check that no third-party player loads before activation.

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
