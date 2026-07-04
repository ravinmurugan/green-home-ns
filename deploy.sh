#!/usr/bin/env bash
# GreenHomeNS — build + push + force Vercel prod deploy, then VERIFY it went live.
# Uses token from .env.local (gitignored). No manual auth needed.
#
# The verify step is the whole point: it polls the live site's /api/version until
# it serves the exact commit we just pushed. If Vercel silently fails to ship
# (the 37-day-rot bug), this exits non-zero and screams — no more false "it's live".
set -euo pipefail
cd "$(dirname "$0")"

LIVE_URL="https://www.greenhomens.com"

# Load creds
set -a; source .env.local; set +a
: "${VERCEL_TOKEN:?VERCEL_TOKEN missing in .env.local}"

# 1. Commit any staged/working changes (skip if clean)
if ! git diff --quiet || ! git diff --cached --quiet; then
  git add -A
  git commit -m "${1:-chore: deploy}"
fi

# 2. Push to GitHub
git push origin main

# 3. Force prod deploy (bypasses dead GitHub->Vercel hook). Stamp the build with
#    the SHA so we can verify THIS commit — not an old cached build — went live.
SHA="$(git rev-parse HEAD)"
echo "Deploying $SHA ..."
npx --yes vercel deploy --prod --yes \
  --token "$VERCEL_TOKEN" \
  --scope "$VERCEL_ORG_ID" \
  --build-env "DEPLOY_SHA=$SHA"

# 4. VERIFY LIVE — poll until the live site serves the SHA we just pushed.
echo "Verifying $LIVE_URL/api/version serves $SHA ..."
for i in $(seq 1 40); do
  LIVE_SHA="$(curl -fsS --max-time 10 "$LIVE_URL/api/version" 2>/dev/null \
    | sed -n 's/.*"sha":"\([^"]*\)".*/\1/p' || true)"
  if [ "$LIVE_SHA" = "$SHA" ]; then
    echo "✅ VERIFIED LIVE: $SHA is serving at $LIVE_URL"
    exit 0
  fi
  echo "  try $i/40 — live serving '${LIVE_SHA:-none}', waiting for $SHA ..."
  sleep 15
done

echo "❌ DEPLOY NOT VERIFIED after ~10min. Live site is NOT serving $SHA."
echo "   GitHub has the commit but Vercel did not ship it. Check Vercel dashboard."
exit 1
