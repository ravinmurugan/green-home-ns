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
  "heat-pump-vs-electric-baseboard-cost": (
    <div className="prose prose-gray max-w-none">
      <p className="text-lg leading-relaxed text-gray-700 mb-6">
        If you heat your home with electric baseboards, you are paying the highest per-BTU electricity rate possible — a 1:1 conversion of electricity to heat. A modern cold-climate heat pump delivers 2 to 3 units of heat for every unit of electricity it consumes. That gap translates directly into hundreds or thousands of dollars saved every heating season. Here is how the math actually works for Atlantic Canada homeowners.
      </p>

      <h2>Why Electric Baseboard Is So Expensive</h2>
      <p>Electric baseboard heaters are 100% efficient — every watt of electricity becomes a watt of heat, with no combustion losses. That sounds good until you realize a heat pump operates at 190–280% efficiency (a coefficient of performance, or COP, of 1.9–2.8 in real Atlantic Canada winter conditions). Baseboard&apos;s ceiling is the heat pump&apos;s floor.</p>
      <p>In practical terms:</p>
      <ul>
        <li>NS Power residential rate: approximately <strong>$0.168/kWh</strong> (2025–26 rate)</li>
        <li>NB Power residential rate: approximately <strong>$0.12/kWh</strong></li>
        <li>Maritime Electric (PEI): approximately <strong>$0.165/kWh</strong></li>
      </ul>
      <p>Every 1,000 kWh of heat you need, a baseboard draws 1,000 kWh from the grid. A heat pump (COP 2.0) draws only 500 kWh to deliver the same heat. That 500 kWh difference costs $84 in NS, $60 in NB, or $82.50 in PEI — per 1,000 kWh of heating output. Multiply by your annual heating load and the savings get large quickly.</p>

      <h2>Real Annual Numbers for a Typical Atlantic Home</h2>
      <p>A medium-sized home in Atlantic Canada requires roughly 20,000–30,000 kWh equivalent of heat per year, depending on insulation, size, and location. Using 25,000 kWh as a representative middle value:</p>
      <ul>
        <li><strong>Nova Scotia — baseboard:</strong> 25,000 kWh × $0.168 = <strong>~$4,200/year</strong></li>
        <li><strong>Nova Scotia — heat pump (COP 2.0):</strong> 12,500 kWh × $0.168 = <strong>~$2,100/year</strong></li>
        <li><strong>NS annual savings: ~$2,100</strong></li>
      </ul>
      <ul>
        <li><strong>New Brunswick — baseboard:</strong> 25,000 kWh × $0.12 = <strong>~$3,000/year</strong></li>
        <li><strong>New Brunswick — heat pump (COP 2.0):</strong> 12,500 kWh × $0.12 = <strong>~$1,500/year</strong></li>
        <li><strong>NB annual savings: ~$1,500</strong></li>
      </ul>
      <p>These are conservative estimates using COP 2.0. A high-efficiency cold-climate unit (HSPF2 ≥ 8.2) in mild weather can reach COP 3.0 or higher, widening the gap further. See our <a href="/heat-pumps">heat pump ratings guide</a> for efficiency specs by model.</p>

      <h2>The Upfront Investment</h2>
      <p>Heat pumps cost more upfront than baseboard heaters. What a whole-home conversion realistically costs in Atlantic Canada:</p>
      <ul>
        <li><strong>Single-zone mini-split (one main living area):</strong> $3,000–$6,000 installed</li>
        <li><strong>Multi-zone system (3–4 heads, whole-home):</strong> $10,000–$20,000 installed</li>
        <li><strong>Ducted cold-climate system (replaces central air handler):</strong> $12,000–$22,000 installed</li>
      </ul>
      <p>Costs vary by installer, home layout, panel capacity, and whether a backup heat source is retained. Get at least three quotes — our <a href="/installers">rated installer directory</a> lists certified contractors with verified pricing transparency scores.</p>

      <h2>How Rebates Change the Payback</h2>
      <p>Provincial and federal programs significantly cut the net cost. Current programs for baseboard-to-heat-pump conversions:</p>
      <ul>
        <li><strong>Nova Scotia:</strong> Efficiency NS rebates up to $3,000; income-qualified households may access CleanHeat support up to $10,000; total provincial support up to $13,000 for eligible homes. Use our <a href="/tools/rebate-quiz">Rebate Eligibility Quiz</a> to see your stack.</li>
        <li><strong>New Brunswick:</strong> NB Power Smart Saver program offers approximately $2,000 for qualifying cold-climate heat pumps</li>
        <li><strong>PEI:</strong> Approximately $2,000 via provincial programs; check efficiencyPEI.ca for current status</li>
        <li><strong>Ontario:</strong> Enbridge Home Efficiency Rebate Plus (HER+) offers up to $5,000 for electric-to-heat-pump conversions</li>
      </ul>
      <p>A NS homeowner converting a single-zone baseboard zone with a $5,000 installed mini-split, after a $3,000 rebate, nets a $2,000 upfront cost. At $2,100/year in savings, the payback is under 12 months. Multi-zone conversions with higher installed costs have longer paybacks — typically 3–8 years depending on rebate eligibility and home size. See the full <a href="/rebates">rebates breakdown by province</a>.</p>

      <h2>When Baseboard Still Makes Sense</h2>
      <p>Heat pumps are not the right answer in every situation. Electric baseboard remains practical when:</p>
      <ul>
        <li>The space is rarely used (a workshop, storage area, or seasonal cottage) where a heat pump&apos;s capital cost can&apos;t be recouped</li>
        <li>The heating load is tiny — a small bathroom or single room — and zoning a heat pump head there isn&apos;t economical</li>
        <li>The home already has a well-functioning ducted system and a heat pump upgrade isn&apos;t cost-effective given the ductwork layout</li>
      </ul>
      <p>Baseboard is also often retained as a backup in cold climates, used only during extreme cold snaps when it might run for a few dozen hours a year. That&apos;s a reasonable strategy — the heat pump carries 95%+ of the load while baseboard provides insurance.</p>

      <h2>Bottom Line</h2>
      <p>For most Atlantic Canada homes heated primarily by electric baseboard, a cold-climate heat pump offers the best combination of energy savings, comfort, and rebate support available in 2026. The math favours acting sooner rather than later as electricity rates trend upward and rebate programs cycle through funding limits.</p>
      <p>Start with our <a href="/tools/rebate-quiz">Rebate Eligibility Quiz</a> to see your exact rebate potential, then browse <a href="/installers">rated installers</a> in your area for quotes. If you want a broader look at heat pump models before committing, our <a href="/heat-pumps">heat pump comparison tool</a> filters by HSPF2 rating, capacity, and province.</p>
      <p className="text-sm text-gray-500 mt-6">Electricity rates and rebate amounts are approximate and change seasonally. Confirm current rates with your utility and rebate availability with your provincial program administrator before making a purchase decision. Last verified August 2026.</p>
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
