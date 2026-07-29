# Ryan Johnson — Resume

A static resume site with two variants built from shared content:

- **leadership** — the default, published at [ryanjohnson.ca](https://ryanjohnson.ca)
- **ic** — senior IC framing, PDF-only by default (never uploaded, never linked)

## Layout

```
.
├── build.js          renders both variants + PDFs into dist/
├── src/
│   ├── template.html design shell (HTML + inline CSS + inline JS) with slots
│   └── content.js    ALL resume content: shared facts + per-variant framing
├── fonts/            self-hosted woff2 (Inter, JetBrains Mono, Source Serif 4)
├── deploy.sh         uploads dist/index.html + fonts to S3, invalidates CloudFront
└── dist/             generated output (gitignored)
    ├── index.html                          published variant
    ├── leadership/index.html               preview (noindex)
    ├── ic/index.html                       preview (noindex)
    ├── Ryan_Johnson_Engineering_Leader.pdf
    └── Ryan_Johnson_Senior_Engineer.pdf
```

## Edit content

Everything lives in [`src/content.js`](src/content.js):

- **Shared facts** (contact, employers, titles, dates, skills, education) live in `shared` — edit once, both variants update.
- **Variant framing** (tagline, chip, Director-role lede and bullets, earlier-experience summary) lives in `variants.leadership` and `variants.ic`.

Rules enforced by the build: no em dashes in resume prose (use commas, colons, parentheses, or periods; date-range en dashes are fine). Titles, dates, and metrics are shared values so they cannot drift between variants.

Design changes (CSS, layout, chrome) go in [`src/template.html`](src/template.html).

## Build

```sh
npm run build
```

Renders both HTML variants and exports both PDFs via headless Chrome (uses your installed Google Chrome; override with `CHROME_BIN=/path/to/chrome`, or skip PDFs with `SKIP_PDF=1`).

The variant published at the site root defaults to leadership; override with:

```sh
PUBLISHED_VARIANT=ic npm run build
```

## Run locally

```sh
npm run dev
```

Serves `dist/` at `http://localhost:3000`. Previews: `/leadership/` and `/ic/`.

## Deploy

```sh
npm run deploy
```

Builds, then uploads `dist/index.html` + fonts to the S3 bucket behind the CloudFront distribution and invalidates `/index.html`. The IC preview and the PDFs are intentionally never uploaded.

## PDFs

Both PDFs are regenerated on every build via the print stylesheet (US Letter, two pages at comfortable type):

- `dist/Ryan_Johnson_Engineering_Leader.pdf`
- `dist/Ryan_Johnson_Senior_Engineer.pdf`
