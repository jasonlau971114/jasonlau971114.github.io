# Jason Lau Engineering Portfolio

A single-page Next.js portfolio covering PCB design, embedded firmware, connectivity, industrial monitoring, and full-stack software.

## Technologies

- Next.js App Router, React, and TypeScript
- CSS for responsive layouts and motion, with Canvas and SVG for the background and robot effects
- Sharp for build-time WebP image generation
- Lucide icons and locally hosted typefaces

## Portfolio sections

- `/#top` — Home
- `/#approach` — Engineering approach
- `/#projects` — Selected work
- `/#hardware` — Hardware engineering
- `/#embedded` — Embedded systems
- `/#automation` — Industrial automation
- `/#software` — Software engineering
- `/#enerpilot` — EnerPilot PMS reconstructed case study
- `/#about` — About
- `/#contact` — Contact

## Requirements

- Node.js 22 LTS or a newer supported LTS release
- npm

## Installation

```bash
npm ci
```

## Local development

```bash
npm run dev
```

Open http://localhost:3000.

## Customize

- Profile, links, navigation, and technical skills live in `data/site.ts`.
- Project copy and image assignments live in `data/engineering-projects.ts`.
- The workflow and reconstructions use concept illustrations. Keep captions accurate when changing these assets.
- `npm run dev` and `npm run build` prepare responsive WebP variants in `public/images/optimized/` from the source PNGs. Keep the source images in `public/images/portfolio/` or `public/images/projects/` and use their `/images/...` paths in the components.
- DM Mono, DM Sans, and Manrope are bundled from `public/fonts/`, which also contains their licenses.

## Project structure

| Path | Purpose |
| --- | --- |
| `app/` | Portfolio page, global styles, favicon, and search metadata |
| `components/` | Navigation, project dialogs, workflow sections, and visual effects |
| `data/` | Profile, project copy, skills, and image widths |
| `scripts/` | Responsive WebP generation, legacy link export, and local Pages preview |
| `public/images/portfolio/` | Original hero and portfolio artwork |
| `public/images/projects/` | Original project illustrations |
| `public/fonts/` | Self-hosted fonts and their licenses |
| `next.config.ts` | Static export and the responsive image loader |
| `.github/workflows/deploy.yml` | Builds and deploys the GitHub Pages artifact |

## Production build

Build and preview the same static files GitHub Pages will serve:

```bash
npm run build
npm run start
```

Open `http://127.0.0.1:4173/`. The build produces `out/`, including static landing pages that send old URLs to their corresponding homepage sections. `npm run dev` still serves the site at `http://localhost:3000/`.

## GitHub Pages deployment

1. Open **Settings → Pages** in `jasonlau971114/jasonlau971114.github.io`.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**. Leave **Custom domain** blank and enable **Enforce HTTPS** if available.
3. Push the workflow and source changes to `main`, or run **Deploy portfolio to GitHub Pages** manually from the **Actions** tab after the workflow has been committed.
4. Open the URL reported by the deployment job. The expected URL is [jasonlau971114.github.io](https://jasonlau971114.github.io/).

The workflow installs the locked dependencies, generates the WebP assets, and uploads `out/`. The canonical URL, Open Graph preview, and sitemap are configured in `data/github-pages.json`. Contact links open the visitor’s email client or social app.

### Migrate the existing root repository

Commit these source changes locally. In a fresh clone of the root repository, push a backup branch from its current `main`. Then import the local portfolio commit’s tracked files on a migration branch. This replaces the contents through a normal commit descended from the root repository’s `main`.

```powershell
Set-Location 'D:\embedded-engineer-portfolio'
git add -A
git diff --cached --stat
git commit -m "Configure portfolio for GitHub Pages root"
if ($LASTEXITCODE -ne 0) { throw "Local portfolio commit failed" }
$portfolioCommit = git rev-parse HEAD

Set-Location 'D:\'
if (Test-Path -LiteralPath 'D:\jason-pages-migration') { throw "Choose a new clone directory" }
git clone https://github.com/jasonlau971114/jasonlau971114.github.io.git 'jason-pages-migration'
if ($LASTEXITCODE -ne 0) { throw "Could not clone the existing root repository" }
Set-Location 'D:\jason-pages-migration'
git switch main
if ($LASTEXITCODE -ne 0) { throw "The destination needs a main branch before migration" }
$backup = 'backup-before-portfolio-' + (Get-Date -Format yyyyMMdd-HHmmss)
git push origin "HEAD:refs/heads/$backup"
if ($LASTEXITCODE -ne 0) { throw "Backup push failed" }
git switch -c migrate-root-portfolio
if ($LASTEXITCODE -ne 0 -or (git status --porcelain)) { throw "Expected a new, clean migration branch" }
git fetch 'D:/embedded-engineer-portfolio' $portfolioCommit
if ($LASTEXITCODE -ne 0) { throw "Could not fetch the local portfolio commit" }
git read-tree --reset -u FETCH_HEAD
if ($LASTEXITCODE -ne 0) { throw "Could not import the portfolio files" }
git diff --cached --stat
git commit -m "Replace root site with engineering portfolio"
if ($LASTEXITCODE -ne 0) { throw "Migration commit failed" }
git push -u origin migrate-root-portfolio
```

Use an unused clone directory and run the import only in that clean clone. Record the current Pages publishing source before changing it. Review a pull request from `migrate-root-portfolio` to `main`, set the Pages source to **GitHub Actions**, and merge when ready. Keep the backup branch available for rollback.

[GitHub Pages custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
