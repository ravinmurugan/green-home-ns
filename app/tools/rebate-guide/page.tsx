"use client";

import { useState } from "react";
import { CheckCircle2, Circle, AlertTriangle, ChevronRight } from "lucide-react";

type Province = "NS" | "NB" | "PEI" | "NL" | "ON";
type HeatSource = "oil" | "other";
type IncomeLevel = "low" | "moderate" | "market";

interface Step {
  title: string;
  desc: string;
  warning?: string;
  duration?: string;
  critical?: boolean;
}

function getSequence(province: Province, heatSource: HeatSource, income: IncomeLevel): Step[] {
  // NS — OHPA + ENS paths
  if (province === "NS") {
    if (heatSource === "oil" && (income === "low" || income === "moderate")) {
      return [
        {
          title: "Check OHPA eligibility FIRST",
          desc: "NS homeowners apply through Efficiency NS (efficiencyns.ca), not canada.ca. Complete the OHPA eligibility check there. Do NOT skip this step — choosing equipment before program approval is the #1 mistake that costs NS homeowners their rebate.",
          warning: "Do not contact installers or select equipment yet.",
          duration: "15 min online",
          critical: true,
        },
        {
          title: "Apply to OHPA and get pre-approval",
          desc: "Submit your OHPA application with proof of oil heating (delivery receipts showing 500L+) and income documentation. Wait for written pre-approval before proceeding.",
          duration: "2–4 weeks",
          critical: true,
        },
        {
          title: "Book your pre-install EnerGuide assessment",
          desc: "Contact an NRCan-registered energy advisor to assess your home before installation. This pre-install assessment is required for the federal grant and covered up to $600 under OHPA.",
          duration: "1–2 weeks to book",
        },
        {
          title: "Get 3 quotes from ENS-approved installers",
          desc: "Only use installers on the Efficiency Nova Scotia approved list. Request quotes that specify the exact brand and model number — you'll need this for AHRI eligibility verification.",
          duration: "1–2 weeks",
        },
        {
          title: "Verify equipment is on the AHRI list",
          desc: "The heat pump model must appear on the AHRI Certified directory AND meet the minimum HSPF2 rating (Region V ≥ 6.6, SEER2 ≥ 15.2 for cold-climate units). Confirm with your installer before signing.",
          warning: "Wrong equipment = lost rebate. Verify AHRI eligibility before signing any contract.",
          critical: true,
        },
        {
          title: "Sign contract and schedule installation",
          desc: "Installer pulls the required electrical permit. If your panel needs upgrading, OHPA covers this under the program. Confirm what is included in the installation quote.",
          duration: "1–3 days install",
        },
        {
          title: "Post-install EnerGuide assessment",
          desc: "Book your post-installation energy assessment with the same NRCan advisor. This must be completed within the program's window (typically 180 days of pre-assessment).",
          duration: "Within 6 months of pre-assessment",
          critical: true,
        },
        {
          title: "Submit completion documents",
          desc: "Gather: installer invoice, AHRI certificate, pre and post EnerGuide reports, oil receipts, and income documentation. Submit through Efficiency NS. OHPA provides an upfront advance payment of up to $15,000 (up to $10,000 federal + up to $5,000 NS top-up).",
          duration: "Processed by Efficiency NS",
        },
      ];
    }

    if (heatSource === "oil" && income === "market") {
      return [
        {
          title: "Apply to Efficiency NS Home Energy Assessment (HEA) program",
          desc: "Contact Efficiency NS (1-877-999-6035) to apply for the standard HEA rebate pathway. At market income, OHPA may not apply but the Home Energy Assessment (HEA) rebate (up to $5,000) is still available.",
          duration: "15 min",
        },
        {
          title: "Book pre-install EnerGuide home energy assessment",
          desc: "Required for the ENS rebate. Contact an NRCan-registered energy advisor in your area.",
          duration: "1–2 weeks to book",
          critical: true,
        },
        {
          title: "Get 3 quotes from ENS-approved installers",
          desc: "Use the Efficiency NS approved installer list. Request quotes with exact model numbers. Cold-climate units only (HSPF2 Region V ≥ 6.6).",
          duration: "1–2 weeks",
        },
        {
          title: "Verify AHRI eligibility for chosen unit",
          desc: "Confirm model is on the AHRI directory before signing. This step is critical for rebate eligibility.",
          warning: "Non-AHRI listed equipment is not eligible for ENS rebates.",
          critical: true,
        },
        {
          title: "Installation",
          desc: "Installer pulls electrical permit. Typical mini-split installs take 1 day. Central systems take 2–3 days.",
          duration: "1–3 days",
        },
        {
          title: "Post-install EnerGuide assessment",
          desc: "Required to claim the ENS rebate. Book within the program window.",
          duration: "Within 90 days of install",
          critical: true,
        },
        {
          title: "Rebate claim processed",
          desc: "Your ENS-approved installer submits the rebate claim on your behalf. ENS processes within 4–6 weeks.",
          duration: "4–6 weeks",
        },
      ];
    }

    // NS non-oil
    return [
      {
        title: "Apply through Efficiency NS directly",
        desc: "Contact Efficiency NS (1-877-999-6035) or visit efficiencyns.ca to start the HEA rebate application. Non-oil households are not eligible for OHPA but can access the Home Energy Assessment (HEA) rebate (up to $5,000).",
        duration: "15 min",
      },
      {
        title: "Book pre-install EnerGuide home energy assessment",
        desc: "An NRCan-registered energy advisor assesses your home before any work begins. This step is mandatory for the ENS rebate.",
        duration: "1–2 weeks to book",
        critical: true,
      },
      {
        title: "Get 3 quotes from ENS-approved installers",
        desc: "Find installers on the official Efficiency NS approved list. Ask for quotes specifying exact model and brand.",
        duration: "1–2 weeks",
      },
      {
        title: "Confirm AHRI eligibility of chosen equipment",
        desc: "The selected heat pump must be AHRI certified and meet HSPF2 Region V ≥ 6.6. Verify with your installer before signing.",
        warning: "Non-compliant equipment disqualifies your rebate.",
        critical: true,
      },
      {
        title: "Schedule and complete installation",
        desc: "Installer handles permits. Keep all invoices with model numbers and serial numbers — required for rebate submission.",
        duration: "1–3 days",
      },
      {
        title: "Book post-install EnerGuide assessment",
        desc: "Required to finalize your ENS rebate claim. Must be completed within the program window.",
        duration: "Within 90 days",
        critical: true,
      },
      {
        title: "Rebate processed by Efficiency NS",
        desc: "ENS-approved installer submits on your behalf. Rebate credited within 4–6 weeks of approval.",
        duration: "4–6 weeks",
      },
    ];
  }

  // NB — SaveEnergyNB (Total Home Energy Savings)
  if (province === "NB") {
    return [
      {
        title: "Register with SaveEnergyNB BEFORE installation",
        desc: "Visit saveenergynb.ca to register through the Total Home Energy Savings program before any work begins. Installing before registration disqualifies your rebate. Income $70k and under? Ask about free upgrades under Enhanced Energy Savings.",
        warning: "Installation before SaveEnergyNB registration = no rebate. This is the #1 mistake NB homeowners make.",
        duration: "15–30 min online",
        critical: true,
      },
      {
        title: "Book your energy assessment",
        desc: "SaveEnergyNB's Total Home Energy Savings program includes a home energy assessment. Book through saveenergynb.ca before installation.",
        duration: "1–2 weeks to book",
        critical: true,
      },
      {
        title: "Get 3 quotes from SaveEnergyNB registered contractors",
        desc: "Only registered contractors qualify your install for the rebate: up to $1,500 for a ducted air-source heat pump, $400 per ductless mini-split head, or up to $2,000 for geothermal. Confirm contractor status before signing.",
        duration: "1–2 weeks",
      },
      {
        title: "Verify cold-climate equipment eligibility",
        desc: "Unit must meet the program's minimum efficiency requirements. Ask your installer to confirm the specific model qualifies before signing the contract.",
        warning: "Standard heat pumps (not cold-climate rated) may not qualify for the full rebate.",
        critical: true,
      },
      {
        title: "Installation",
        desc: "Installer pulls permits. Mini-split: 1 day. Central ducted: 2–3 days. Confirm your contractor submits the SaveEnergyNB rebate application.",
        duration: "1–3 days",
      },
      {
        title: "Note: the federal OHPA top-up is closed",
        desc: "The federal OHPA oil-conversion top-up (which advanced up to $15,000 for higher-income oil households) closed to new NB registrations on June 30, 2026. Only already-enrolled participants continue. There is no active federal grant to add on top.",
      },
      {
        title: "Receive your rebate",
        desc: "SaveEnergyNB processes the rebate after the work and any required inspection are complete — typically a few weeks.",
        duration: "A few weeks",
      },
    ];
  }

  // PEI — efficiencyPEI (point-of-sale)
  if (province === "PEI") {
    return [
      {
        title: "Confirm the efficiencyPEI point-of-sale rebate",
        desc: "efficiencyPEI's mini-split rebate ($900) is applied instantly at purchase through a participating retailer/installer — no pre-application needed. Central-ducted systems qualify for a higher rebate; confirm the current amount at princeedwardisland.ca.",
        duration: "Instant at purchase",
        critical: true,
      },
      {
        title: "Know the free conversion streams are suspended",
        desc: "The free full-conversion streams (Net Zero Free and the OHPA-linked program) were paused June 2, 2025 and, as of 2026, are still not accepting new applications. Only already-approved households are being completed — do not count on the free stream. Confirm at princeedwardisland.ca.",
        warning: "The free full-conversion program is not accepting new applications.",
        critical: true,
      },
      {
        title: "Get 3 quotes from participating PEI installers",
        desc: "Ask each installer to confirm they apply the efficiencyPEI point-of-sale rebate and that your chosen model is eligible.",
        duration: "1–2 weeks",
      },
      {
        title: "Confirm equipment eligibility",
        desc: "Heat pump must be on the eligible product list for the point-of-sale rebate. Confirm with your installer before purchase.",
        critical: true,
      },
      {
        title: "Installation",
        desc: "Installer handles permits and paperwork. Maritime Electric may require notification for electrical changes. Keep all invoices.",
        duration: "1–3 days",
      },
      {
        title: "Rebate applied at purchase",
        desc: "The point-of-sale rebate is deducted upfront — no waiting for a cheque. Confirm it appears on your invoice.",
      },
    ];
  }

  // NL — takeCHARGE Oil to Electric
  if (province === "NL") {
    return [
      {
        title: "Register for takeCHARGE Oil to Electric BEFORE installation",
        desc: "Register at takechargenl.ca (delivered by Newfoundland Power + NL Hydro) before installation. Qualifies homes replacing a whole-home oil (≥500 L/yr) or propane (≥1,000 L/yr) system. General stream up to $9,000; income-qualified up to $22,000. Installing first forfeits the rebate.",
        warning: "Registration must happen before installation. No exceptions.",
        duration: "15–30 min",
        critical: true,
      },
      {
        title: "Confirm your fuel qualifies",
        desc: "You must be replacing whole-home oil (at least 500 L over 12 months) or propane (at least 1,000 L over 12 months). Have your delivery receipts ready.",
        duration: "10 min",
        critical: true,
      },
      {
        title: "Get 3 quotes from participating NL contractors",
        desc: "Use contractors participating in the takeCHARGE program. Confirm participation before signing — otherwise you don't qualify.",
        duration: "1–2 weeks",
      },
      {
        title: "Confirm cold-climate equipment eligibility",
        desc: "NL winters require cold-climate rated units. Confirm the model meets program minimums before signing.",
        warning: "Non-compliant equipment disqualifies the rebate.",
        critical: true,
      },
      {
        title: "Installation",
        desc: "Installer handles permits. The program can cover equipment, installation, electrical panel upgrades, and oil-tank removal where needed.",
        duration: "1–3 days",
      },
      {
        title: "Note: the federal Greener Homes Grant is closed",
        desc: "The federal Canada Greener Homes Grant closed to new applicants in February 2024. There is no active federal grant to add on top of takeCHARGE.",
      },
      {
        title: "Submit your takeCHARGE claim",
        desc: "Submit through the program portal with proof of install. Applications are typically processed in 6–8 weeks.",
        duration: "6–8 weeks",
      },
    ];
  }

  // ON — Home Renovation Savings (HRS)
  if (province === "ON") {
    return [
      {
        title: "Apply to Home Renovation Savings (HRS) BEFORE installation",
        desc: "Apply at homerenovationsavings.ca before installation starts. HRS pays up to $7,500 for a cold-climate air-source heat pump and up to $12,000 for geothermal (electric/oil/propane/wood homes; gas homes $2,000/$3,000). The earlier Enbridge HER+ closed after Dec 31, 2025.",
        warning: "HRS registration must precede installation. Post-install applications are not accepted.",
        duration: "15–30 min online",
        critical: true,
      },
      {
        title: "Get 3 quotes from participating HRS contractors",
        desc: "HRS requires participating contractors. Confirm status on the program site before signing any quote.",
        duration: "1–2 weeks",
      },
      {
        title: "Confirm equipment AHRI eligibility",
        desc: "Heat pump must be AHRI certified and meet the program's minimum efficiency requirements. Confirm with your installer before signing.",
        warning: "Non-eligible equipment = denied rebate.",
        critical: true,
      },
      {
        title: "Installation",
        desc: "Installer handles the electrical permit. Mini-split: 1 day. Central: 2–3 days. ESA electrical inspection required post-install in Ontario. Keep all invoices and serial numbers.",
        duration: "1–3 days",
      },
      {
        title: "Note: the federal Greener Homes Grant is closed",
        desc: "The federal Canada Greener Homes Grant closed to new applicants in February 2024. There is no active federal grant to stack on top of HRS.",
      },
      {
        title: "Submit your HRS claim",
        desc: "Submit through the HRS portal with proof of installation. Program funding is committed through Nov 30, 2026 — confirm at homerenovationsavings.ca.",
        duration: "A few weeks",
      },
    ];
  }

  return [];
}

