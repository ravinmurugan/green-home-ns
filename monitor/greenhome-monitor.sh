#!/usr/bin/env bash
# GreenHomeNS self-healing monitor — runs daily on-box (launchd), owned locally.
#
# Fixes the three failure modes that caused a month of repeating false alarms:
#   1. False 403/"crisis" — old monitor hit the apex, saw a 307 redirect, misread
#      it as an error. This one FOLLOWS redirects and checks the FINAL status on
#      both apex and www, and only alerts after a SECOND confirming re-check.
#   2. 37-day deploy rot — fixes reached GitHub but Vercel never shipped. This one
#      compares the live build SHA (/api/version) to origin/main and SELF-HEALS by
#      running deploy.sh when they drift and the tree is clean.
#   3. Stale/false facts sitting live — greps live HTML for known-false strings
#      (CleanHeat, $13,000, wrong OHPA name) and alerts if any resurface.
#
# Verifier discipline: nothing becomes an alert on a single reading. Health and
# canary failures are re-checked once before crying wolf. Healthy runs send a
# quiet daily heartbeat (never silent — silence hides a dead cron).
set -uo pipefail

REPO="$HOME/Desktop/green-home-ns"
LIVE="https://www.greenhomens.com"
APEX="https://greenhomens.com"
LOG="$REPO/monitor/monitor.log"
TG_ENV="$HOME/Desktop/telegram-claude-bot/.env"

cd "$REPO" || exit 1

ts() { date '+%Y-%m-%d %H:%M:%S'; }
log() { echo "[$(ts)] $*" >> "$LOG"; }

# ── Telegram ──────────────────────────────────────────────────────────────────
tg_send() {
  local text="$1"
  [ -f "$TG_ENV" ] || { log "no telegram .env — cannot alert"; return; }
  # shellcheck disable=SC1090
  local token chat
  token="$(grep -E '^TELEGRAM_TOKEN=' "$TG_ENV" | head -1 | cut -d= -f2-)"
  chat="$(grep -E '^ALLOWED_CHAT_IDS=' "$TG_ENV" | head -1 | cut -d= -f2- | tr ',' '\n' | head -1 | tr -d ' ')"
  [ -n "$token" ] && [ -n "$chat" ] || { log "telegram token/chat missing"; return; }
  curl -fsS --max-time 15 "https://api.telegram.org/bot${token}/sendMessage" \
    --data-urlencode "chat_id=${chat}" \
    --data-urlencode "text=${text}" \
    --data-urlencode "parse_mode=HTML" >/dev/null 2>&1 \
    || log "telegram send failed"
}

# Final HTTP status after following redirects. Returns e.g. "200".
final_status() {
  curl -sL -o /dev/null -w '%{http_code}' --max-time 20 "$1" 2>/dev/null || echo "000"
}

live_sha() {
  curl -fsSL --max-time 15 "$LIVE/api/version" 2>/dev/null \
    | sed -n 's/.*"sha":"\([^"]*\)".*/\1/p' || true
}

PROBLEMS=()   # human-readable problem lines
HEALED=()     # self-heal actions taken

# ── 1. Reachability (follow redirects; re-check before alerting) ───────────────
check_reach() {
  local url="$1" name="$2" code
  code="$(final_status "$url")"
  if [ "$code" != "200" ]; then
    sleep 5
    code="$(final_status "$url")"   # verifier: confirm before crying wolf
    [ "$code" != "200" ] && PROBLEMS+=("$name unreachable — final HTTP $code (after redirects)")
  fi
  log "reach $name=$code"
}
check_reach "$APEX" "apex"
check_reach "$LIVE" "www"

# ── 2. Deploy freshness + SELF-HEAL ───────────────────────────────────────────
git fetch origin main --quiet 2>/dev/null
ORIGIN_SHA="$(git rev-parse origin/main 2>/dev/null || echo unknown)"
LIVE_SHA="$(live_sha)"
log "deploy origin=$ORIGIN_SHA live=$LIVE_SHA"

if [ -n "$LIVE_SHA" ] && [ "$LIVE_SHA" != "unknown" ] && [ "$LIVE_SHA" != "$ORIGIN_SHA" ]; then
  # Live build != what's on GitHub main. That's the 37-day-rot signature.
  if git diff --quiet && git diff --cached --quiet; then
    log "DRIFT: live!=origin, tree clean — self-healing via deploy.sh"
    if ./deploy.sh "chore(monitor): self-heal deploy — live was stale" >> "$LOG" 2>&1; then
      HEALED+=("Deploy drift detected (live $LIVE_SHA ≠ origin $ORIGIN_SHA) — auto-redeployed ✓")
    else
      PROBLEMS+=("Deploy drift AND self-heal deploy.sh FAILED — Vercel may be down. Live still on $LIVE_SHA")
    fi
  else
    PROBLEMS+=("Deploy drift (live $LIVE_SHA ≠ origin $ORIGIN_SHA) but working tree dirty — not auto-deploying. Manual review.")
  fi
elif [ -z "$LIVE_SHA" ] || [ "$LIVE_SHA" = "unknown" ]; then
  PROBLEMS+=("Cannot read live build SHA from /api/version — deploy verify blind.")
fi

# ── 3. Accuracy canaries — known-false strings must NOT appear live ────────────
# Update this list whenever a fact is corrected. A match = a false claim resurfaced.
FORBIDDEN=("CleanHeat" "13,000" "Oil Heat Affordability")
CANARY_PAGES=("/rebates" "/tools/rebate-quiz" "/tools/savings-calculator" "/tools/rebate-guide" "/solar")
for page in "${CANARY_PAGES[@]}"; do
  html="$(curl -fsSL --max-time 20 "$LIVE$page" 2>/dev/null || true)"
  [ -z "$html" ] && continue
  for bad in "${FORBIDDEN[@]}"; do
    if grep -qiF "$bad" <<<"$html"; then
      sleep 2
      html2="$(curl -fsSL --max-time 20 "$LIVE$page" 2>/dev/null || true)"  # verifier re-fetch
      grep -qiF "$bad" <<<"$html2" && PROBLEMS+=("False fact live on $page: contains \"$bad\"")
    fi
  done
done

# ── Report ────────────────────────────────────────────────────────────────────
if [ "${#PROBLEMS[@]}" -gt 0 ]; then
  msg="🔴 <b>GreenHomeNS monitor — ${#PROBLEMS[@]} issue(s)</b>"
  for p in "${PROBLEMS[@]}"; do msg="$msg"$'\n'"• $p"; done
  [ "${#HEALED[@]}" -gt 0 ] && for h in "${HEALED[@]}"; do msg="$msg"$'\n'"🟢 $h"; done
  tg_send "$msg"
  log "ALERT sent (${#PROBLEMS[@]} problems, ${#HEALED[@]} heals)"
elif [ "${#HEALED[@]}" -gt 0 ]; then
  msg="🟢 <b>GreenHomeNS monitor — self-healed</b>"
  for h in "${HEALED[@]}"; do msg="$msg"$'\n'"• $h"; done
  tg_send "$msg"
  log "self-heal reported"
else
  # Quiet daily heartbeat — proves the cron is alive and site is green.
  tg_send "✅ GreenHomeNS healthy — site live, deploy fresh ($ORIGIN_SHA), no false facts. $(date '+%b %-d')"
  log "heartbeat — all green"
fi
