#!/usr/bin/env sh
cd "$(dirname "$0")"
if ! command -v node >/dev/null 2>&1; then
  echo "Node.js 18 or later is required: https://nodejs.org/"
  exit 1
fi
(sleep 1; if command -v open >/dev/null 2>&1; then open http://localhost:4173; elif command -v xdg-open >/dev/null 2>&1; then xdg-open http://localhost:4173; fi) >/dev/null 2>&1 &
node scripts/serve.mjs
