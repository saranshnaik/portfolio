# Portfolio (Next.js 15 + SQLite). The database is created and seeded at build time, as in deploy.yml.
FROM node:22-slim@sha256:be979e5523c76fa4d5ca4ebd3099078f220aa47ec39c48ad5b5df9314debd6eb AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
# public/ can be empty, and git keeps no empty folders: create it so the runtime COPY never fails.
RUN mkdir -p public \
    && npx tsx src/lib/db/migrate.ts \
    && npx tsx src/lib/db/seed.ts \
    && npm run build \
    && mkdir /seed \
    && mv sqlite.db /seed/sqlite.db \
    && rm -f sqlite.db-shm sqlite.db-wal \
    && npm prune --omit=dev

FROM node:22-slim@sha256:be979e5523c76fa4d5ca4ebd3099078f220aa47ec39c48ad5b5df9314debd6eb AS runtime
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1
WORKDIR /app
# next.config.ts is deliberately not copied: the build already applied it, and `next start`
# would otherwise try to download TypeScript at startup.
COPY --from=build --chown=10001:10001 /app/package.json ./
COPY --from=build --chown=10001:10001 /app/node_modules ./node_modules
COPY --from=build --chown=10001:10001 /app/.next ./.next
COPY --from=build --chown=10001:10001 /app/public ./public
COPY --from=build --chown=10001:10001 /seed/sqlite.db /seed/sqlite.db
COPY --chown=10001:10001 scripts/docker-entrypoint.sh /app/docker-entrypoint.sh
# The app opens ./sqlite.db; point it at a data directory that can be a volume.
RUN mkdir /data \
    && chown 10001:10001 /data /app \
    && ln -s /data/sqlite.db /app/sqlite.db
USER 10001:10001
VOLUME /data
EXPOSE 3000
ENTRYPOINT ["/bin/sh", "/app/docker-entrypoint.sh"]
