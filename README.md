# Portfolio

Personal portfolio site of Saransh Naik: a public page with profile, projects, experience, achievements and skills, plus a password-protected admin panel that edits the content stored in SQLite. Live at **https://saranshnaik.github.io/portfolio/**.

[![docker](https://github.com/saranshnaik/portfolio/actions/workflows/docker.yml/badge.svg)](https://github.com/saranshnaik/portfolio/actions/workflows/docker.yml)
![TypeScript](https://img.shields.io/badge/language-TypeScript-3178C6)
![Next.js](https://img.shields.io/badge/Next.js-15-black)
![Docker](https://img.shields.io/badge/docker-ready-2496ED)

> Working on this repo (human or agent)? Start with [`CLAUDE.md`](CLAUDE.md) and [`PROGRESS.md`](PROGRESS.md).

## Demo

| Desktop (1280px) | Phone (390px) |
|---|---|
| ![Desktop screenshot](docs/screenshot-desktop.png) | <img src="docs/screenshot-mobile.png" alt="Phone screenshot" width="260"> |

## Problem

A portfolio should be easy to update and fast to load. Content (projects, experience, profile, social links) lives in a small database with an admin UI, while the public page is a fast, fully static Next.js export on GitHub Pages.

## Features

- **Public single page:** hero (availability line, resume link, fact strip), about + education, projects, experience, publications & achievements, skills, contact.
- **Design:** dark only, typographic. One 720px column and a shared label + content grid (`src/components/Row.tsx`). Newsreader serif headings with a rose accent (`#f0a8c0` on `#110f11`).
- **Resume:** links to the separate resume site (https://saranshnaik.github.io/resume/): the hero links the index; Contact links the ML / AI, Software Engineering and Security & Privacy versions.
- **Interaction:** active-section highlight in the nav; accessible mobile menu (Escape and outside-tap close it); "Read more" on long descriptions; "Show 7 more projects"; copy-email button; tap-to-call; skip link; visible focus rings; respects reduced motion.
- **Link previews:** Open Graph / Twitter card rendered at build time (`/og.png`).
- **Admin:** `/admin` edits profile, projects, experience and social links through REST-style API routes (server mode only, not on Pages).
- **Database:** created and seeded by scripts (`migrate.ts`, `seed.ts`). The static export mode (`NEXT_OUTPUT=export`) is used by the Pages workflow.

## Architecture

```mermaid
flowchart LR
    V[Visitor] --> H["Public page /<br/>prerendered at build"]
    A[Admin] --> AD["/admin UI"] --> API["API routes /api/*<br/>cookie check (ADMIN_PASSWORD)"]
    API --> ORM["Drizzle ORM"] --> DB[("SQLite sqlite.db<br/>profile, projects, experiences, social_links")]
    S["migrate.ts + seed.ts"] --> DB
    C["src/content/site.ts<br/>static content"] --> H
    DB -.->|read at build time| H
```

The home page is prerendered during `next build` from the seeded database plus `src/content/site.ts`. Admin edits are stored immediately, but they only show on the public page after the next build. The API routes read the database live.

## Editing content

| To change | Edit | Goes live |
|---|---|---|
| Name, title, tagline, bio, email, phone, resume index URL | `src/lib/db/seed.ts` (profile) | push to `main` |
| Projects (featured flag, order, links, tech) | `src/lib/db/seed.ts` (projects) | push to `main` |
| Experience entries (one bullet per line) | `src/lib/db/seed.ts` (experiences) | push to `main` |
| Availability line, education, highlights, skills, hero facts, project key results, resume versions | `src/content/site.ts` | push to `main` |
| Colours / fonts | `src/app/globals.css`, `src/app/layout.tsx` (keep `og.png/route.tsx` and `icon.svg` in sync) | push to `main` |

The Pages workflow migrates and re-seeds a fresh database on every deploy, so `seed.ts` is the source of truth for the live site. Don't add database columns: `migrate.ts` only creates missing tables, so put new static content in `src/content/site.ts`.

## Tech stack

| Part | Choice |
|---|---|
| Web | Next.js 15 (app router, Turbopack in dev), React 19, Tailwind CSS 4 |
| Fonts | Inter (text), Newsreader 400 (headings), JetBrains Mono 400 (dates, tech), via `next/font` |
| Data | SQLite via `better-sqlite3`, Drizzle ORM |
| Runtime | Node 22 (`node:22-slim`), non-root user (uid 10001), image about 896 MB |
| CI/CD | `deploy.yml`: static export to GitHub Pages on push to `main` (Node 20) |
| Docker CI | `docker.yml`: build + smoke test on push, pull request and monthly |

## Quickstart (Docker)

```bash
git clone https://github.com/saranshnaik/portfolio.git && cd portfolio
docker build -t portfolio:local .
docker run --rm -p 3000:3000 -e ADMIN_PASSWORD=choose-a-password -v portfolio-data:/data portfolio:local
```

Open http://localhost:3000 (admin at `/admin`). The first start copies the seeded database into the `portfolio-data` volume; later starts reuse it. `ADMIN_PASSWORD` is required for the admin panel (see `.env.local.example`).

Smoke test (builds the image, starts the container, checks the page, the link-preview image, the seeded API, admin login and the non-root user):

```bash
sh scripts/smoke-test.sh
```

## Local development (without Docker)

Needs Node 20+ (the Pages workflow uses 20, Docker uses 22).

```bash
npm ci
cp .env.local.example .env.local      # set ADMIN_PASSWORD
npx tsx src/lib/db/migrate.ts          # create tables in ./sqlite.db
npx tsx src/lib/db/seed.ts             # content
npm run dev
```

## Deployment (GitHub Pages)

`.github/workflows/deploy.yml` runs on every push to `main`:
1. It migrates and seeds a fresh SQLite database.
2. It removes `src/app/api` and `src/app/admin`, which need a server.
3. It builds with `NEXT_OUTPUT=export` and `PAGES_BASE_PATH=/portfolio`.
4. It publishes `out/`.

Notes on paths:
- Plain links to files in `public/` need `withBasePath()` (`src/lib/paths.ts`); `next/link` adds the base path itself.
- The preview image is a route named `og.png`, so the export writes a real `.png` that Pages serves as `image/png`.

## QA

Browser checks live in [`scripts/qa/`](scripts/qa/README.md). They have their own `package.json`, and CI and Docker don't use them. `build-static.sh` builds the same export as Pages without touching your working tree. `layout.js` and `interactions.js` exit non-zero on failure:

```bash
cd scripts/qa && npm ci && bash build-static.sh
node serve.js &                   # http://127.0.0.1:8766/portfolio/
node layout.js && node interactions.js
npm run lighthouse:mobile
```

## Project structure

```text
src/app/(public)/      public page and layout (skip link, nav, footer)
src/app/admin/         admin UI (server mode only)
src/app/api/           API routes (admin auth, profile, projects, experiences, social links)
src/app/og.png/        build-time link-preview image
src/components/        layout primitives (Container, Section, Row, TechList) and shared UI
src/features/          page sections (hero, about, projects, experience, achievements, skills, contact)
src/content/site.ts    static content not in the DB
src/lib/db/            schema, migrate and seed scripts, connection
public/                static files (currently none; the resume lives at saranshnaik.github.io/resume)
scripts/               Docker entrypoint, smoke test, qa/ browser checks
docs/                  screenshots, plans/ (dated design decisions)
.github/workflows/     deploy.yml (Pages), docker.yml (Docker CI)
CLAUDE.md, PROGRESS.md onboarding and current status
```

## Results / metrics

Measured on the live site on 2026-12-11 (Lighthouse 13.7, Chrome headless, `scripts/qa`):

| Check | Mobile | Desktop |
|---|---|---|
| Performance | 97–98 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |
| LCP / CLS | 1.1 s / 0 | 0.3 s / 0 |

- **Page weight:** 242 KiB transferred, 0 console errors.
- **Layout** (`layout.js`): one content box per width at 320 / 360 / 390 / 768 / 1280px, a single label-column position, no text below 4.5:1 contrast, no tap target under 24px, no horizontal overflow.
- **Interactions** (`interactions.js`): 18/18 checks pass.
- **Content:** 12 projects (5 featured), 3 experience entries, 3 publications/achievements, 6 skill groups, 3 resume versions.

## Limitations & roadmap

- The public page is prerendered, so content changes need a push (rebuild) to appear there.
- The admin check is a SHA-256 of the password plus a fixed salt stored in a cookie. That's fine for a personal site, not for multi-user use. Always set your own `ADMIN_PASSWORD`.
- Admin edits aren't used by the Pages build (it re-seeds from `seed.ts`).
- Roadmap: on-demand revalidation after admin edits; tests for the API routes.

## References

- Next.js, Drizzle ORM, better-sqlite3 and Tailwind CSS documentation.
- Author: Saransh.

## License

No license granted; all rights reserved.
