#!/usr/bin/env node
/**
 * GreenHomeNS — weekly rebate-program verification agent.
 *
 * What it does (this is what the footer "verified weekly by automated agent"
 * actually refers to — keep it honest):
 *   1. Reads every rebate program URL out of data/rebates/programs.ts
 *   2. HTTP-checks each official program page is still reachable (200/3xx)
 *   3. Writes data/rebates/last-verified.json { checkedAt, programs:[{id,url,ok,status}] }
 *   4. Diffs each program's open/closed status + max amount vs the last snapshot.
 *      If a rebate changed, emails the Resend audience a "NS rebate update" alert.
 *   5. If anything changed, commits + pushes so Vercel redeploys with a fresh date
 *
 * Scheduled weekly via ~/Library/LaunchAgents/com.rio.greenhomens-rebates.plist
 * Run manually:  node scripts/verify-rebates.mjs
 *
 * Rebate-alert broadcast needs env: RESEND_API_KEY + RESEND_AUDIENCE_ID.
 * Without them the diff still runs and logs; it just skips sending.
 */
import { readFile, writeFile } from "node:fs/promises";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const run = promisify(execFile);
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "data", "rebates", "last-verified.json");
const SNAP = join(ROOT, "data", "rebates", "programs-snapshot.json");

async function extractPrograms() {
  const src = await readFile(join(ROOT, "data", "rebates", "programs.ts"), "utf8");
  // Crude but stable positional parse: each program object contains exactly one
  // of each field, in this order. Zip the per-field matches back together.
  const ids = [...src.matchAll(/id:\s*"([^"]+)"/g)].map((m) => m[1]);
  const names = [...src.matchAll(/name:\s*"([^"]+)"/g)].map((m) => m[1]);
  const urls = [...src.matchAll(/url:\s*"([^"]+)"/g)].map((m) => m[1]);
  const amounts = [...src.matchAll(/maxAmount:\s*(\d+)/g)].map((m) => Number(m[1]));
  const actives = [...src.matchAll(/active:\s*(true|false)/g)].map((m) => m[1] === "true");
  return ids.map((id, i) => ({
    id,
    name: names[i],
    url: urls[i],
    maxAmount: amounts[i],
    active: actives[i],
  }));
}

// Compare current program facts against the committed snapshot. Returns the
// list of human-readable changes (empty on first run or when nothing moved).
function diffPrograms(current, previous) {
  if (!previous) return [];
  const prevById = new Map(previous.map((p) => [p.id, p]));
  const curById = new Map(current.map((p) => [p.id, p]));
  const changes = [];
  for (const p of current) {
    const was = prevById.get(p.id);
    if (!was) {
      changes.push(`🆕 New rebate: ${p.name}${p.active ? "" : " (not yet open)"}`);
      continue;
    }
    if (was.active !== p.active) {
      changes.push(p.active ? `✅ Now open: ${p.name}` : `⛔ Closed: ${p.name}`);
    }
    if (was.maxAmount !== p.maxAmount) {
      changes.push(
        `💰 ${p.name}: max rebate ${was.maxAmount > p.maxAmount ? "cut" : "raised"} $${was.maxAmount.toLocaleString()} → $${p.maxAmount.toLocaleString()}`
      );
    }
  }
  for (const p of previous) {
    if (!curById.has(p.id)) changes.push(`❌ Removed: ${p.name}`);
  }
  return changes;
}