const provinceLabels: Record<Province, string> = {
  NS: "Nova Scotia",
  NB: "New Brunswick",
  PEI: "Prince Edward Is.",
  NL: "Newfoundland",
  ON: "Ontario",
};

const installerLinks: Record<Province, string> = {
  NS: "/installers?province=NS&service=heat-pump",
  NB: "/installers?province=NB&service=heat-pump",
  PEI: "/installers?province=PEI&service=heat-pump",
  NL: "/installers?province=NL&service=heat-pump",
  ON: "/installers?province=ON&service=heat-pump",
};

export default function RebateGuidePage() {
  const [province, setProvince] = useState<Province | null>(null);
  const [heatSource, setHeatSource] = useState<HeatSource | null>(null);
  const [income, setIncome] = useState<IncomeLevel | null>(null);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());

  const steps = province && heatSource && income ? getSequence(province, heatSource, income) : [];
  const completedCount = completedSteps.size;
  const totalSteps = steps.length;
  const progressPct = totalSteps > 0 ? Math.round((completedCount / totalSteps) * 100) : 0;

  function toggleStep(i: number) {
    setCompletedSteps((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  }

  function reset() {
    setCompletedSteps(new Set());
  }

  return (
    <main className="max-w-2xl mx-auto px-4 py-12">
      <div className="mb-8">
        <div className="flex items-center gap-2 text-green-600 text-sm font-medium mb-3">
          <CheckCircle2 className="w-4 h-4" />
          Step-by-Step Rebate Guide
        </div>
        <h1 className="text-3xl font-bold mb-2">Rebate Sequencing Wizard</h1>
        <p className="text-gray-600">The #1 mistake is doing steps out of order. Select your province to get the exact sequence — wrong order = lost rebate.</p>
      </div>

      {/* Config */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-6">
        <h2 className="font-bold mb-4">Tell us about your situation</h2>
        <div className="space-y-4">

          {/* Province */}
          <div>
            <label className="text-sm font-semibold text-gray-700 mb-2 block">Province</label>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(provinceLabels) as Province[]).map((p) => (
                <button
                  key={p}
                  onClick={() => { setProvince(p); reset(); }}
                  className={`px-4 py-2 border-2 rounded-full text-sm font-semibold transition-all ${
                    province === p
                      ? "border-green-500 bg-green-50 text-green-700"
                      : "border-gray-200 hover:border-green-300 text-gray-600"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Heat source */}
          <div>
            <label className="text-sm font-semibold text-gray-700 mb-2 block">Current heating source</label>
            <div className="grid grid-cols-2 gap-2">
              {([
                { value: "oil", label: "🛢️ Heating Oil" },
                { value: "other", label: "⚡ Electric / Propane / Other" },
              ] as const).map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => { setHeatSource(opt.value); reset(); }}
                  className={`p-3 border-2 rounded-xl text-sm font-semibold transition-all ${
                    heatSource === opt.value
                      ? "border-green-500 bg-green-50 text-green-700"
                      : "border-gray-200 hover:border-green-300"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Income — only relevant for NS */}
          <div>
            <label className="text-sm font-semibold text-gray-700 mb-2 block">
              Household income
              {province !== "NS" && <span className="text-gray-400 font-normal ml-1">(NS OHPA eligibility only)</span>}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {([
                { value: "low", label: "Under $40K" },
                { value: "moderate", label: "$40K–$100K" },
                { value: "market", label: "Over $100K" },
              ] as const).map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => { setIncome(opt.value); reset(); }}
                  className={`p-3 border-2 rounded-xl text-sm font-semibold transition-all ${
                    income === opt.value
                      ? "border-green-500 bg-green-50 text-green-700"
                      : "border-gray-200 hover:border-green-300"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Steps */}
      {steps.length > 0 && (
        <>
          {/* Progress */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5 mb-6">
            <div className="flex justify-between text-sm mb-2">
              <span className="font-semibold">Your progress — {province && provinceLabels[province]}</span>
              <span className="text-green-600 font-bold">{completedCount} of {totalSteps} steps done</span>
            </div>
            <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-green-500 rounded-full transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            {completedCount === totalSteps && (
              <div className="mt-3 text-center text-green-700 font-bold text-sm">
                ✓ All steps complete — your rebate should be on its way!
              </div>
            )}
          </div>

          <div className="space-y-3">
            {steps.map((step, i) => {
              const done = completedSteps.has(i);
              return (
                <div
                  key={i}
                  className={`border-2 rounded-xl p-4 transition-all ${
                    done
                      ? "border-green-400 bg-green-50"
                      : step.critical
                      ? "border-red-200 bg-red-50"
                      : "border-gray-200 bg-white"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <button onClick={() => toggleStep(i)} className="shrink-0 mt-0.5">
                      {done ? (
                        <CheckCircle2 className="w-6 h-6 text-green-600" />
                      ) : (
                        <Circle className="w-6 h-6 text-gray-400" />
                      )}
                    </button>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <div className={`font-bold text-sm ${done ? "line-through text-gray-400" : ""}`}>
                          Step {i + 1}: {step.title}
                        </div>
                        <div className="flex gap-1.5 shrink-0">
                          {step.critical && !done && (
                            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-red-100 text-red-700">Critical</span>
                          )}
                          {step.duration && (
                            <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">{step.duration}</span>
                          )}
                        </div>
                      </div>
                      {!done && (
                        <>
                          <p className="text-sm text-gray-700 leading-relaxed mb-2">{step.desc}</p>
                          {step.warning && (
                            <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-lg p-2">
                              <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                              <p className="text-xs text-amber-800 font-medium">{step.warning}</p>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a
              href="/tools/rebate-quiz"
              className="flex-1 bg-green-600 text-white font-semibold py-3 px-4 rounded-xl text-center text-sm hover:bg-green-700 transition-colors"
            >
              Check Rebate Amounts →
            </a>
            <a
              href={province ? installerLinks[province] : "/installers?service=heat-pump"}
              className="flex-1 border border-gray-300 text-gray-700 font-semibold py-3 px-4 rounded-xl text-sm text-center hover:bg-gray-50 transition-colors"
            >
              Find Approved Installers{province ? ` in ${province}` : ""}
            </a>
          </div>
        </>
      )}

      {(!province || !heatSource || !income) && (
        <div className="text-center py-8 text-gray-600">
          <ChevronRight className="w-8 h-8 mx-auto mb-2 text-gray-400" />
          <p className="text-sm">Select your province, heat source, and income above to see your personalized rebate sequence.</p>
        </div>
      )}
    </main>
  );
}
