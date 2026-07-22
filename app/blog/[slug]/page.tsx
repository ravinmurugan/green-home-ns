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
  "hspf2-rating-explained-ns-rebates": (
    <div className="prose prose-gray max-w-none">
      <p className="text-lg leading-relaxed text-gray-700 mb-6">
        When you get a heat pump quote, you&apos;ll see a string of numbers on the spec sheet — BTUs, SEER2, and something called <strong>HSPF2</strong>. That last one matters more than any other for Atlantic Canada homeowners, because it&apos;s the efficiency threshold that determines whether you qualify for provincial rebates. Here&apos;s what the number actually means and what score you need to unlock the programs.
      </p>

      <h2>What HSPF2 Actually Measures</h2>
      <p>HSPF2 stands for <strong>Heating Seasonal Performance Factor 2</strong>. It measures how efficiently a heat pump converts electricity into heat over a full heating season. The formula is simple: total heating output (in BTUs) divided by total electricity consumed (in watt-hours). A higher number means more heat per dollar of electricity.</p>
      <p>Think of it like kilometres per litre for your car, but for heat pumps in winter. An HSPF2 of 9.0 delivers 9,000 BTUs of heat for every 1,000 watt-hours of electricity used. An HSPF2 of 7.0 delivers 7,000 BTUs for the same input. That 22% difference compounds across an entire heating season.</p>

      <h2>HSPF vs. HSPF2 — What Changed and Why It Matters</h2>
      <p>Before 2023, manufacturers rated units under the older HSPF standard. The new HSPF2 standard uses a more realistic test procedure — lower indoor fan speeds and conditions that better reflect actual installed performance. The result: HSPF2 numbers run roughly <strong>10–15% lower</strong> than the old HSPF number for the same unit.</p>
      <p>This creates a common source of confusion. A unit advertised at HSPF 10 under the old standard might come in at HSPF2 8.5 under the new one. Both numbers describe the same physical equipment — the test procedure changed, not the heat pump. When comparing quotes or rebate requirements, always confirm which standard is being cited.</p>
      <ul>
        <li><strong>HSPF</strong> (old): higher-looking numbers, pre-2023 specs, no longer used for rebate eligibility in Atlantic Canada</li>
        <li><strong>HSPF2</strong> (current): lower numbers for the same unit, the standard now used by Efficiency Nova Scotia and most provincial programs</li>
      </ul>

      <h2>What Score Do You Need for NS Rebates?</h2>
      <p>Efficiency Nova Scotia and most Atlantic Canada rebate programs require a minimum <strong>HSPF2 of 6.6 in Region V</strong> (the cold-climate test region that covers Atlantic Canada and similar cold zones). Units must also be <strong>ENERGY STAR® certified</strong> and listed on the eligible products list.</p>
      <p>The Region V designation is key. Heat pumps are tested across multiple climate zones — Region IV is a moderate climate, Region V is colder. A unit rated at HSPF2 6.6 Region V performs that efficiently even in Atlantic Canadian winters. A unit only rated for Region IV may meet the number on paper but underperform when temperatures drop below -10°C.</p>
      <p>For the Oil to Heat Pump Affordability program (OHPA) and Efficiency NS cold-climate rebates, expect to need:</p>
      <ul>
        <li>HSPF2 ≥ 6.6 (Region V) — minimum threshold for most programs</li>
        <li>SEER2 ≥ 15.2 — the paired cooling efficiency requirement</li>
        <li>Cold-climate certification — the unit must maintain rated heating output at -15°C or lower</li>
      </ul>
      <p>Use our <a href="/tools/rebate-quiz">Rebate Eligibility Quiz</a> to check current program requirements, since thresholds can change when programs are renewed.</p>

      <h2>Why Region V Matters for Atlantic Canada Winters</h2>
      <p>Nova Scotia averages January lows around -10°C in Halifax and colder inland. New Brunswick and Newfoundland regularly see -20°C to -25°C. A unit tested only to Region IV standards may be listed as eligible but not specified for the coldest nights you&apos;ll actually face.</p>
      <p>Cold-climate units — models like the Mitsubishi Hyper-Heat, Fujitsu Halcyon, and Daikin Fit — are specifically engineered for Region V and maintain 70–100% of rated capacity at -15°C. Standard units often drop to 50–60% of rated capacity at the same temperature. For Atlantic Canada, <strong>Region V HSPF2 rating isn&apos;t optional — it&apos;s the relevant specification</strong>.</p>

      <h2>How to Verify a Unit&apos;s HSPF2 Rating</h2>
      <p>Don&apos;t rely on what a salesperson tells you verbally. Here&apos;s how to verify:</p>
      <ul>
        <li><strong>AHRI Directory</strong> (ahridirectory.org) — the authoritative database of certified heat pump ratings. Search by manufacturer and model number to get official HSPF2 and SEER2 figures.</li>
        <li><strong>Efficiency NS eligible products list</strong> — maintained at efficiencyns.ca; confirms rebate eligibility directly, so you don&apos;t have to cross-reference specifications yourself.</li>
        <li><strong>The spec sheet</strong> — ask your installer for the manufacturer spec sheet and look for the HSPF2 Region V column specifically (not Region IV, not HSPF).</li>
      </ul>
      <p>Every installer listed in our <a href="/installers">GreenHomeNS directory</a> installs cold-climate certified systems. If you&apos;re comparing quotes from contractors outside our network, use the AHRI directory to verify the equipment before signing.</p>

      <h2>How HSPF2 Affects Your Operating Costs</h2>
      <p>Beyond rebate eligibility, HSPF2 has a direct impact on your heating bill. To illustrate: a 12,000 BTU/hr heat pump running 2,000 hours per heating season would consume roughly <strong>2,350 kWh</strong> at HSPF2 9.0 versus <strong>3,000 kWh</strong> at HSPF2 7.0. At NS Power rates around $0.16–$0.17/kWh, that&apos;s a difference of $105–$115 per year — for a single-zone system. Multi-zone homes see proportionally larger savings.</p>
      <p>A unit that qualifies for a larger rebate because of a higher efficiency score often pays back the premium twice: once at purchase through the rebate, and again over time through lower bills. See our <a href="/heat-pumps">heat pump comparison guide</a> for rated efficiency data on models commonly installed in Atlantic Canada.</p>

      <h2>The Short Version</h2>
      <ul>
        <li>HSPF2 is the current efficiency standard — old HSPF numbers look higher but aren&apos;t comparable</li>
        <li>For Atlantic Canada rebates, you need HSPF2 ≥ 6.6 in <em>Region V</em> specifically</li>
        <li>Higher HSPF2 means lower electricity bills every winter, not just a bigger rebate today</li>
        <li>Verify ratings on the AHRI directory or the Efficiency NS eligible products list, not the sales brochure</li>
      </ul>
      <p>Ready to see which rebates your household qualifies for? Start with our <a href="/tools/rebate-quiz">Rebate Quiz</a>, then browse <a href="/rebates">current Atlantic Canada programs</a> for stacking options.</p>

      <p className="text-sm text-gray-500 mt-6">Efficiency thresholds and eligible product lists change when programs are renewed. Always confirm current requirements at efficiencyns.ca or your provincial program administrator before purchasing equipment. Last verified July 2026.</p>
    </div>
  ),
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
