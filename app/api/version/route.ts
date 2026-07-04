import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Build-time deploy stamp. deploy.sh injects DEPLOY_SHA as a build env var and
// then polls this endpoint until the live site serves the SHA it just pushed —
// which is how we prove a deploy actually landed instead of silently rotting.
export function GET() {
  return NextResponse.json({
    sha: process.env.DEPLOY_SHA ?? process.env.VERCEL_GIT_COMMIT_SHA ?? "unknown",
  });
}
