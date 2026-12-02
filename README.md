# Dmitry Lakhvich (`@ktt`) — Personal Page & Markdown Resumes

> **Making AI useful, profitable, and under your control.**

Personal landing page, 1-page short resume, and full CV — with **100% of content stored in Markdown** (`content/`), automatically built into a clean, print-to-PDF-ready static website via GitHub Actions and GitHub Pages.

- **Live site:** <https://ktt.dev/> · <https://dmitrylakhvich.com/> · [GitHub Pages mirror](https://reireirei.github.io/ktt/)
- **Contact:** [content/contact.md](content/contact.md) · **Editorial references:** [PROFILE-SOURCES.md](PROFILE-SOURCES.md)

## Markdown Content (Single Source of Truth)

All bio text, links, metrics, and resume sections live in plain English `.md` files (readable directly on GitHub as well as rendered on the website):

| Page | Markdown Source | Live URL | PDF |
| --- | --- | --- | --- |
| **About Me** (personal page) | [`content/about.md`](content/about.md) | <https://reireirei.github.io/ktt/> | — |
| **Short Resume** (1-page) | [`content/resume-short.md`](content/resume-short.md) | <https://reireirei.github.io/ktt/short.html> | [`Dmitry_Lakhvich_CV_Short.pdf`](pdf/Dmitry_Lakhvich_CV_Short.pdf) |
| **Full Resume / CV** | [`content/resume.md`](content/resume.md) | <https://reireirei.github.io/ktt/resume.html> | [`Dmitry_Lakhvich_CV.pdf`](pdf/Dmitry_Lakhvich_CV.pdf) |

> **Note on earlier LinkedIn history:** LinkedIn masks past employer names and dates for unauthenticated visitors. Ready-to-uncomment role templates are included inside `content/resume.md` so earlier positions can be dropped in directly in Markdown.

## Updating Content

1. Edit any `.md` file in `content/` (locally or right in the GitHub web editor).
2. Commit and push to `main`.
3. [`.github/workflows/pages.yml`](.github/workflows/pages.yml) runs `node scripts/build.mjs` (zero npm dependencies) and deploys the updated site to GitHub Pages automatically.

## Local Preview & PDF Export

The two production domains send anonymous `$pageview` events to PostHog US via
`assets/pageviews.js`. The project token is public by design. The origin CSP
must include `connect-src 'self' https://us.i.posthog.com`; no change to
`script-src` is needed. Local previews, PDF builds and GitHub Pages are excluded.
No cookies, session replay or click tracking; DNT and GPC suppress the request.

Requires only Node.js (no `npm install` needed):

```bash
# Build static site into _site/
node scripts/build.mjs

# Build static site + generate all A4 PDFs into pdf/
node scripts/build-pdf.mjs

# Render any standalone local Markdown resume (e.g. under gitignored local/) to PDF
node scripts/build-pdf.mjs --input local/resume-ai-infra.md --output local/cv.pdf

# Build and serve locally at http://127.0.0.1:8080
node scripts/build.mjs --serve
```

To export a crisp **1-page Short CV** or **Full CV PDF**, open the Short CV or Full CV page in your browser and click **PDF / Print** (uses a dedicated `@media print` A4 stylesheet).

## Project Layout

```text
.
├── assets/
│   ├── avatar.jpg             # Portrait photo
│   └── favicon.svg            # Monogram favicon
├── content/
│   ├── about.md               # Personal landing page (EN)
│   ├── resume-short.md        # 1-page Short Resume (EN)
│   └── resume.md              # Full Resume / CV (EN)
├── scripts/
│   └── build.mjs              # Zero-dependency Markdown -> static HTML builder
├── src/
│   ├── template.html          # Semantic HTML layout
│   ├── styles.css             # Editorial light/dark design + A4 print stylesheet
│   └── app.js                 # Theme toggle & print trigger
└── .github/workflows/
    └── pages.yml              # Automatic GitHub Pages deployment
```
