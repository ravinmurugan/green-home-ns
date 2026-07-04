"use client";

import { useState } from "react";
import {
  CheckCircle2, ChevronRight, DollarSign, AlertCircle, ArrowLeft,
  Flame, Zap, Droplets, Thermometer, Home, Key, Gauge, MapPin, ExternalLink, RotateCcw,
} from "lucide-react";
import EmailCapture from "@/components/EmailCapture";

type Province = "NS" | "NB" | "PEI" | "NL" | "ON";
type Step = "province" | "heat-source" | "ownership" | "income" | "oil-usage" | "result";

interface Answers {
  province: Province | null;
  heatSource: "oil" | "baseboard" | "propane" | "other" | null;
  ownership: "own" | "rent" | null;
  income: "under40" | "40to75" | "75to100" | "over100" | null;
  oilLitres: "under500" | "500to1000" | "over1000" | null;
}

interface Program {
  name: string;
  provider: string;
  amount: number;
  color: string;
  badge: string;
  note: string;
  applyUrl: string;
  applyLabel: string;
}

interface RoadmapStep {
  label: string;
  detail: string;
  critical?: boolean;
}

const provinceNames: Record<Province, string> = {
  NS: "Nova Scotia", NB: "New Brunswick", PEI: "Prince Edward Island",
  NL: "Newfoundland", ON: "Ontario",
};

// ─── Province-specific program logic ─────────────────────────────────────────

