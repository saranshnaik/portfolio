#!/usr/bin/env bash
# Build the same static export the GitHub Pages workflow builds (basePath /portfolio, no admin/API),
# without touching the working tree: the repo is copied to a staging folder first.
# Output: scripts/qa/.site/portfolio  (serve it with: node scripts/qa/serve.js)
set -eo pipefail

REPO="$(cd "$(dirname "$0")/../.." && pwd)"
STAGE="${QA_STAGE_DIR:-${TMPDIR:-/tmp}/portfolio-qa-stage}"
OUT="$REPO/scripts/qa/.site/portfolio"

mkdir -p "$STAGE"
# Fresh copy of the sources (staging is a throwaway build folder; node_modules is kept between runs).
rm -rf "$STAGE/src" "$STAGE/public" "$STAGE/out" "$STAGE/.next"
cd "$REPO"
tar -cf - --exclude=src/app/api --exclude=src/app/admin \
  src $([ -d public ] && echo public) next.config.ts package.json package-lock.json tsconfig.json postcss.config.mjs next-env.d.ts \
  | tar -xf - -C "$STAGE"

cd "$STAGE"
[ -d node_modules ] || npm ci --no-audit --no-fund
rm -f sqlite.db sqlite.db-shm sqlite.db-wal
npx tsx src/lib/db/migrate.ts >/dev/null
npx tsx src/lib/db/seed.ts >/dev/null

# MSYS2_ENV_CONV_EXCL stops Git Bash on Windows from rewriting "/portfolio" into a Windows path.
MSYS2_ENV_CONV_EXCL='PAGES_BASE_PATH' NEXT_OUTPUT=export PAGES_BASE_PATH=/portfolio npm run build > build.log 2>&1 \
  || { tail -30 build.log; echo "BUILD FAILED (full log: $STAGE/build.log)"; exit 1; }
grep -E "Route|First Load JS shared" build.log || true

rm -rf "$OUT" && mkdir -p "$(dirname "$OUT")" && cp -r out "$OUT"
echo "BUILD OK -> $OUT"
