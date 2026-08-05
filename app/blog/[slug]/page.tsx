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
        If you&apos;re shopping for a heat pump in Nova Scotia, you&apos;ll eventually hit a form field asking for the unit&apos;s <strong>HSPF2 rating</strong>. Type in the wrong number — or confuse it with the older HSPF — and your rebate application can be delayed or rejected. Here&apos;s what the rating means, where to find it, and why the minimum threshold matters.
      </p>

      <h2>What HSPF2 Actually Measures</h2>
      <p>HSPF stands for <strong>Heating Seasonal Performance Factor</strong>. The &quot;2&quot; refers to a revised testing standard introduced by the US Department of Energy in 2023 and adopted by Canadian rebate programs shortly after. It measures how efficiently a heat pump converts electricity into heat across an entire heating season.</p>
      <p>Think of it as fuel economy for your heating system: a higher HSPF2 means more heat delivered per kilowatt-hour consumed. An HSPF2 of 8.0 means the unit delivers roughly 8 units of heat energy for every 1 unit of electrical energy it draws — compared to electric baseboard, which is exactly 1:1. That ratio is why heat pumps can dramatically lower heating bills even in Atlantic Canada winters.</p>

      <h2>HSPF vs HSPF2 — Why the Numbers Changed</h2>
      <p>This is where homeowners and even some contractors get confused. The original HSPF was calculated under a lenient test protocol. In 2023, the DOE tightened the testing conditions to better reflect real-world cold-climate performance.</p>
      <p>The result: the same heat pump that scored <strong>10 HSPF</strong> under the old test typically scores around <strong>8.5–8.8 HSPF2</strong> under the new one — roughly 13–15% lower for identical performance.</p>
      <ul>
        <li>If a contractor hands you a spec sheet showing &quot;HSPF 10,&quot; that is the <em>old</em> standard. Do not enter it on a rebate form asking for HSPF2.</li>
        <li>Look for a row explicitly labelled <strong>HSPF2</strong> — or the Region V column — on the technical spec sheet.</li>
        <li>If you&apos;re not sure, search the model number on the manufacturer&apos;s website and download the current data sheet.</li>
      </ul>

      <h2>The NS Rebate Minimum: HSPF2 ≥ 6.6 (Region V)</h2>
      <p>Efficiency Nova Scotia and federal programs require a minimum <strong>HSPF2 of 6.6</strong>, rated under <strong>Region V</strong> conditions. Region V covers cold climates — Atlantic Canada, New England — where winter design temperatures are substantially lower than the milder Region IV used in more southerly markets.</p>
      <p>Why does Region V matter? A heat pump that performs well at 8°C (Region IV conditions) can lose significant capacity at -15°C. The Region V rating forces manufacturers to publish performance data that actually reflects a Halifax or Moncton winter.</p>
      <p>Current NS rebate eligibility criteria (always verify at <strong>efficiencyns.ca</strong> before applying — requirements change):</p>
      <ul>
        <li>HSPF2 ≥ 6.6 rated under Region V</li>
        <li>SEER2 ≥ 15.2 (cooling efficiency under the new standard)</li>
        <li>Cold-climate rated model from an Efficiency NS approved list</li>
        <li>Installed by an ENS-approved contractor</li>
      </ul>
      <p>Check the <a href="/tools/rebate-quiz">Rebate Eligibility Quiz</a> to confirm your quoted unit and installer both meet current criteria before you sign anything.</p>

      <h2>How to Find the Correct Number on a Spec Sheet</h2>
      <ol>
        <li>Get the exact model number from your installer&apos;s written quote.</li>
        <li>Download the engineering spec sheet (not the marketing brochure) from the manufacturer&apos;s website.</li>
        <li>Find the HSPF2 row in the performance data table.</li>
        <li>Confirm it is the <strong>Region V</strong> figure, not Region IV — Region V will be a lower number.</li>
      </ol>
      <p>Common spec-sheet labels to know:</p>
      <ul>
        <li><strong>&quot;HSPF2 (Region V)&quot;</strong> — this is the number NS rebate forms expect</li>
        <li><strong>&quot;HSPF2 (Region IV)&quot;</strong> — warmer-climate rating; higher number, but do not use it for NS applications</li>
        <li><strong>&quot;HSPF&quot; without &quot;2&quot;</strong> — old standard, not accepted by current programs</li>
      </ul>

      <h2>Which Units Clear the Bar?</h2>
      <p>Most major cold-climate lines score well above the 6.6 minimum. Typical HSPF2 (Region V) ranges:</p>
      <ul>
        <li><strong>Mitsubishi Hyper-Heat (MSZ-FS / MXZ series):</strong> 10–12 HSPF2</li>
        <li><strong>Fujitsu Halcyon (AOU/AOUG series):</strong> 10–12 HSPF2</li>
        <li><strong>Daikin Fit:</strong> 9–10 HSPF2</li>
        <li><strong>Bosch IDS Ultra:</strong> 10–11 HSPF2</li>
      </ul>
      <p>Budget-tier units may barely clear 6.6 — they meet the rebate minimum, but over a decade of heating bills the efficiency gap adds up. Browse <a href="/heat-pumps">rated heat pump models</a> to compare verified specs side by side.</p>

      <h2>Beyond the Rebate: What HSPF2 Means for Your Bills</h2>
      <p>The rebate minimum is a floor, not a target. A unit with HSPF2 8.0 vs 10.0 might save an additional $150–$350 per year in a typical NS home (depending on electricity rate and heating load). Over a 15-year equipment life, that gap is $2,000–$5,000 — often more than the price difference between mid-range and premium models.</p>
      <p>The right question to ask any installer: <em>&quot;What is this unit&apos;s HSPF2 Region V rating, and can you show me on the spec sheet?&quot;</em> A good contractor answers without hesitation. Browse <a href="/installers">rated NS installers</a> who consistently quote cold-climate certified systems with documented HSPF2 figures, and see the full picture of available support on our <a href="/rebates">NS rebates guide</a>.</p>

      <p className="text-sm text-gray-500 mt-6">Efficiency Nova Scotia requirements are subject to change. Always confirm current eligibility criteria at efficiencyns.ca before purchasing equipment. Last verified August 2026.</p>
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
