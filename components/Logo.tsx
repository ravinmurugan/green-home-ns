// GreenHomeNS wordmark — inline SVG house+leaf mark in a green gradient badge,
// "GreenHome" wordmark + "NS" pill. Crisp at every size, no image asset.
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 32 32" className="w-8 h-8 shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id="ghns-mark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#22c55e" />
            <stop offset="1" stopColor="#065f46" />
          </linearGradient>
        </defs>
        <rect width="32" height="32" rx="9" fill="url(#ghns-mark)" />
        {/* house */}
        <path
          d="M16 6.5 L25 13.2 V24 a1.2 1.2 0 0 1-1.2 1.2 H8.2 A1.2 1.2 0 0 1 7 24 V13.2 Z"
          fill="none"
          stroke="#fff"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        {/* leaf */}
        <path
          d="M16 14.2 c-3.2 0-4.6 2.4-4.6 5.4 3.2 0 4.6-2.4 4.6-5.4 Z M16 14.2 c3.2 0 4.6 2.4 4.6 5.4-3.2 0-4.6-2.4-4.6-5.4 Z"
          fill="#fff"
        />
      </svg>
      <span className="font-bold text-lg tracking-tight leading-none">
        <span className="text-gray-900">GreenHome</span>
        <span className="ml-1 inline-flex items-center rounded-md bg-green-600 px-1.5 py-0.5 text-xs font-extrabold text-white align-middle">
          NS
        </span>
      </span>
    </span>
  );
}
