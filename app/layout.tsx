import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CompareProvider } from "@/components/CompareContext";
import CompareBar from "@/components/CompareBar";
import { Analytics } from "@vercel/analytics/next";
import { GoogleAnalytics } from "@next/third-parties/google";
import Script from "next/script";
import ConsentBanner from "@/components/ConsentBanner";
import { JsonLd } from "@/components/JsonLd";
import { organizationSchema } from "@/lib/schema";

const geist = Geist({ subsets: ["latin"] });
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export const metadata: Metadata = {
  metadataBase: new URL("https://greenhomens.com"),
  title: "GreenHomeNS — Nova Scotia Heat Pump & Solar Installers",
  description:
    "Find trusted heat pump and solar installers in Nova Scotia. Compare ratings, see rebates up to $15,000, and get free quotes from certified contractors.",
  keywords: ["heat pump Nova Scotia", "solar panels Nova Scotia", "Efficiency NS rebate", "heat pump installer Halifax"],
  openGraph: {
    type: "website",
    siteName: "GreenHomeNS",
    locale: "en_CA",
    url: "https://greenhomens.com",
    title: "GreenHomeNS — Nova Scotia Heat Pump & Solar Installer Directory",
    description:
      "Find trusted heat pump and solar installers in Nova Scotia. Compare ratings, see Efficiency NS rebates, and get free quotes from certified contractors.",
  },
  twitter: {
    card: "summary_large_image",
    title: "GreenHomeNS — Nova Scotia Heat Pump & Solar Installer Directory",
    description:
      "Find trusted heat pump and solar installers in Nova Scotia. Compare ratings, see Efficiency NS rebates, and get free quotes from certified contractors.",
  },
  verification: process.env.GSC_VERIFICATION
    ? { google: process.env.GSC_VERIFICATION }
    : undefined,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className={`${geist.className} flex flex-col min-h-screen bg-white text-gray-900`}>
        {GA_ID && (
          <Script id="consent-default" strategy="beforeInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});`}
          </Script>
        )}
        <JsonLd data={organizationSchema()} />
        <CompareProvider>
          <Header />
          <div className="flex-1">{children}</div>
          <Footer />
          <CompareBar />
        </CompareProvider>
        <ConsentBanner />
        <Analytics />
        {GA_ID && <GoogleAnalytics gaId={GA_ID} />}
      </body>
    </html>
  );
}
