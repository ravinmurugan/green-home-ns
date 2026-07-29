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
        If you&apos;ve been shopping for a heat pump in Nova Scotia, you&apos;ve seen &ldquo;HSPF2&rdquo; on spec sheets and in rebate program requirements — and probably skimmed past it. That&apos;s a mistake. Your heat pump&apos;s HSPF2 rating is the single most important number for determining whether you qualify for provincial and federal rebates, and it directly predicts your annual heating bill. Here&apos;s everything a Nova Scotia homeowner needs to know.
      </p>
      <h2>What Is HSPF2?</h2>
      <p>HSPF2 stands for <em>Heating Seasonal Performance Factor 2</em>. It measures how efficiently a heat pump delivers heat over an entire heating season — specifically, how many BTUs of heat you get per watt-hour of electricity consumed.</p>
      <p>Higher is always better. A unit with an HSPF2 of 9.0 produces 9 BTUs of heat for every watt-hour of electricity — roughly three times more efficient than a standard electric baseboard heater, which operates at the equivalent of HSPF2 3.4. That gap translates directly to your monthly NS Power bill.</p>
      <h2>HSPF2 vs. the Old HSPF Rating</h2>
      <p>Until 2023, manufacturers rated heat pumps using HSPF (without the &ldquo;2&rdquo;). The updated standard changed the test conditions to better reflect real-world usage — notably cooler indoor air temperatures and higher fan speeds. As a result, HSPF2 numbers run roughly 15% lower than the old HSPF for the same physical unit.</p>
      <p>This matters because older marketing materials, comparison websites, and even some installer quotes still use the old HSPF rating. A unit advertised as &ldquo;HSPF 10&rdquo; should score approximately HSPF2 8.5 on the new scale. When comparing units or checking <a href="/rebates">rebate eligibility</a>, always confirm which standard is being quoted.</p>
      <h2>The NS Rebate Threshold: What Score Do You Need?</h2>
      <p>Efficiency Nova Scotia (ENS) requires a minimum <strong>HSPF2 of 6.1</strong> for cold-climate split-system heat pumps to qualify for rebates. The federal OHPA program used the same baseline before its July 2026 close. Some enhanced rebate tiers require higher ratings — up to HSPF2 9.0 or above for the highest-tier CleanHeat incentives available to income-qualified households.</p>
      <ul>
        <li><strong>HSPF2 ≥ 6.1</strong> — Minimum for ENS and most provincial rebate programs</li>
        <li><strong>HSPF2 ≥ 8.5</strong> — Qualifies for enhanced rebate tiers in most current programs</li>
        <li><strong>HSPF2 &lt; 6.1</strong> — No provincial rebate eligibility, regardless of brand or installer</li>
      </ul>
      <p>This means the <strong>$3,000 ENS base rebate</strong> and the <strong>up to $10,000 CleanHeat income-qualified rebate</strong> are both off the table if your installer quotes you a unit below that minimum threshold. Use our <a href="/tools/rebate-quiz">Rebate Eligibility Quiz</a> to see which tiers apply to your household.</p>
      <h2>Why Cold-Climate Heat Pumps Score Higher</h2>
      <p>Standard heat pumps lose efficiency dramatically below 0°C — and their HSPF2 rating reflects that drop. Cold-climate models (Mitsubishi Hyper-Heat, Fujitsu Halcyon, Daikin Fit, Bosch Compress 3000) maintain high efficiency at low temperatures through enhanced inverter compressor technology. Because they keep working well at -15°C and below, their seasonal efficiency scores are meaningfully higher.</p>
      <p>For Atlantic Canada, a cold-climate unit isn&apos;t just a nice upgrade — it&apos;s the correct choice for both performance and rebate eligibility. Nova Scotia winters regularly hit -10°C to -15°C, and the efficiency gap between standard and cold-climate models shows up on your heating bill every January. Browse <a href="/heat-pumps">cold-climate models</a> approved for NS rebates on our site.</p>
      <h2>How to Find the HSPF2 Rating Before You Buy</h2>
      <p>Three reliable sources, in order of authority:</p>
      <ol>
        <li><strong>The AHRI Directory</strong> (ahridirectory.org) — the authoritative database of certified ratings for every heat pump model on the market</li>
        <li><strong>The manufacturer&apos;s spec sheet</strong> — look specifically for the &ldquo;HSPF2&rdquo; line, not HSPF</li>
        <li><strong>Efficiency Nova Scotia&apos;s approved product list</strong> — models listed here have already cleared the minimum threshold</li>
      </ol>
      <p>Ask any installer for the AHRI certificate number for the specific model they&apos;re quoting. If they can&apos;t provide it, that&apos;s a red flag. Every <a href="/installers">installer in our rated NS directory</a> quotes AHRI-certified systems.</p>
      <h2>HSPF2 Quick Reference</h2>
      <table>
        <thead>
          <tr><th>HSPF2 Score</th><th>What It Means for NS Homeowners</th></tr>
        </thead>
        <tbody>
          <tr><td>Below 6.1</td><td>No rebate eligibility in NS; avoid for new installs</td></tr>
          <tr><td>6.1 – 7.5</td><td>Base ENS rebate eligible; entry-level cold-climate units</td></tr>
          <tr><td>7.6 – 8.9</td><td>Mid-tier efficiency; most current cold-climate models</td></tr>
          <tr><td>9.0 and above</td><td>Top-tier; qualifies for all ENS/CleanHeat rebate levels</td></tr>
        </tbody>
      </table>
      <p>Not sure where your quoted unit falls? Our <a href="/tools/rebate-quiz">Rebate Quiz</a> walks through eligibility step by step, and our <a href="/solar">solar and efficiency tools</a> can help you model the full savings picture.</p>
      <p className="text-sm text-gray-500 mt-6">Program thresholds are confirmed against the ENS approved product list and AHRI directory as of July 2026. Always verify current requirements with Efficiency Nova Scotia before purchase — thresholds can change when new program rounds open.</p>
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
