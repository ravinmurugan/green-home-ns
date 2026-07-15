import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, BookOpen } from "lucide-react";
import { posts } from "@/app/blog/page";
import type { Metadata } from "next";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: `${post.title} | GreenHomeNS`,
    description: post.excerpt,
  };
}

// Full article content keyed by slug
const articleContent: Record<string, React.ReactNode> = {
  "ohpa-deadline-july-31-2026": (
    <div className="prose prose-gray max-w-none">
      <p className="text-lg leading-relaxed text-gray-700 mb-6">
        If you still heat your home with oil, this is the deadline that matters: <strong>July 31, 2026 is the last day to apply</strong> to the federal Oil to Heat Pump Affordability program (OHPA), according to Natural Resources Canada. After that, the most generous heat pump grant Canada has offered stops taking new applications.
      </p>
      <h2>What OHPA Is Worth</h2>
      <p>OHPA provides eligible lower-to-median-income households up to <strong>$10,000</strong> toward switching from an oil furnace or boiler to an electric cold-climate heat pump. In Nova Scotia, provincial top-ups historically stacked on top of the federal amount, pushing total support as high as $15,000 for qualifying homes.</p>
      <h2>The Nova Scotia Reality Check</h2>
      <p>Two things are true at once, and you need both:</p>
      <ul>
        <li><strong>The federal application window closes July 31, 2026</strong> — a hard national deadline.</li>
        <li><strong>Nova Scotia&apos;s OHPA funding is largely committed.</strong> Because of high demand, new NS applicants are increasingly being placed on a standby list rather than approved immediately. Funding is allocated on a first-approved basis.</li>
      </ul>
      <p>In plain terms: applying before July 31 keeps you in the running, but in NS you may land on a waitlist. Applying <em>now</em> — not in late July — gives you the best chance of an approval before funds are exhausted.</p>
      <h2>Who Qualifies</h2>
      <ul>
        <li>You own and live in the home as your primary residence</li>
        <li>Your home is currently heated primarily by oil (typically 500+ litres/year)</li>
        <li>Your household income falls within the program&apos;s low-to-median threshold</li>
        <li>Approval must be secured <strong>before</strong> installation begins — do not install first and apply later</li>
      </ul>
      <h2>What to Do This Week</h2>
      <ol>
        <li><strong>Confirm eligibility</strong> using our <a href="/tools/rebate-quiz">Rebate Eligibility Quiz</a>.</li>
        <li><strong>Get a quote from a certified installer</strong> — approval requires an eligible cold-climate system. Browse rated <a href="/installers">Nova Scotia installers</a>.</li>
        <li><strong>Apply through Efficiency Nova Scotia</strong> (<a href="https://www.efficiencyns.ca/programs-rebates/oil-to-heat-pump-affordability-program">efficiencyns.ca</a>) before July 31, 2026 — NS delivers OHPA provincially; the federal NRCan portal does not serve Nova Scotia. Do not wait for the last day.</li>
      </ol>
      <h2>If You Miss the Window</h2>
      <p>OHPA is not the only support. Efficiency Nova Scotia rebates and NS Power incentives remain active for cold-climate heat pumps, and income-qualified households may access enhanced provincial support. See our <a href="/rebates">current NS rebates guide</a> for what stacks after OHPA closes.</p>
      <p className="text-sm text-gray-500 mt-6">Program details change frequently. Nova Scotia residents apply and confirm current status through Efficiency Nova Scotia (efficiencyns.ca); the federal deadline is set by Natural Resources Canada. Last verified July 2026.</p>
    </div>
  ),
  "ohpa-program-2026-guide": (
    <div className="prose prose-gray max-w-none">
      <p className="text-lg leading-relaxed text-gray-700 mb-6">
        The Oil to Heat Pump Affordability Program (OHPA) was the most generous heat pump grant in Canadian history — up to $15,000 to switch from oil to an electric cold-climate heat pump. But 2026 brought changes. Here&apos;s the current state.
      </p>
      <h2>What OHPA Offered (at Peak)</h2>
      <p>At its peak, OHPA combined a federal grant of up to $10,000 with a provincial match of up to $5,000, totalling $15,000 for eligible households. It required heating with oil (minimum 500 litres per year) and income verification.</p>
      <h2>2026 Status</h2>
      <p>As of early 2026, OHPA funding in Nova Scotia has been fully allocated and a standby list is in place. New applications are not being processed. NB and PEI have varying availability — check directly with your provincial program administrator.</p>
      <h2>What&apos;s Still Available in NS</h2>
      <ul>
        <li><strong>Home Energy Assessment (HEA) rebate (up to $5,000)</strong> — the standalone Efficiency NS Home Heating System Rebate closed Dec 31 2025; non-oil homes now go through the HEA rebate for ENS-approved installers and cold-climate units, while oil homes use OHPA (up to $15,000)</li>
        <li><strong>Moderate Income Rebate (up to $5,000)</strong> — check eligibility at efficiencyns.ca</li>
        <li><strong>NS Power rebates</strong> — for NS Power account holders, separate program</li>
      </ul>
      <h2>Our Recommendation</h2>
      <p>Use our <a href="/tools/rebate-quiz">Rebate Eligibility Quiz</a> to find what&apos;s currently active for your situation. Program availability changes frequently — never rely on information more than 30 days old.</p>
    </div>
  ),
  "hspf2-rating-explained-ns-rebates": (
    <div className="prose prose-gray max-w-none">
      <p className="text-lg leading-relaxed text-gray-700 mb-6">
        When you start shopping for a heat pump in Nova Scotia, you&apos;ll encounter two terms that look nearly identical: <strong>HSPF</strong> and <strong>HSPF2</strong>. One is the old standard; one is what rebate programs care about now. Here&apos;s what the difference is, why it matters for NS rebates, and how to make sure you&apos;re comparing apples to apples before you sign a quote.
      </p>
      <h2>What HSPF2 Stands For</h2>
      <p>HSPF2 stands for <strong>Heating Seasonal Performance Factor 2</strong> — a measure of how efficiently a heat pump produces heat over an entire heating season. The higher the number, the more heat you get per unit of electricity consumed. A unit rated HSPF2 8.0 delivers roughly 8 units of heat for every 1 unit of electricity it draws, averaged across the season.</p>
      <h2>Why "2"? What Changed from HSPF to HSPF2</h2>
      <p>In 2023, the Air-Conditioning, Heating, and Refrigeration Institute (AHRI) updated its test standard to AHRI 210/240-2023. The new test uses wider temperature ranges and test conditions that better reflect real-world performance in cold climates.</p>
      <p>The practical result: the same heat pump scores roughly <strong>10–15% lower</strong> under HSPF2 than it did under the old HSPF test. A unit once rated HSPF 10.0 may come in at HSPF2 8.2–8.7 — not because it got worse, but because the ruler changed.</p>
      <p>This matters enormously for comparison shopping. Never compare an HSPF number directly to an HSPF2 number — you&apos;ll misread the efficiency gap and potentially pick the wrong unit.</p>
      <h2>What HSPF2 Rating Do NS Rebates Require?</h2>
      <p>Efficiency Nova Scotia cold-climate rebate programs currently require a minimum <strong>HSPF2 of 6.6 in Climate Zone V</strong> — the climate zone that applies to Atlantic Canada. The "Region V" or "Zone V" designation is significant: it is the most demanding zone, calibrated for the coldest climates, and gives you the most realistic picture of how a unit will actually perform in NS winters.</p>
      <ul>
        <li><strong>HSPF2 ≥ 6.6</strong>: Meets current NS rebate minimums</li>
        <li><strong>HSPF2 ≥ 8.0</strong>: Strong efficiency; well above minimums</li>
        <li><strong>HSPF2 ≥ 10.0</strong>: Top-tier performance; lowest operating costs</li>
      </ul>
      <p>Always verify current thresholds with Efficiency Nova Scotia directly before purchase — program specifications can change between rebate cycles.</p>
      <h2>How to Find a Heat Pump&apos;s HSPF2 Rating</h2>
      <p>Three reliable sources, in order of authority:</p>
      <ol>
        <li><strong>The AHRI Directory</strong> (ahridirectory.org) — the definitive database of certified equipment. Search by model number for verified ratings.</li>
        <li><strong>The manufacturer&apos;s spec sheet</strong> — look for "HSPF2" explicitly. If you only see "HSPF," the page may not be updated; cross-check with the AHRI directory.</li>
        <li><strong>Your installer&apos;s proposal</strong> — any installer quoting for an NS rebate program should list the HSPF2 Zone V rating. If the quote only shows HSPF, ask for the HSPF2 figure before signing.</li>
      </ol>
      <h2>Common Cold-Climate Models in Atlantic Canada</h2>
      <p>These models are regularly installed in NS and NB and exceed rebate thresholds. Ratings are approximate — verify via the AHRI directory for the specific model and outdoor unit combination:</p>
      <ul>
        <li><strong>Mitsubishi Hyper-Heat (H2i) series</strong> — HSPF2 typically 8.5–11.0, rated to -30°C</li>
        <li><strong>Fujitsu Halcyon AOU series</strong> — HSPF2 typically 8.0–10.5, rated to -25°C</li>
        <li><strong>Daikin Fit</strong> — HSPF2 typically 8.0–9.5, rated to -25°C</li>
        <li><strong>LG ThermaV / Art Cool</strong> — HSPF2 typically 8.5–10.0, rated to -25°C</li>
      </ul>
      <p>All of these are classified as cold-climate units appropriate for Atlantic Canada winters. See our <a href="/heat-pumps">heat pump comparison guide</a> for side-by-side specs.</p>
      <h2>Why a Higher HSPF2 Saves Real Money</h2>
      <p>The math is direct: a heat pump with HSPF2 10.0 costs about 25% less to operate than one rated HSPF2 8.0, all else equal. On a typical NS home spending $1,400–$1,800/year on electric heat, that&apos;s $350–$450 in annual savings — every year, for the 15–20 year life of the system.</p>
      <p>Higher-HSPF2 units typically cost $500–$1,500 more upfront. Most homeowners recoup that premium within 2–4 years through lower NS Power bills. Over the system&apos;s lifetime, the efficiency gap pays for itself several times over.</p>
      <h2>Check Eligibility Before You Buy</h2>
      <p>Use our <a href="/tools/rebate-quiz">Rebate Eligibility Quiz</a> to confirm which NS, NB, or PEI programs you qualify for. Rated <a href="/installers">installers in our directory</a> are expected to propose cold-climate equipment that meets program specs — if a quote doesn&apos;t list HSPF2, ask before you proceed. For a full breakdown of what rebates stack in your province, see our <a href="/rebates">current rebates guide</a>.</p>
      <p className="text-sm text-gray-500 mt-6">Program specifications change. Always verify HSPF2 minimums directly with Efficiency Nova Scotia (efficiencyns.ca) before purchase. Last verified July 2026.</p>
    </div>
  ),
  "heat-pump-winter-performance-atlantic": (
    <div className="prose prose-gray max-w-none">
      <p className="text-lg leading-relaxed text-gray-700 mb-6">
        &quot;My neighbour&apos;s heat pump stopped working at -15°C and they went back to oil.&quot; We hear this constantly. Here&apos;s what&apos;s actually happening — and why it doesn&apos;t have to be your story.
      </p>
      <h2>The Two Types of Heat Pumps</h2>
      <p>This is the key distinction most contractors don&apos;t explain clearly. There are <strong>standard heat pumps</strong> and <strong>cold-climate heat pumps</strong>. Standard units lose efficiency — and eventually stop working — below -10°C to -15°C. Cold-climate units (Mitsubishi Hyper-Heat, Fujitsu Halcyon, Daikin Fit) are rated to -25°C to -30°C and maintain meaningful output even at those temperatures.</p>
      <h2>Atlantic Canada&apos;s Reality</h2>
      <p>Nova Scotia rarely drops below -20°C. New Brunswick and Newfoundland see -25°C occasionally. The correct cold-climate unit handles this without issue. The problem arises when a contractor installs a standard unit and doesn&apos;t disclose the limitation — or when a homeowner buys on price alone without checking the spec sheet.</p>
      <h2>What to Ask Your Installer</h2>
      <ul>
        <li>What is the rated heating capacity at -15°C? At -25°C?</li>
        <li>Is this unit HSPF2 Region V rated 6.6 or higher (SEER2 ≥ 15.2)? (Required for most rebate programs)</li>
        <li>Do you have a backup heat strip or will we need supplemental heat?</li>
      </ul>
      <p>Every installer in our directory installs cold-climate rated systems. Check our <a href="/tools/heat-pump-sizer">Heat Pump Size Calculator</a> to verify you&apos;re being quoted the right capacity for your home.</p>
    </div>
  ),
};

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const content = articleContent[slug];

  return (
    <main className="max-w-3xl mx-auto px-4 py-12">
      <Link href="/blog" className="inline-flex items-center gap-1.5 text-gray-600 hover:text-gray-900 text-sm mb-8 transition-colors">
        <ArrowLeft className="w-3.5 h-3.5" /> All Articles
      </Link>

      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${post.tagColor}`}>{post.tag}</span>
          <span className="text-xs text-gray-600 flex items-center gap-1">
            <Clock className="w-3 h-3" /> {post.readTime} read
          </span>
          <span className="text-xs text-gray-600">
            {new Date(post.date).toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric" })}
          </span>
        </div>
        <h1 className="text-3xl font-bold leading-tight mb-4">{post.title}</h1>
        <p className="text-lg text-gray-600 leading-relaxed">{post.excerpt}</p>
      </div>

      <hr className="border-gray-200 mb-8" />

      {content ? (
        <div>{content}</div>
      ) : (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 text-center">
          <BookOpen className="w-8 h-8 text-amber-600 mx-auto mb-3" />
          <p className="font-semibold mb-1">Full article coming soon</p>
          <p className="text-sm text-gray-600">This article is being prepared. Check back shortly or use our tools in the meantime.</p>
          <Link href="/tools" className="mt-4 inline-block text-sm font-semibold text-green-700 hover:underline">
            Use Free Tools →
          </Link>
        </div>
      )}

      <hr className="border-gray-200 my-10" />

      <div className="bg-green-50 border border-green-200 rounded-xl p-5">
        <p className="text-sm font-semibold text-gray-700 mb-1">GreenHomeNS Editorial Policy</p>
        <p className="text-xs text-gray-600">All articles are written independently. No installer or manufacturer reviewed or paid for this content. Installer ratings are set before any commercial discussion. <Link href="/about" className="text-green-700 hover:underline">Read our full methodology.</Link></p>
      </div>
    </main>
  );
}
