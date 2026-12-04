#!/bin/sh
# Smoke test: build, start the container, check the home page, seeded API, admin login and the non-root user.
set -eu

IMG="${IMG:-portfolio:local}"
NAME="${NAME:-portfolio-smoke}"
PORT="${PORT:-3401}"
cleanup() { docker rm -f "$NAME" >/dev/null 2>&1 || true; }
trap cleanup EXIT

[ "${SKIP_BUILD:-0}" = "1" ] || docker build -t "$IMG" .
cleanup
docker run -d --name "$NAME" -p "$PORT:3000" -e ADMIN_PASSWORD=smoke-test-password "$IMG" >/dev/null

i=0
until curl -sf "http://127.0.0.1:$PORT/" >/dev/null 2>&1; do
  i=$((i + 1)); [ "$i" -le 40 ] || { echo "FAIL: server did not start"; docker logs "$NAME" | tail -20; exit 1; }
  sleep 2
done

curl -sf -o /dev/null "http://127.0.0.1:$PORT/Saransh_Naik_Resume.pdf" || { echo "FAIL: resume PDF not served"; exit 1; }

curl -s "http://127.0.0.1:$PORT/api/projects" | grep -q '"slug"' || { echo "FAIL: /api/projects returned no seeded data"; exit 1; }

curl -s -i -X POST "http://127.0.0.1:$PORT/api/admin/auth" -H 'Content-Type: application/json' \
  -d '{"password":"smoke-test-password"}' | grep -qi "set-cookie: admin_session" || { echo "FAIL: admin login"; exit 1; }
curl -s -i -X POST "http://127.0.0.1:$PORT/api/admin/auth" -H 'Content-Type: application/json' \
  -d '{"password":"wrong"}' | grep -qi "set-cookie: admin_session" && { echo "FAIL: wrong password accepted"; exit 1; }

uid="$(docker exec "$NAME" id -u)"
[ "$uid" != "0" ] || { echo "FAIL: container runs as root"; exit 1; }

echo "PASS: smoke test (uid=$uid)"
