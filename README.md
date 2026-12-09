# Portfolio

Personal portfolio site: a public page with profile, projects and experience, plus a password-protected admin panel that edits the content stored in SQLite.

[![docker](https://github.com/saranshnaik/portfolio/actions/workflows/docker.yml/badge.svg)](https://github.com/saranshnaik/portfolio/actions/workflows/docker.yml)
![TypeScript](https://img.shields.io/badge/language-TypeScript-3178C6)
![Next.js](https://img.shields.io/badge/Next.js-15-black)
![Docker](https://img.shields.io/badge/docker-ready-2496ED)

## Demo

Screenshot: N/A (not captured yet). The home page title and the seeded API, checked against the running container:

```text
GET /               ->  <title>Saransh Naik | B.Tech CSE
GET /api/projects   ->  [{"id":1,"title":"Meeting Summarizer","slug":"meeting-summarizer", ...}]
```

## Problem

A portfolio should be easy to update without redeploying code. Content (projects, experience, profile, social links) lives in a small database with an admin UI, while the public page stays a fast, mostly static Next.js site. The same code can also be exported as a static site for GitHub Pages.

## Features

- Public single page: hero, about + education, projects, experience, publications & achievements, skills, contact
- Dark-only, typographic layout: one 720px column and a shared label + content grid (`src/components/Row.tsx`); links to the resume site (index + ML / SDE / Security variants); link-preview card (`/og.png`)
- Admin panel (`/admin`) to edit profile, projects, experience and social links
- REST-style API routes backing the admin panel
- Database created and seeded by scripts (`migrate.ts`, `seed.ts`)
- Static export mode (`NEXT_OUTPUT=export`) used by the GitHub Pages workflow

## Architecture

```mermaid
flowchart LR
    V[Visitor] --> H["Public page /<br/>prerendered at build"]
    A[Admin] --> AD["/admin UI"] --> API["API routes /api/*<br/>cookie check (ADMIN_PASSWORD)"]
    API --> ORM["Drizzle ORM"] --> DB[("SQLite sqlite.db<br/>profile, projects, experiences, social_links")]
    S["migrate.ts + seed.ts"] --> DB
    DB -.->|read at build time| H
```

The home page is prerendered during `next build` from the seeded database, so admin edits are stored immediately but only show on the public page after the next build. The API routes read the database live.

## Tech stack

| Part | Choice |
|---|---|
| Web | Next.js 15 (app router, Turbopack in dev), React 19, Tailwind CSS 4 |
| Data | SQLite via `better-sqlite3`, Drizzle ORM |
| Runtime | Node 22 (`node:22-slim`), non-root user (uid 10001), about 890 MB |
| Existing CI/CD | `deploy.yml`: static export to GitHub Pages on push to `main` |
| Docker CI | `docker.yml`: build + smoke test on push, pull request and monthly |

## Quickstart (Docker)

```bash
git clone https://github.com/saranshnaik/portfolio.git && cd portfolio
docker build -t portfolio:local .
docker run --rm -p 3000:3000 -e ADMIN_PASSWORD=choose-a-password -v portfolio-data:/data portfolio:local
```

Open http://localhost:3000 (admin at `/admin`). The first start copies the seeded database into the `portfolio-data` volume; later starts reuse it. `ADMIN_PASSWORD` is required for the admin panel (see `.env.local.example`).

Smoke test (builds, starts the container, checks the page, API, admin login and the non-root user):

```bash
sh scripts/smoke-test.sh
```

## Local development (without Docker)

Needs Node 20+ (the Pages workflow uses 20, Docker uses 22).

```bash
npm ci
cp .env.local.example .env.local      # set ADMIN_PASSWORD
npx tsx src/lib/db/migrate.ts          # create tables in ./sqlite.db
npx tsx src/lib/db/seed.ts             # sample content
npm run dev
```

Static export for GitHub Pages (admin and API are removed by the workflow, because they need a server): see `.github/workflows/deploy.yml`.

## Project structure

```text
src/app/(public)/      public page and layout
src/app/admin/         admin UI
src/app/api/           API routes (admin auth, profile, projects, experiences, social links)
src/features/          page sections (hero, about, projects, experience, achievements, skills, contact)
src/content/site.ts    static content not in the DB: availability line, education, highlights, skills, resume variants
public/                static files (currently none; the resume lives at saranshnaik.github.io/resume)
src/lib/db/            schema, migrate and seed scripts, connection
Dockerfile, scripts/   Docker image, entrypoint and smoke test
.github/workflows/     deploy.yml (Pages), docker.yml (Docker CI)
```

## Results / metrics

N/A: no evaluation.

## Limitations & roadmap

- The public page is prerendered, so content changes need a rebuild to appear there.
- The admin check is a SHA-256 of the password plus a fixed salt stored in a cookie; fine for a personal site, not for multi-user use. Always set your own `ADMIN_PASSWORD`.
- Roadmap: a screenshot for this README, on-demand revalidation after admin edits, tests for the API routes.

## References

- Next.js, Drizzle ORM, better-sqlite3 and Tailwind CSS documentation.
- Author: Saransh.

## License

No license granted; all rights reserved.
