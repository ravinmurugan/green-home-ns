"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie } from "lucide-react";

// Google Consent Mode v2. The default state (analytics denied) is set in a
// beforeInteractive script in layout.tsx, so GA loads but collects nothing
// until the visitor accepts here. Choice persists in localStorage.
const KEY = "ghns_consent";

type Choice = "granted" | "denied";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function apply(choice: Choice) {
  window.gtag?.("consent", "update", {
    analytics_storage: choice,
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
}

export default function ConsentBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(KEY) as Choice | null;
    if (saved) {
      apply(saved);
    } else {
      setShow(true);
    }
  }, []);

  function choose(choice: Choice) {
    localStorage.setItem(KEY, choice);
    apply(choice);
    setShow(false);
  }

  if (!show) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 p-3 sm:p-4">
      <div className="max-w-3xl mx-auto bg-white border border-gray-200 shadow-xl rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex items-start gap-3 flex-1">
          <Cookie className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
          <p className="text-sm text-gray-700 leading-relaxed">
            We use cookies to understand traffic and improve GreenHomeNS. Analytics
            stays off until you accept.{" "}
            <Link href="/privacy" className="text-green-700 font-medium underline">
              Privacy &amp; cookies
            </Link>
          </p>
        </div>
        <div className="flex gap-2 shrink-0 w-full sm:w-auto">
          <button
            onClick={() => choose("denied")}
            className="flex-1 sm:flex-none px-4 py-2 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-100 border border-gray-200"
          >
            Decline
          </button>
          <button
            onClick={() => choose("granted")}
            className="flex-1 sm:flex-none px-5 py-2 rounded-xl text-sm font-semibold text-white bg-green-600 hover:bg-green-700"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