// Verified against data/rebates/VERIFIED.md (2026-07-04 primary-source pass).
// Do NOT introduce a figure or program name that contradicts that file.
function calcPrograms(answers: Answers): Program[] {
  if (!answers.province) return [];
  const { province, heatSource, ownership, income, oilLitres } = answers;
  const programs: Program[] = [];
  const oilQualified = heatSource === "oil" && oilLitres !== "under500";

  // ── Nova Scotia ────────────────────────────────────────────────────────────
  if (province === "NS") {
    if (oilQualified && ownership === "own") {
      programs.push({ name: "Oil to Heat Pump Affordability (OHPA)", provider: "Federal + Nova Scotia (via Efficiency NS)", amount: 15000, color: "border-green-500 bg-green-50", badge: "Oil homes — apply by Jul 31 2026", note: "Up to $15,000 = up to $10,000 federal + up to $5,000 NS top-up, for replacing oil with a heat pump as primary heat. NS funding is fully committed — new applicants go on a standby list. NS homeowners apply through Efficiency NS (not canada.ca).", applyUrl: "https://www.efficiencyns.ca/residential/heating-cooling/heat-pumps/", applyLabel: "Apply at efficiencyns.ca" });
    } else if (ownership === "own") {
      programs.push({ name: "Home Energy Assessment (HEA) Rebate", provider: "Efficiency Nova Scotia", amount: 5000, color: "border-blue-500 bg-blue-50", badge: "Not on oil — mainstream path", note: "After a Home Energy Assessment, up to $5,000 toward a qualifying cold-climate heat pump plus insulation/air-sealing. Requires an RACM-certified installer.", applyUrl: "https://www.efficiencyns.ca/residential/heating-cooling/heat-pumps/", applyLabel: "Apply at efficiencyns.ca" });
    }
    if (ownership === "own" && (income === "under40" || income === "40to75")) {
      programs.push({ name: "Moderate Income Rebate", provider: "Efficiency Nova Scotia", amount: 5000, color: "border-purple-500 bg-purple-50", badge: income === "under40" ? "Likely eligible" : "May be eligible", note: "Up to $5,000 for moderate-income households (threshold varies by household size). Stacks with the HEA rebate for up to $10,000 combined.", applyUrl: "https://www.efficiencyns.ca/residential/heating-cooling/heat-pumps/", applyLabel: "Check eligibility at efficiencyns.ca" });
    }
    if (income === "under40") {
      programs.push({ name: "HomeWarming (Income-Qualified)", provider: "EfficiencyOne + Clean Foundation", amount: 0, color: "border-emerald-500 bg-emerald-50", badge: "Free upgrades", note: "Free, no-cost upgrades — heat pump, insulation, draft-proofing — for lower-income NS homeowners. No rebate cap because work is done at no charge.", applyUrl: "https://www.efficiencyns.ca/programs-rebates/homewarming", applyLabel: "Apply at efficiencyns.ca" });
    }
    if (ownership === "own") {
      programs.push({ name: "Canada Greener Homes Grant — CLOSED", provider: "Government of Canada", amount: 0, color: "border-gray-300 bg-gray-50", badge: "⚠️ Closed Feb 2024", note: "The grant closed to new applicants in February 2024. Its replacement, the Canada Greener Homes Affordability Program, is now live in NS as no-cost direct-install upgrades for income-qualified households (via Efficiency NS).", applyUrl: "https://www.canada.ca/en/natural-resources-canada/news/2021/05/canada-greener-homes-grant.html", applyLabel: "Check canada.ca for updates" });
    }
  }

  // ── New Brunswick ──────────────────────────────────────────────────────────
  if (province === "NB") {
    if (ownership === "own") {
      programs.push({ name: "SaveEnergyNB — Total Home Energy Savings", provider: "SaveEnergyNB (NB Power)", amount: 2000, color: "border-blue-500 bg-blue-50", badge: "NB homeowners", note: "Up to $1,500 for a ducted air-source heat pump, $400 per ductless mini-split head, up to $2,000 for geothermal. Register with a SaveEnergyNB contractor before installation.", applyUrl: "https://www.saveenergynb.ca/for-home/", applyLabel: "Register at saveenergynb.ca" });
    }
    if (income === "under40") {
      programs.push({ name: "Enhanced Energy Savings (Free)", provider: "SaveEnergyNB (NB Power)", amount: 0, color: "border-amber-500 bg-amber-50", badge: "Free — income ≤ $70k", note: "Households with income of $70,000 and under receive free upgrades, including a mini-split heat pump.", applyUrl: "https://www.saveenergynb.ca/for-home/enhanced-energy-savings-program/", applyLabel: "Check at saveenergynb.ca" });
    }
  }

  // ── Prince Edward Island ───────────────────────────────────────────────────
  if (province === "PEI") {
    if (ownership === "own") {
      programs.push({ name: "efficiencyPEI — Point-of-Sale Heat Pump Rebate", provider: "efficiencyPEI", amount: 900, color: "border-blue-500 bg-blue-50", badge: "Instant point-of-sale", note: "$900 per ductless mini-split, applied instantly at purchase. Central-ducted systems qualify for a higher rebate — confirm the current amount at princeedwardisland.ca. The free full-conversion streams were paused June 2, 2025 and are not accepting new applications as of 2026 (confirm at princeedwardisland.ca).", applyUrl: "https://www.princeedwardisland.ca/en/topic/rebates-and-programs", applyLabel: "Details at princeedwardisland.ca" });
    }
  }

  // ── Newfoundland ───────────────────────────────────────────────────────────
  if (province === "NL") {
    if (ownership === "own") {
      programs.push({ name: "takeCHARGE Oil to Electric Incentive", provider: "Newfoundland Power + NL Hydro", amount: 9000, color: "border-blue-500 bg-blue-50", badge: "up to $22,000 income-qualified", note: "General stream up to $9,000; income-qualified households up to $22,000. For replacing a whole-home oil (≥500 L/yr) or propane (≥1,000 L/yr) system. Covers equipment, install, panel upgrade, and oil-tank removal.", applyUrl: "https://takechargenl.ca/oiltoelectric/", applyLabel: "Apply at takechargenl.ca" });
    }
  }

  // ── Ontario ────────────────────────────────────────────────────────────────
  if (province === "ON") {
    if (ownership === "own") {
      programs.push({ name: "Home Renovation Savings (HRS)", provider: "Enbridge Gas + Save on Energy", amount: 7500, color: "border-blue-500 bg-blue-50", badge: "up to $12,000 geothermal", note: "Up to $7,500 for a cold-climate air-source heat pump / up to $12,000 for geothermal (electric, oil, propane or wood homes; gas homes $2,000/$3,000). Funding is committed through Nov 30, 2026 — confirm at homerenovationsavings.ca. The earlier Enbridge HER+ closed after Dec 31 2025.", applyUrl: "https://www.homerenovationsavings.ca/", applyLabel: "Apply at homerenovationsavings.ca" });
    }
    if (income === "under40" || income === "40to75") {
      programs.push({ name: "Ontario LEAP (Bill Assistance)", provider: "Ontario Energy Board", amount: 0, color: "border-amber-500 bg-amber-50", badge: "Low-income energy bills", note: "LEAP (Low-income Energy Assistance Program) helps with energy bills — not a heat-pump rebate, but worth checking. Contact your local utility for referral.", applyUrl: "https://www.oeb.ca/consumer-protection-and-privacy/getting-help-your-energy-bills/low-income-energy-assistance-program", applyLabel: "Check at oeb.ca" });
    }
  }

  return programs;
}

