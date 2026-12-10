# tanmoy037.github.io

Personal site of Tanmoy Santra, Senior Software Engineer (Platform). Platform and SRE engineering on AWS and Kubernetes, and AI agents in production.

Live at [tanmoy037.github.io](https://tanmoy037.github.io).

## Structure

A single static page, no build step and no dependencies.

```
index.html          all content, semantic sections, SEO + JSON-LD
styles.css          one visual system (light + dark tokens, dark results console), responsive layout
script.js           progressive enhancement only: mobile menu, header rule, nav state
resume.pdf          current resume, linked from the hero and contact sections
404.html            GitHub Pages not-found page
favicon.svg         site icon (adapts to dark mode)
apple-touch-icon.png
og-image.png        1200×630 social preview
robots.txt, sitemap.xml
.nojekyll           serve files as-is on GitHub Pages
```

Fonts are Schibsted Grotesk and JetBrains Mono from Google Fonts, loaded without blocking render and with metric-matched fallbacks. Motion is limited to the results console drawing in once, and is off under `prefers-reduced-motion`.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

GitHub Pages serves the `main` branch from the repository root. Pushing to `main` publishes the site.

## Content notes

- Every number on the page comes from the resume. Don't add metrics that aren't on it.
- Articles in the Writing section link to the published posts on [Medium](https://medium.com/@tanmoysantra67). Update the list when new posts go out.
- When `resume.pdf` changes, replace the file in place so the links keep working.
- When the content changes, update `<lastmod>` in `sitemap.xml`.
