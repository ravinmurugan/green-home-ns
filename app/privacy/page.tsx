import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy & Cookies — GreenHomeNS",
  description:
    "How GreenHomeNS handles your data, cookies, and email. Analytics stays off until you consent.",
  alternates: { canonical: "https://greenhomens.com/privacy" },
};

const UPDATED = "July 2026";

export default function PrivacyPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-12 prose prose-green">
      <h1 className="text-3xl font-bold text-gray-900">Privacy &amp; Cookies</h1>
      <p className="text-sm text-gray-500">Last updated: {UPDATED}</p>

      <h2 className="text-xl font-semibold text-gray-900 mt-8">Who we are</h2>
      <p className="text-gray-700">
        GreenHomeNS is a Nova Scotia directory that helps homeowners compare heat
        pump and solar installers and find current rebates. You can reach us at{" "}
        <a href="mailto:hello@greenhomens.com" className="text-green-700 underline">
          hello@greenhomens.com
        </a>
        .
      </p>

      <h2 className="text-xl font-semibold text-gray-900 mt-8">Cookies &amp; analytics</h2>
      <p className="text-gray-700">
        We use Google Analytics and Vercel Analytics to understand how visitors use
        the site. Analytics cookies stay <strong>off by default</strong> — Google
        Analytics collects nothing until you press <em>Accept</em> on our cookie
        banner (Google Consent Mode). You can change your mind anytime by clearing
        your browser storage for this site. We do not use advertising or
        cross-site tracking cookies.
      </p>

      <h2 className="text-xl font-semibold text-gray-900 mt-8">Email &amp; leads</h2>
      <p className="text-gray-700">
        If you sign up for rebate alerts, we store your email with Resend to send
        you occasional updates when Nova Scotia rebate programs change. Every email
        has an unsubscribe link and you can opt out at any time (CASL compliant).
        If you request a quote, we pass your details only to the installer you
        selected so they can contact you.
      </p>

      <h2 className="text-xl font-semibold text-gray-900 mt-8">Affiliate disclosure</h2>
      <p className="text-gray-700">
        Some outbound links may earn GreenHomeNS a referral fee at no cost to you.
        This never affects a company&apos;s score or placement — rankings are
        editorial.
      </p>

      <h2 className="text-xl font-semibold text-gray-900 mt-8">Your rights</h2>
      <p className="text-gray-700">
        Email us to access or delete any data we hold about you. We honour requests
        under Canadian privacy law (PIPEDA) and Quebec Law 25.
      </p>
    </main>
  );
}