// Verified headline maximums per province (VERIFIED.md). Not a sum of stacking
// programs — the single best figure a homeowner can realistically claim.
function getHeadline(answers: Answers): string {
  const { province, heatSource, ownership, oilLitres } = answers;
  if (province === "NS") {
    if (heatSource === "oil" && ownership === "own" && oilLitres !== "under500") return "up to $15,000";
    return "up to $10,000";
  }
  if (province === "NB") return "up to $2,000";
  if (province === "PEI") return "up to $900";
  if (province === "NL") return "$9,000–$22,000";
  if (province === "ON") return "$7,500–$12,000";
  return "";
}

// ─── Province-specific application roadmaps ──────────────────────────────────

function getApplicationRoadmap(answers: Answers): RoadmapStep[] {
  const { province, heatSource, ownership, income, oilLitres } = answers;
  const isOilNS = province === "NS" && heatSource === "oil" && ownership === "own" && oilLitres !== "under500";
  const incomeQualified = income === "under40" || income === "40to75";

  if (province === "NS") {
    if (isOilNS && incomeQualified) {
      return [
        { label: "Apply to OHPA through Efficiency NS FIRST", detail: "NS homeowners apply through Efficiency NS (efficiencyns.ca), not canada.ca. Get pre-approval BEFORE hiring an installer or buying equipment — no retroactive approval. Note: NS funding is fully committed, so you may be placed on a standby list.", critical: true },
        { label: "Confirm the Jul 31 2026 deadline", detail: "The OHPA application deadline is July 31, 2026. Apply as early as possible given the standby list.", critical: true },
        { label: "Get 3 quotes from RACM-certified installers", detail: "Use a certified Refrigeration & Air Conditioning Mechanic (RACM). Find rated installers in our directory.", critical: true },
        { label: "Select a cold-climate unit (HSPF2 Region V ≥ 6.6, SEER2 ≥ 15.2)", detail: "Required for the OHPA tier. Ask for the AHRI certificate and confirm ratings in writing before signing." },
        { label: "Installation + electrical upgrade if needed", detail: "Typical install: 1–3 days. Panel upgrade may add 1–2 days. Installer pulls all permits." },
        { label: "Efficiency NS processes your OHPA payment", detail: "OHPA provides an upfront advance payment of up to $15,000. Efficiency NS administers the NS+federal co-delivery." },
        { label: "Check for the Moderate Income Rebate", detail: "Moderate-income households may add up to $5,000 (Moderate Income Rebate) or qualify for free HomeWarming upgrades." },
        { label: "Wait for confirmation", detail: "Efficiency NS confirms your advance/rebate; timing varies by program load." },
      ];
    }
    if (ownership === "own") {
      return [
        { label: "Book a Home Energy Assessment (HEA)", detail: "Book through efficiencyns.ca. The HEA is required for the up-to-$5,000 rebate pathway for homeowners not on oil.", critical: true },
        { label: "Get quotes from RACM-certified installers", detail: "Use a certified Refrigeration & Air Conditioning Mechanic. Confirm cold-climate spec (HSPF2 Region V ≥ 6.6) in writing before signing." },
        { label: "Installation day (1–3 days)", detail: "Installer pulls electrical permits. Mini-splits typically 1 day; central ducted 2–3 days." },
        { label: "Efficiency NS processes your HEA rebate", detail: "Up to $5,000 toward a qualifying cold-climate heat pump. Moderate-income households can add up to $5,000 (Moderate Income Rebate)." },
        { label: "Check canada.ca for any active federal heat pump programs", detail: "The Greener Homes Grant closed Feb 2024. Its replacement (CGHAP) is income-qualified free upgrades via Efficiency NS." },
        { label: "Wait for rebate", detail: "Efficiency NS rebate: timing varies by program load." },
      ];
    }
  }

  if (province === "NB") {
    return [
      { label: "Register with a SaveEnergyNB contractor BEFORE any work", detail: "Register through saveenergynb.ca before hiring — retroactive claims are NOT accepted. Income ≤ $70k? Ask about free upgrades under Enhanced Energy Savings.", critical: true },
      { label: "Get quotes from SaveEnergyNB registered contractors only", detail: "Only registered contractors qualify you for the Total Home Energy Savings rebate. Confirm before signing.", critical: true },
      { label: "Select a cold-climate heat pump", detail: "Required for full rebate eligibility. Confirm the rating in your quote in writing." },
      { label: "Installation (1–3 days)", detail: "Your installer pulls all required permits. NB requires electrical inspection post-install." },
      { label: "SaveEnergyNB rebate submitted through your contractor", detail: "Up to $1,500 ducted air-source / $400 per mini-split head / up to $2,000 geothermal." },
      { label: "Note: federal OHPA top-up is closed", detail: "The federal OHPA oil-conversion top-up closed to new NB registrations Jun 30 2026 — only already-enrolled participants continue." },
      { label: "Wait for rebate", detail: "SaveEnergyNB: typically a few weeks after inspection." },
    ];
  }

  if (province === "PEI") {
    return [
      { label: "Confirm efficiencyPEI point-of-sale rebate", detail: "The $900/mini-split rebate is applied instantly at purchase through a participating retailer/installer — no pre-application needed. Central-ducted is higher; confirm at princeedwardisland.ca.", critical: true },
      { label: "Get quotes from participating PEI installers", detail: "Ask each installer to confirm they apply the efficiencyPEI point-of-sale rebate.", critical: true },
      { label: "Note: free full-conversion streams are paused", detail: "The free Net Zero / OHPA-linked conversion streams were paused June 2, 2025 and are not accepting new applications as of 2026 (confirm at princeedwardisland.ca). Only the paid point-of-sale rebate is open." },
      { label: "Select an eligible cold-climate unit", detail: "Confirm the model qualifies for the point-of-sale rebate before purchase." },
      { label: "Installation (1–3 days)", detail: "Installer pulls permits. Maritime Electric may require notification for electrical changes." },
      { label: "Rebate applied at purchase", detail: "The point-of-sale rebate is deducted upfront — no waiting for a cheque." },
    ];
  }

  if (province === "NL") {
    return [
      { label: "Register for takeCHARGE Oil to Electric BEFORE installation", detail: "Register at takechargenl.ca (delivered by Newfoundland Power + NL Hydro). Must be pre-approved. Qualifies homes replacing oil (≥500 L/yr) or propane (≥1,000 L/yr).", critical: true },
      { label: "Get quotes from participating NL contractors only", detail: "Confirm the installer participates in the takeCHARGE program before signing any quote.", critical: true },
      { label: "Select a cold-climate heat pump", detail: "Cold-climate rated unit required for NL winters. Get the rating in writing from your installer." },
      { label: "Installation (1–3 days)", detail: "Installer handles permits and utility notification. Program can cover panel upgrade and oil-tank removal." },
      { label: "Submit your takeCHARGE claim", detail: "General stream up to $9,000; income-qualified up to $22,000. Processed via the program portal." },
      { label: "Wait for rebate", detail: "takeCHARGE: applications typically processed in 6–8 weeks." },
    ];
  }

  if (province === "ON") {
    return [
      { label: "Apply to Home Renovation Savings (HRS) BEFORE installation", detail: "Apply at homerenovationsavings.ca before any work — retroactive not accepted. (The earlier Enbridge HER+ closed after Dec 31 2025.)", critical: true },
      { label: "Get quotes from participating HRS contractors only", detail: "HRS requires participating contractors. Confirm status before signing any quote.", critical: true },
      { label: "Select a cold-climate heat pump", detail: "Air-source cold-climate (up to $7,500) or geothermal (up to $12,000). Confirm the rating in writing before signing." },
      { label: "Installation (1–3 days)", detail: "Installer handles all permits. ESA electrical inspection required post-install in Ontario." },
      { label: "Submit your HRS claim", detail: "Through the HRS portal with proof of installation. Program funding is committed through Nov 30, 2026 — confirm at homerenovationsavings.ca." },
      { label: "Wait for rebate", detail: "HRS: a few weeks after claim approval." },
    ];
  }

  return [];
}

