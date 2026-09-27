# tanmoy037.github.io

Personal site of Tanmoy Santra — Senior Software Engineer (SRE, distributed systems, cloud infrastructure).

Live at [tanmoy037.github.io](https://tanmoy037.github.io).

## Structure

A single static page, no build step and no dependencies.

```
index.html          all content, semantic sections, SEO + JSON-LD
styles.css          one visual system (light + dark tokens), responsive layout
script.js           progressive enhancement only: mobile menu, nav state,
                    one-time reveal, architecture-diagram detail panel
404.html            GitHub Pages not-found page
favicon.svg         site icon (adapts to dark mode)
apple-touch-icon.png
og-image.png        1200×630 social preview
robots.txt, sitemap.xml
.nojekyll           serve files as-is on GitHub Pages
```

Fonts are IBM Plex Sans and IBM Plex Mono from Google Fonts, loaded without blocking render and with a metric-matched fallback.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

GitHub Pages serves the `main` branch from the repository root. Pushing to `main` publishes the site (`deploy.sh` wraps add/commit/push).

## Content notes

- Articles in the Writing section link to the published posts on [Medium](https://medium.com/@tanmoysantra67). Update the list when new posts go out.
- Keep claims verifiable: no metrics unless they can be backed up.
- When the content changes, update `<lastmod>` in `sitemap.xml`.
