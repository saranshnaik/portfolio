#!/bin/sh
# First start: copy the seeded database into the data directory. Later starts reuse it.
set -eu
[ -f /data/sqlite.db ] || cp /seed/sqlite.db /data/sqlite.db
exec node_modules/.bin/next start
