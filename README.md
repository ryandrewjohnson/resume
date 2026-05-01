# Ryan Johnson — Resume

A single-page static resume site. One HTML file, self-hosted fonts, no build step.

## Edit

All content and styles live in [`index.html`](index.html). Open it, change the text, save.

## Run locally

```sh
npm run dev
```

Serves the site at `http://localhost:3000` via `npx serve`.

## Deploy

It's static — drag and drop onto any static host:

- **Cloudflare Pages** — point at the repo, no build command, no output directory
- **GitHub Pages** — push to `gh-pages` or enable Pages on `main`
- **Netlify / Vercel** — connect the repo, no framework preset
- **S3 + CloudFront** — upload `index.html` + `fonts/`

No build step. The site is just `index.html` plus the `fonts/` directory.

## Layout

```
.
├── index.html      everything: HTML + inline CSS + inline JS
├── fonts/          self-hosted woff2 (Inter, JetBrains Mono, Source Serif 4)
├── package.json    only holds the `dev` script
└── README.md
```

## Print / save as PDF

The resume includes a tuned print stylesheet for single-page Letter. Use the print buttons (top-right or footer) or `⌘P` / `Ctrl+P`, then save as PDF.
