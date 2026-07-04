"use client";

// Outbound "Get a Quote" link. Fires a GA4 event (respects consent — gtag only
// exists after the visitor accepts) so affiliate clicks show up as conversions,
// then lets the browser follow the href to /go/[slug] for the server redirect.
type Props = {
  slug: string;
  installerName: string;
  sponsored?: boolean;
  className?: string;
  children: React.ReactNode;
};

export default function OutboundLink({
  slug,
  installerName,
  sponsored = false,
  className = "",
  children,
}: Props) {
  function track() {
    window.gtag?.("event", "affiliate_click", {
      installer_slug: slug,
      installer_name: installerName,
      sponsored,
    });
  }

  return (
    <a
      href={`/go/${slug}`}
      onClick={track}
      rel={sponsored ? "sponsored nofollow noopener" : "nofollow noopener"}
      target="_blank"
      className={className}
    >
      {children}
    </a>
  );
}
