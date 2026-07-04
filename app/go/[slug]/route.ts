import { NextRequest, NextResponse } from "next/server";
import { getInstallerBySlug } from "@/data/installers/index";

export async function GET(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const installer = getInstallerBySlug(slug);

  if (!installer) {
    return NextResponse.redirect(new URL("/installers", request.url));
  }

  // Resolve destination: partner referral URL if set, else the plain website.
  const base = installer.referral?.url || installer.website;
  const sponsored = Boolean(installer.referral?.sponsored);
  let target: URL;
  try {
    target = new URL(base);
  } catch {
    return NextResponse.redirect(new URL(`/installers/${slug}`, request.url), { status: 302 });
  }

  // Tag so the partner can attribute the booking back to us (referral invoicing).
  target.searchParams.set("utm_source", "greenhomens");
  target.searchParams.set("utm_medium", "referral");
  target.searchParams.set("utm_campaign", "installer-directory");
  if (installer.referral?.code) target.searchParams.set("ref", installer.referral.code);

  console.log(
    JSON.stringify({
      event: "outbound_click",
      slug,
      installer: installer.name,
      sponsored,
      destination: target.origin + target.pathname,
      timestamp: new Date().toISOString(),
      referrer: request.headers.get("referer") ?? "",
      userAgent: request.headers.get("user-agent") ?? "",
      ip: request.headers.get("x-forwarded-for") ?? request.headers.get("x-real-ip") ?? "",
    })
  );

  return NextResponse.redirect(target.toString(), { status: 302 });
}