// ─── Component ────────────────────────────────────────────────────────────────

const STEPS: Step[] = ["province", "heat-source", "ownership", "income", "oil-usage", "result"];

export default function RebateQuizPage() {
  const [step, setStep] = useState<Step>("province");
  const [answers, setAnswers] = useState<Answers>({
    province: null, heatSource: null, ownership: null, income: null, oilLitres: null,
  });

  const stepIndex = STEPS.indexOf(step);
  const showOilStep = answers.heatSource === "oil";
  const totalSteps = showOilStep ? 5 : 4;
  const questionStepIndex = Math.max(0, stepIndex - 0);
  const progress = step === "result" ? 100 : Math.round((questionStepIndex / totalSteps) * 100);

  function next(nextStep: Step) { setStep(nextStep); }

  function back() {
    if (step === "heat-source") setStep("province");
    else if (step === "ownership") setStep("heat-source");
    else if (step === "income") setStep("ownership");
    else if (step === "oil-usage") setStep("income");
    else if (step === "result") setStep(answers.heatSource === "oil" ? "oil-usage" : "income");
  }

  function reset() {
    setStep("province");
    setAnswers({ province: null, heatSource: null, ownership: null, income: null, oilLitres: null });
  }

  const programs = step === "result" ? calcPrograms(answers) : [];
  const roadmap = step === "result" ? getApplicationRoadmap(answers) : [];
  const headline = step === "result" ? getHeadline(answers) : "";

  return (
    <main className="max-w-2xl mx-auto px-4 py-12">
      <div className="mb-8">
        <div className="flex items-center gap-2 text-green-600 text-sm font-medium mb-3">
          <DollarSign className="w-4 h-4" />
          Green Energy Rebate Eligibility — 2026
        </div>
        <h1 className="text-3xl font-bold mb-2">Which Rebates Do You Qualify For?</h1>
        <p className="text-gray-600">Answer {totalSteps} questions — see your exact programs, amounts, and step-by-step application process.</p>
      </div>

      {step !== "result" && (
        <div className="mb-8">
          <div className="flex justify-between text-xs text-gray-600 mb-2">
            <span>Step {stepIndex + 1} of {totalSteps + 1}</span>
            <span>{progress}% complete</span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-green-500 rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
        </div>
      )}

      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
        {step !== "province" && step !== "result" && (
          <button onClick={back} className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900 mb-6">
            <ArrowLeft className="w-3.5 h-3.5" /> Back
          </button>
        )}

        {/* Step 1: Province */}
        {step === "province" && (
          <div>
            <h2 className="text-xl font-bold mb-2">Which province are you in?</h2>
            <p className="text-sm text-gray-600 mb-6">Rebate programs and amounts vary significantly by province.</p>
            <div className="grid grid-cols-1 gap-3">
              {(["NS", "NB", "PEI", "NL", "ON"] as Province[]).map((prov) => {
                const maxRebates: Record<Province, string> = { NS: "Up to $15,000", NB: "Up to $2,000", PEI: "Up to $900", NL: "$9,000–$22,000", ON: "$7,500–$12,000" };
                return (
                  <button
                    key={prov}
                    onClick={() => { setAnswers((a) => ({ ...a, province: prov })); next("heat-source"); }}
                    className="flex items-center gap-4 p-4 border-2 border-gray-200 rounded-xl hover:border-green-500 hover:bg-green-50 transition-all text-left group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-green-50 text-green-600 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold group-hover:text-green-700">{provinceNames[prov]}</div>
                      <div className="text-sm text-gray-600">{maxRebates[prov]} in stacked rebates</div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-green-600" />
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 2: Heat source */}
        {step === "heat-source" && (
          <div>
            <h2 className="text-xl font-bold mb-6">What do you currently use to heat your home?</h2>
            <div className="grid grid-cols-1 gap-3">
              {[
                { value: "oil", label: "Heating Oil (furnace or boiler)", Icon: Gauge, detail: "Fuel oil delivered by truck", iconColor: "text-orange-600 bg-orange-50" },
                { value: "baseboard", label: "Electric Baseboard", Icon: Zap, detail: "Standard electric resistance heat", iconColor: "text-yellow-600 bg-yellow-50" },
                { value: "propane", label: "Propane", Icon: Droplets, detail: "Propane tank or line", iconColor: "text-blue-600 bg-blue-50" },
                { value: "other", label: "Natural Gas / Wood / Other", Icon: Flame, detail: "Any other heat source", iconColor: "text-red-500 bg-red-50" },
              ].map((opt) => (
                <button key={opt.value} onClick={() => { setAnswers((a) => ({ ...a, heatSource: opt.value as Answers["heatSource"] })); next("ownership"); }}
                  className="flex items-center gap-4 p-4 border-2 border-gray-200 rounded-xl hover:border-green-500 hover:bg-green-50 transition-all text-left group">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${opt.iconColor}`}><opt.Icon className="w-5 h-5" /></div>
                  <div><div className="font-semibold group-hover:text-green-700">{opt.label}</div><div className="text-sm text-gray-600">{opt.detail}</div></div>
                  <ChevronRight className="w-4 h-4 ml-auto text-gray-400 group-hover:text-green-600" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Ownership */}
        {step === "ownership" && (
          <div>
            <h2 className="text-xl font-bold mb-6">Do you own or rent your home?</h2>
            <div className="grid grid-cols-1 gap-3">
              {[
                { value: "own", label: "I own my home", Icon: Home, detail: "Freehold or condo ownership", iconColor: "text-green-600 bg-green-50" },
                { value: "rent", label: "I rent my home", Icon: Key, detail: "Tenant — landlord owns the property", iconColor: "text-gray-600 bg-gray-100" },
              ].map((opt) => (
                <button key={opt.value} onClick={() => { setAnswers((a) => ({ ...a, ownership: opt.value as Answers["ownership"] })); next("income"); }}
                  className="flex items-center gap-4 p-4 border-2 border-gray-200 rounded-xl hover:border-green-500 hover:bg-green-50 transition-all text-left group">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${opt.iconColor}`}><opt.Icon className="w-5 h-5" /></div>
                  <div><div className="font-semibold group-hover:text-green-700">{opt.label}</div><div className="text-sm text-gray-600">{opt.detail}</div></div>
                  <ChevronRight className="w-4 h-4 ml-auto text-gray-400 group-hover:text-green-600" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 4: Income */}
        {step === "income" && (
          <div>
            <h2 className="text-xl font-bold mb-2">What is your household annual income?</h2>
            <p className="text-sm text-gray-600 mb-6">Combined income of all adults. Used only to determine program eligibility.</p>
            <div className="grid grid-cols-1 gap-3">
              {[
                { value: "under40", label: "Under $40,000", detail: "Maximum rebate programs available" },
                { value: "40to75", label: "$40,000 – $75,000", detail: "Most programs available" },
                { value: "75to100", label: "$75,000 – $100,000", detail: "Some programs available" },
                { value: "over100", label: "Over $100,000", detail: "Standard rebates available" },
              ].map((opt) => (
                <button key={opt.value} onClick={() => { const a = { ...answers, income: opt.value as Answers["income"] }; setAnswers(a); if (a.heatSource === "oil" && a.province === "NS") next("oil-usage"); else next("result"); }}
                  className="flex items-center gap-4 p-4 border-2 border-gray-200 rounded-xl hover:border-green-500 hover:bg-green-50 transition-all text-left group">
                  <div className="w-10 h-10 rounded-xl bg-green-50 text-green-600 flex items-center justify-center shrink-0"><DollarSign className="w-5 h-5" /></div>
                  <div><div className="font-semibold group-hover:text-green-700">{opt.label}</div><div className="text-sm text-gray-600">{opt.detail}</div></div>
                  <ChevronRight className="w-4 h-4 ml-auto text-gray-400 group-hover:text-green-600" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 5: Oil usage (NS oil heaters only) */}
        {step === "oil-usage" && (
          <div>
            <h2 className="text-xl font-bold mb-2">How much heating oil do you use per year?</h2>
            <p className="text-sm text-gray-600 mb-6">Check your last 12 months of delivery receipts. OHPA requires at least 500 litres.</p>
            <div className="grid grid-cols-1 gap-3">
              {[
                { value: "under500", label: "Less than 500 litres", detail: "Below OHPA minimum threshold" },
                { value: "500to1000", label: "500 – 1,000 litres", detail: "Typical home with some oil heat" },
                { value: "over1000", label: "Over 1,000 litres", detail: "Oil as primary heat source" },
              ].map((opt) => (
                <button key={opt.value} onClick={() => { setAnswers((a) => ({ ...a, oilLitres: opt.value as Answers["oilLitres"] })); next("result"); }}
                  className="flex items-center gap-4 p-4 border-2 border-gray-200 rounded-xl hover:border-green-500 hover:bg-green-50 transition-all text-left group">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0"><Gauge className="w-5 h-5" /></div>
                  <div><div className="font-semibold group-hover:text-green-700">{opt.label}</div><div className="text-sm text-gray-600">{opt.detail}</div></div>
                  <ChevronRight className="w-4 h-4 ml-auto text-gray-400 group-hover:text-green-600" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results */}
        {step === "result" && (
          <div>
            <button onClick={back} className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900 mb-6">
              <ArrowLeft className="w-3.5 h-3.5" /> Back
            </button>

            {programs.length === 0 ? (
              <div className="text-center py-8">
                <AlertCircle className="w-12 h-12 text-amber-500 mx-auto mb-4" />
                <h2 className="text-xl font-bold mb-2">Limited Rebates Available</h2>
                <p className="text-gray-600 mb-6">Based on your answers, standard rebate programs may not apply directly. Contact your provincial energy agency for custom guidance.</p>
                <button onClick={reset} className="inline-flex items-center gap-2 border border-gray-300 text-gray-700 font-semibold py-2.5 px-5 rounded-xl text-sm hover:bg-gray-50 transition-colors">
                  <RotateCcw className="w-4 h-4" /> Start Over
                </button>
              </div>
            ) : (
              <>
                {/* Headline banner — verified single-best figure, not a sum */}
                <div className="bg-green-600 text-white rounded-xl p-5 mb-6 text-center">
                  <div className="text-xs font-semibold text-green-200 uppercase tracking-wide mb-1">{answers.province && provinceNames[answers.province]} — Your Estimated Maximum Rebate</div>
                  <div className="text-5xl font-bold">{headline}</div>
                  <div className="text-sm text-green-100 mt-1">across {programs.length} program{programs.length > 1 ? "s" : ""} — amounts don&apos;t all stack; see each below</div>
                </div>

                {/* Application Roadmap — primary new section */}
                {roadmap.length > 0 && (
                  <div className="mb-6">
                    <div className="text-base font-bold text-gray-800 mb-1">Your Step-by-Step Application Roadmap</div>
                    <div className="text-xs text-gray-500 mb-4">Follow these steps in order — skipping or reordering can disqualify you from rebates.</div>
                    <div className="space-y-3">
                      {roadmap.map((s, i) => (
                        <div key={i} className={`flex gap-3 p-3 rounded-xl border ${s.critical ? "border-red-200 bg-red-50" : "border-gray-200 bg-gray-50"}`}>
                          <div className={`w-6 h-6 rounded-full text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${s.critical ? "bg-red-500" : "bg-green-600"}`}>{i + 1}</div>
                          <div>
                            <div className="font-semibold text-sm text-gray-800 flex items-center gap-1.5">
                              {s.label}
                              {s.critical && <span className="text-xs font-bold text-red-600 bg-red-100 px-1.5 py-0.5 rounded">Do this first</span>}
                            </div>
                            <div className="text-xs text-gray-600 mt-0.5 leading-relaxed">{s.detail}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Program cards */}
                <div className="space-y-4 mb-6">
                  <div className="text-sm font-semibold text-gray-700">Eligible Programs</div>
                  {programs.map((p) => (
                    <div key={p.name} className={`border-2 rounded-xl p-4 ${p.color}`}>
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div>
                          <div className="font-bold text-sm">{p.name}</div>
                          <div className="text-xs text-gray-600">{p.provider}</div>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="text-xl font-bold text-green-700">${p.amount.toLocaleString()}</div>
                          <div className="text-xs text-gray-600">{p.badge}</div>
                        </div>
                      </div>
                      <p className="text-xs text-gray-700 mb-3">{p.note}</p>
                      <a href={p.applyUrl} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-green-700 hover:underline">
                        <ExternalLink className="w-3 h-3" /> {p.applyLabel}
                      </a>
                    </div>
                  ))}
                </div>

                {/* Email capture */}
                <div className="mb-6">
                  <EmailCapture
                    source="rebate-quiz-results"
                    variant="band"
                    heading="Want these rebate amounts + deadlines emailed to you?"
                    sub="We'll also alert you when programs change."
                    cta="Email My Results"
                  />
                </div>

                {/* Disclaimer */}
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3 mb-6">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <p className="text-xs text-gray-700">
                    <strong>Amounts are estimates.</strong> Programs change frequently. Verify current eligibility and amounts at each program&apos;s official site before starting any work.
                  </p>
                </div>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <a href={`/installers?service=heat-pump${answers.province ? `&province=${answers.province === "NS" ? "Nova+Scotia" : answers.province === "NB" ? "New+Brunswick" : answers.province === "PEI" ? "Prince+Edward+Island" : answers.province === "NL" ? "Newfoundland" : "Ontario"}` : ""}`}
                    className="flex-1 bg-green-600 text-white font-semibold py-3 px-4 rounded-xl text-center text-sm hover:bg-green-700 transition-colors flex items-center justify-center gap-2">
                    <Thermometer className="w-4 h-4" />
                    Find Approved Installers{answers.province ? ` in ${answers.province}` : ""}
                  </a>
                  <button onClick={reset}
                    className="flex-1 border border-gray-300 text-gray-700 font-semibold py-3 px-4 rounded-xl text-sm hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                    <RotateCcw className="w-4 h-4" /> Start Over
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      <p className="text-xs text-gray-500 text-center mt-4">
        Results are estimates based on 2026 program guidelines. Not financial or legal advice.
      </p>
    </main>
  );
}