// Send the rebate-change alert to the whole Resend audience (create + send).
async function sendRebateAlert(changes) {
  const apiKey = process.env.RESEND_API_KEY;
  const audienceId = process.env.RESEND_AUDIENCE_ID;
  const date = new Date().toISOString().slice(0, 10);
  if (!apiKey || !audienceId) {
    console.log(`[verify-rebates] (dry-run) would email ${changes.length} change(s):`);
    changes.forEach((c) => console.log(`   ${c}`));
    return;
  }
  const items = changes.map((c) => `<li style="margin:6px 0">${c}</li>`).join("");
  const html = `
    <h2>Nova Scotia rebate update</h2>
    <p>Something changed with the heat pump &amp; solar rebates we track:</p>
    <ul>${items}</ul>
    <p><a href="https://greenhomens.com/rebates">See the full rebate guide →</a></p>
    <p style="color:#888;font-size:12px">You're getting this because you signed up for GreenHomeNS rebate alerts.
    <a href="{{{RESEND_UNSUBSCRIBE_URL}}}">Unsubscribe</a>.</p>`;
  try {
    const res = await fetch("https://api.resend.com/broadcasts", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        audience_id: audienceId,
        from: "GreenHomeNS <alerts@greenhomens.com>",
        subject: `NS rebate update — ${date}`,
        name: `Rebate alert ${date}`,
        html,
      }),
    });
    const data = await res.json();
    if (!res.ok || !data.id) throw new Error(`create failed: ${JSON.stringify(data)}`);
    const send = await fetch(`https://api.resend.com/broadcasts/${data.id}/send`, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}` },
    });
    if (!send.ok) throw new Error(`send failed: ${send.status}`);
    console.log(`[verify-rebates] 📧 rebate alert broadcast sent (${changes.length} change(s))`);
  } catch (e) {
    console.error("[verify-rebates] rebate alert FAILED:", String(e.message || e));
  }
}

async function check(url) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 15000);
  try {
    let res = await fetch(url, { method: "HEAD", redirect: "follow", signal: ctrl.signal,
      headers: { "user-agent": "GreenHomeNS-RebateVerifier/1.0 (+https://greenhomens.com)" } });
    // some gov sites reject HEAD — fall back to GET
    if (res.status >= 400) {
      res = await fetch(url, { method: "GET", redirect: "follow", signal: ctrl.signal,
        headers: { "user-agent": "GreenHomeNS-RebateVerifier/1.0 (+https://greenhomens.com)" } });
    }
    return { ok: res.status < 400, status: res.status };
  } catch (e) {
    return { ok: false, status: 0, error: String(e.name || e) };
  } finally {
    clearTimeout(t);
  }
}

async function main() {
  const programs = await extractPrograms();

  // 1. Diff open/closed + amount vs last snapshot, alert subscribers on change.
  let previous = null;
  try {
    previous = JSON.parse(await readFile(SNAP, "utf8")).programs;
  } catch {
    /* first run — no snapshot yet */
  }
  const snapshot = programs.map(({ id, name, active, maxAmount }) => ({ id, name, active, maxAmount }));
  const changes = diffPrograms(snapshot, previous);
  if (changes.length) {
    console.log(`[verify-rebates] ${changes.length} rebate change(s) detected`);
    await sendRebateAlert(changes);
  } else if (previous) {
    console.log("[verify-rebates] no rebate changes since last snapshot");
  } else {
    console.log("[verify-rebates] baseline snapshot — no alert on first run");
  }
  await writeFile(SNAP, JSON.stringify({ takenAt: new Date().toISOString(), programs: snapshot }, null, 2) + "\n");

  // 2. Reachability check (unchanged — powers the "verified weekly" footer date).
  const results = [];
  for (const p of programs) {
    const r = await check(p.url);
    results.push({ id: p.id, url: p.url, ...r });
    console.log(`[verify-rebates] ${r.ok ? "OK " : "DEAD"} ${r.status} ${p.id}`);
  }
  const dead = results.filter((r) => !r.ok);
  const payload = {
    checkedAt: new Date().toISOString(),
    total: results.length,
    reachable: results.length - dead.length,
    programs: results,
  };
  await writeFile(OUT, JSON.stringify(payload, null, 2) + "\n");
  console.log(`[verify-rebates] ${payload.reachable}/${payload.total} reachable, wrote ${OUT}`);
  if (dead.length) console.warn(`[verify-rebates] ⚠ ${dead.length} dead: ${dead.map((d) => d.id).join(", ")}`);

  // 3. Commit + push the timestamp + snapshot so Vercel redeploys with the new date.
  try {
    await run("git", ["add", "data/rebates/last-verified.json", "data/rebates/programs-snapshot.json"], { cwd: ROOT });
    const { stdout } = await run("git", ["status", "--porcelain", "data/rebates/last-verified.json", "data/rebates/programs-snapshot.json"], { cwd: ROOT });
    if (stdout.trim()) {
      const date = payload.checkedAt.slice(0, 10);
      await run("git", ["commit", "-m", `chore: weekly rebate verification ${date} (${payload.reachable}/${payload.total} live)`], { cwd: ROOT });
      await run("git", ["push", "origin", "main"], { cwd: ROOT });
      console.log("[verify-rebates] pushed update → Vercel will redeploy");
    } else {
      console.log("[verify-rebates] no change to commit");
    }
  } catch (e) {
    console.error("[verify-rebates] git step skipped:", String(e.message || e).split("\n")[0]);
  }
}

main().catch((e) => { console.error("[verify-rebates] FATAL", e); process.exit(1); });
