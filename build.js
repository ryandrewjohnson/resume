#!/usr/bin/env node
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const { shared, variants } = require("./src/content");

const ROOT = __dirname;
const DIST = path.join(ROOT, "dist");
const PUBLISHED = process.env.PUBLISHED_VARIANT || "leadership";

if (!variants[PUBLISHED]) {
  console.error(`Unknown PUBLISHED_VARIANT "${PUBLISHED}". Valid: ${Object.keys(variants).join(", ")}`);
  process.exit(1);
}

// The em dash exists only in pageTitle (allowed) and design chrome in the template;
// resume prose must never contain one.
function assertNoEmDashes(node, keyPath) {
  if (typeof node === "string") {
    if (node.includes("—")) {
      console.error(`Em dash found in resume content at ${keyPath}:\n  ${node}`);
      process.exit(1);
    }
  } else if (Array.isArray(node)) {
    node.forEach((v, i) => assertNoEmDashes(v, `${keyPath}[${i}]`));
  } else if (node && typeof node === "object") {
    for (const [k, v] of Object.entries(node)) {
      if (k === "pageTitle") continue;
      assertNoEmDashes(v, `${keyPath}.${k}`);
    }
  }
}
assertNoEmDashes(shared, "shared");
assertNoEmDashes(variants, "variants");

const template = fs.readFileSync(path.join(ROOT, "src", "template.html"), "utf8");

function fill(tpl, map) {
  let out = tpl;
  for (const [slot, value] of Object.entries(map)) {
    out = out.split(`{{${slot}}}`).join(value);
  }
  const leftover = out.match(/\{\{[A-Z_]+\}\}/);
  if (leftover) {
    console.error(`Unfilled template slot: ${leftover[0]}`);
    process.exit(1);
  }
  return out;
}

const contactRows = shared.contact
  .map((c) => `      <div class="row"><span class="label">${c.label}</span>${c.html}</div>`)
  .join("\n");

const skillRows = shared.skills
  .map((row, i) => {
    const delay = i === 0 ? "" : ` style="transition-delay: ${i * 40}ms"`;
    const tags = row.items.map((it) => `<span class="tag">${it}</span>`).join("");
    return `      <div class="skill-row reveal"${delay}>
        <div class="cat">${row.cat}</div>
        <div class="tags">${tags}</div>
      </div>`;
  })
  .join("\n");

function roleHtml(job, { lede, bullets }) {
  const note = job.note ? `\n          <span class="note">${job.note}</span>` : "";
  const ledeHtml = lede ? `\n          <p class="lede">${lede}</p>` : "";
  const lis = bullets.map((b) => `            <li>${b}</li>`).join("\n");
  return `      <div class="role reveal" style="transition-delay: 40ms">
        <div class="meta">
          <span class="dates">${job.dates}</span>
          <span class="loc">${job.loc}</span>${note}
        </div>
        <div>
          <h3>${job.company}</h3>
          <div class="title-line">${job.title}<span class="arrow">·</span><span class="dates-inline">${job.dates}</span></div>${ledeHtml}
          <ul>
${lis}
          </ul>
        </div>
      </div>`;
}

const earlierHtml = `    <div class="earlier reveal">
      <div class="meta">
        <span class="dates">${shared.earlier.dates}</span>
        <span>${shared.earlier.span}</span>
      </div>
      <div>
        <p class="summary-text">${shared.earlier.summary}</p>
      </div>
    </div>`;

const educationItems = shared.education
  .map((ed, i) => {
    const delay = i === 0 ? "" : ` style="transition-delay: ${i * 60}ms"`;
    return `      <div class="item reveal"${delay}>
        <div class="meta">${ed.meta}</div>
        <div>
          <h4>${ed.school}</h4>
          <p>${ed.detail}</p>
        </div>
      </div>`;
  })
  .join("\n");

const teachingItem = `    <div class="item reveal">
      <div class="meta">${shared.teaching.meta}</div>
      <div>
        <h4>${shared.teaching.title}</h4>
        <p>${shared.teaching.detail}</p>
      </div>
    </div>`;

const now = new Date();
const version = `v${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, "0")}`;
const updated = now.toLocaleDateString("en-US", { month: "long", year: "numeric" });

function renderVariant(variant, { base, robots }) {
  const jobs = shared.employment;
  const roles = [
    roleHtml(jobs.careguideDirector, variant.director),
    roleHtml(jobs.careguidePrincipal, { lede: null, bullets: shared.principalBullets }),
    roleHtml(jobs.torstar, { lede: null, bullets: shared.torstarBullets }),
  ].join("\n\n");

  return fill(template, {
    TITLE: variant.pageTitle,
    DESCRIPTION: variant.description,
    ROBOTS: robots ? `<meta name="robots" content="noindex, nofollow" />` : "",
    BASE: base,
    VERSION: version,
    YEAR: String(now.getFullYear()),
    UPDATED: updated,
    CHIP: variant.chip,
    TAGLINE: variant.tagline,
    CONTACT_ROWS: contactRows,
    SUMMARY: shared.summary,
    SKILL_ROWS: skillRows,
    ROLES: roles,
    EARLIER: earlierHtml,
    EDUCATION_ITEMS: educationItems,
    TEACHING_ITEM: teachingItem,
  });
}

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });
fs.cpSync(path.join(ROOT, "fonts"), path.join(DIST, "fonts"), { recursive: true });

fs.writeFileSync(path.join(DIST, "index.html"), renderVariant(variants[PUBLISHED], { base: "", robots: false }));
console.log(`dist/index.html          <- ${PUBLISHED} (published)`);

for (const variant of Object.values(variants)) {
  const dir = path.join(DIST, variant.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), renderVariant(variant, { base: "../", robots: true }));
  console.log(`dist/${variant.slug}/index.html <- ${variant.slug} preview (noindex)`);
}

function findChrome() {
  const candidates = [
    process.env.CHROME_BIN,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
  ].filter(Boolean);
  return candidates.find((p) => fs.existsSync(p));
}

if (process.env.SKIP_PDF) {
  console.log("SKIP_PDF set; skipping PDF export.");
} else {
  const chrome = findChrome();
  if (!chrome) {
    console.error(
      "Chrome not found; cannot export PDFs. Install Google Chrome, set CHROME_BIN to a Chrome/Chromium binary, or run with SKIP_PDF=1."
    );
    process.exit(1);
  }
  for (const variant of Object.values(variants)) {
    const pdfPath = path.join(DIST, variant.pdfName);
    const pageUrl = `file://${path.join(DIST, variant.slug, "index.html")}`;
    execFileSync(chrome, [
      "--headless",
      "--disable-gpu",
      "--no-pdf-header-footer",
      "--virtual-time-budget=4000",
      `--print-to-pdf=${pdfPath}`,
      pageUrl,
    ], { stdio: "pipe" });
    console.log(`dist/${variant.pdfName}`);
  }
}
