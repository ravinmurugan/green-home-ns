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
  "hspf2-rating-guide-atlantic-canada": (
    <div className="prose prose-gray max-w-none">
      <p className="text-lg leading-relaxed text-gray-700 mb-6">
        When you get a heat pump quote in Nova Scotia, New Brunswick, or PEI, the spec sheet includes a number called HSPF2. Most homeowners ignore it. That&apos;s a mistake — because getting this number wrong could disqualify your installation from thousands of dollars in rebates, even if the unit itself is excellent.
      </p>
      <h2>What HSPF2 Actually Measures</h2>
      <p>HSPF stands for <strong>Heating Seasonal Performance Factor</strong>. The &quot;2&quot; suffix indicates the updated 2023 test standard, which uses a more realistic testing protocol than the original HSPF. HSPF2 measures how efficiently a heat pump converts electricity into heat over an entire heating season — higher is better.</p>
      <p>Think of it like kilometres-per-litre for your car, but for heat. An HSPF2 rating of 9.5 means the unit delivers 9.5 units of heat energy for every 1 unit of electrical energy consumed. A baseboard heater delivers exactly 1 unit per 1 unit of electricity — so a heat pump at HSPF2 9.5 is roughly 9.5× more efficient than your baseboards.</p>
      <h2>The Climate Region Trap</h2>
      <p>Here&apos;s where it gets technical: HSPF2 ratings are published for multiple climate <strong>Regions</strong> (I through V). Region IV reflects warmer climates like southern Ontario. <strong>Region V is the standard that applies to Atlantic Canada</strong> — it accounts for colder winters.</p>
      <ul>
        <li>A unit rated <strong>HSPF2 Region IV: 12.0</strong> might only achieve <strong>HSPF2 Region V: 6.8</strong> in NS weather</li>
        <li>Region V ratings are lower numerically but far more representative of real Atlantic performance</li>
        <li>Always ask for the <strong>Region V</strong> figure when comparing quotes</li>
      </ul>
      <p>This is the most common spec-sheet mistake. A contractor may quote you HSPF2 of 12 — and that&apos;s accurate for Region IV — but your rebate program checks the Region V value.</p>
      <h2>What NS and Atlantic Rebate Programs Require</h2>
      <p>Most active rebate programs in Atlantic Canada set a minimum efficiency floor. Typical thresholds:</p>
      <ul>
        <li><strong>Efficiency Nova Scotia (ENS) rebates:</strong> Generally require <strong>HSPF2 Region V ≥ 7.5</strong> for ductless mini-splits (verify current specs on our <a href="/rebates">rebates page</a>)</li>
        <li><strong>OHPA (Oil to Heat Pump Affordability):</strong> Requires a cold-climate unit with documented heating capacity at -15°C and typically HSPF2 Region V ≥ 8.2</li>
        <li><strong>NB Power Smart Saver:</strong> Units must appear on NRCan&apos;s approved product list, which cross-references efficiency ratings</li>
        <li><strong>CleanHeat NS (income-qualified, up to $10,000):</strong> Units must appear on the Efficiency Nova Scotia qualified product list</li>
      </ul>
      <p>Use our <a href="/tools/rebate-quiz">Rebate Eligibility Quiz</a> to confirm the current threshold for your specific program and province — these numbers shift as programs update their product lists.</p>
      <h2>How to Verify Your Quote</h2>
      <p>Ask your installer for these three pieces of documentation before signing anything:</p>
      <ol>
        <li><strong>The NRCan Product Listing:</strong> Natural Resources Canada maintains a searchable database. Look up the model number to find the official Region V HSPF2 rating.</li>
        <li><strong>The Efficiency NS Qualified Product List:</strong> If you&apos;re applying for NS provincial rebates, your unit must appear here. A rated installer should confirm this immediately — hesitation is a red flag.</li>
        <li><strong>Heating Capacity at -15°C:</strong> Cold-climate programs also require minimum output at low temperatures. This figure comes from the manufacturer&apos;s extended performance data, not the standard rated capacity at 8.3°C.</li>
      </ol>
      <h2>HSPF2 and Your Winter Bills</h2>
      <p>Beyond rebate eligibility, HSPF2 directly predicts your heating costs. The difference between Region V ratings of 7.0 and 9.5 is roughly a 26% reduction in electricity consumption for heating — meaningful over a Nova Scotia winter.</p>
      <p>For a 2,000 sq ft home replacing oil heat, that efficiency gap can translate to $200–$400 per year in electricity savings compared to a lower-rated unit. Over a 15-year lifespan, that&apos;s $3,000–$6,000 — often more than the price difference between mid-range and premium cold-climate models.</p>
      <h2>Top Cold-Climate Models Commonly Installed in Atlantic Canada</h2>
      <p>These models consistently appear on ENS and NRCan qualified lists and are carried by rated contractors in our <a href="/installers">installer directory</a>:</p>
      <ul>
        <li><strong>Mitsubishi Hyper-Heat (H2i series):</strong> HSPF2 Region V typically 9.0–10.5 depending on model. Rated to -30°C heating capacity.</li>
        <li><strong>Fujitsu Halcyon XLTH series:</strong> Region V ratings in the 8.5–9.5 range. Strong track record across NS and NB.</li>
        <li><strong>Daikin Fit / Aurora:</strong> Competitive Region V numbers with ducted options for whole-home conversions.</li>
        <li><strong>Bosch IDS 2.0:</strong> Increasingly popular with NS installers; strong efficiency numbers at cold temperatures.</li>
      </ul>
      <p>Use our <a href="/heat-pumps">heat pump comparison tool</a> to filter by HSPF2 Region V rating, or take the <a href="/tools/rebate-quiz">Rebate Quiz</a> to see which rebate programs your shortlisted models qualify for.</p>
      <h2>Quick Checklist Before You Sign</h2>
      <ul>
        <li>Ask for HSPF2 <strong>Region V</strong> — not Region IV</li>
        <li>Confirm the model is on the <strong>Efficiency NS Qualified Product List</strong> (for NS rebates)</li>
        <li>Get the <strong>heating capacity at -15°C</strong> from extended performance data</li>
        <li>Run the <a href="/tools/rebate-quiz">Rebate Eligibility Quiz</a> to verify the current minimum rating for your program</li>
        <li>Compare quotes through our <a href="/installers">rated installer directory</a> — good contractors flag spec issues before installation day</li>
      </ul>
      <p className="text-sm text-gray-500 mt-6">Rebate program efficiency thresholds are updated periodically by Efficiency Nova Scotia, NRCan, and NB Power. Always verify current requirements before purchase. Last reviewed July 2026.</p>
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
