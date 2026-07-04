import { RebateProgram } from "@/lib/types";

export const rebatePrograms: RebateProgram[] = [
  // ── Nova Scotia ───────────────────────────────────────────────────────────
  {
    id: "efficiency-ns-heat-pump",
    name: "Efficiency Nova Scotia — Heat Pump Rebate",
    provider: "efficiency-ns",
    provinces: ["NS"],
    services: ["heat-pump"],
    maxAmount: 2000,
    description:
      "⚠️ CLOSED as of December 31, 2025. The Home Heating System Rebates program is no longer accepting applications. Homeowners may still qualify for the Oil to Heat Pump Affordability Program (OHPA) — see below — or the Moderate Income Rebates program. Confirm current offerings at efficiencyns.ca.",
    eligibility: [
      "Program closed December 31, 2025 — no new applications accepted",
      "See Oil to Heat Pump Affordability Program (OHPA) for current federal+provincial support",
      "Moderate Income Rebates program may be available for qualifying households",
    ],
    url: "https://www.efficiencyns.ca/programs-rebates/home-heating-system-rebates",
    active: false,
  },
  {
    id: "efficiency-ns-oil-to-heat-pump",
    name: "Efficiency NS — Oil-to-Heat-Pump Conversion",
    provider: "efficiency-ns",
    provinces: ["NS"],
    services: ["heat-pump"],
    maxAmount: 15000,
    description:
      "⚠️ OHPA closes July 31, 2026 — apply now. For homeowners replacing oil heating with an electric heat pump as the primary heat source, the Oil to Heat Pump Affordability Program (OHPA) provides an upfront advance payment of up to $15,000 — the federal base is up to $10,000, raised to up to $15,000 through the Nova Scotia co-delivery top-up. Deadline to apply: July 31, 2026. Note: NS funding is fully committed — new applicants are placed on a standby list, so apply as early as possible. Homeowners not on oil can instead pursue the Home Energy Assessment (HEA) rebate of up to $5,000.",
    eligibility: [
      "⚠️ Application deadline: July 31, 2026 (funding fully committed — new applicants go on a standby list)",
      "Current oil heat user replacing with a heat pump as the primary source",
      "Installed by a certified Refrigeration & Air Conditioning Mechanic (RACM)",
      "Cold-climate heat pump: HSPF2 Region V ≥ 6.6 and SEER2 ≥ 15.2",
      "Income-qualified households may also qualify for HomeWarming (free upgrades) or the Moderate Income Rebate (up to $5,000)",
    ],
    url: "https://www.efficiencyns.ca/residential/heating-cooling/heat-pumps/",
    active: true,
  },
  {
    id: "efficiency-ns-homewarming",
    name: "Efficiency Nova Scotia — HomeWarming (Income-Qualified)",
    provider: "efficiency-ns",
    provinces: ["NS"],
    services: ["heat-pump"],
    maxAmount: 0,
    description:
      "HomeWarming provides free, no-cost energy upgrades — including heat pumps, insulation, and draft-proofing — for lower-income Nova Scotia homeowners. There is no rebate cap because eligible upgrades are installed at no charge. Delivered by EfficiencyOne with Clean Foundation. Income-qualified households transitioning off oil should also check the Oil to Heat Pump Affordability Program (OHPA) and Moderate Income Rebate.",
    eligibility: [
      "Nova Scotia homeowner with household income below the program threshold (varies by household size)",
      "Own and live in the home as a primary residence",
      "Free assessment and installation — no cost to qualifying households",
      "Apply through efficiencyns.ca or Clean Foundation",
    ],
    url: "https://www.efficiencyns.ca/programs-rebates/homewarming",
    active: true,
  },
  {
    id: "efficiency-ns-hea-heat-pump",
    name: "Efficiency NS — Home Energy Assessment (HEA) Rebate",
    provider: "efficiency-ns",
    provinces: ["NS"],
    services: ["heat-pump"],
    maxAmount: 5000,
    description:
      "The mainstream path for Nova Scotia homeowners not on oil, now that the standalone Home Heating rebate closed (Dec 2025). After a Home Energy Assessment, Efficiency NS offers rebates of up to $5,000 toward a qualifying cold-climate heat pump plus insulation and air-sealing. Moderate-income households can stack the Moderate Income Rebate (up to $5,000) for up to $10,000 combined.",
    eligibility: [
      "Book a Home Energy Assessment through efficiencyns.ca",
      "Qualifying cold-climate heat pump: HSPF2 Region V ≥ 6.6 and SEER2 ≥ 15.2",
      "Installed by a certified Refrigeration & Air Conditioning Mechanic (RACM)",
      "Moderate-income households may add the Moderate Income Rebate (up to $5,000)",
    ],
    url: "https://www.efficiencyns.ca/residential/heating-cooling/heat-pumps/",
    active: true,
  },
  {
    id: "ns-power-net-metering",
    name: "NS Power Net Metering (Self-Generating Option)",
    provider: "ns-power",
    provinces: ["NS"],
    services: ["solar"],
    maxAmount: 0,
    description:
      "Nova Scotia Power's residential net metering is offered through its Self-Generating Option. Excess solar fed to the grid is banked as kWh and credited 1-for-1 at the full retail energy rate (19.128¢/kWh as of May 1, 2026 — among the best in Canada), with surplus kWh carried and settled on a calendar-year basis (offset capped at your annual billed consumption). No upfront payment — savings appear as ongoing bill credits, significantly shortening solar payback. With the SolarHomes rebate (closed April 2025) and federal grants now closed, net metering is the primary solar incentive in NS.",
    eligibility: [
      "Nova Scotia Power residential customer",
      "Renewable generator ≤ 27 kW under the Self-Generating Option (residential typically 5–15 kW)",
      "NS Power interconnection agreement required",
      "Bi-directional meter installed by NS Power (at no charge)",
      "System must meet NS Power technical standards",
    ],
    url: "https://www.nspower.ca/your-home/save-money-energy/make-own-energy/self-generating-option",
    active: true,
  },

  // ── Federal (applies to all provinces) ───────────────────────────────────
  {
    id: "federal-greener-homes-heat-pump",
    name: "Canada Greener Homes Grant — Heat Pump",
    provider: "federal",
    provinces: ["NS", "NB", "PEI", "NL", "ON"],
    services: ["heat-pump"],
    maxAmount: 5000,
    description:
      "The original Canada Greener Homes Grant closed to new applicants in February 2024. Its replacement — the Canada Greener Homes Affordability Program (CGHAP), an $800M initiative for low-to-median income households — expanded to Nova Scotia in June 2026 and is delivered here by EfficiencyOne as no-cost, direct-install upgrades (heat pumps, insulation). Income-qualified NS homeowners apply through Efficiency Nova Scotia.",
    eligibility: [
      "CGHAP now live in Nova Scotia (June 2026), delivered by EfficiencyOne",
      "Low-to-median income households — no-cost direct-install upgrades",
      "Apply via efficiencyns.ca; check canada.ca/greener-homes for national details",
    ],
    url: "https://www.canada.ca/en/natural-resources-canada/news/2021/05/canada-greener-homes-grant.html",
    active: false,
  },
  {
    id: "federal-greener-homes-solar",
    name: "Canada Greener Homes Grant — Solar PV",
    provider: "federal",
    provinces: ["NS", "NB", "PEI", "NL", "ON"],
    services: ["solar"],
    maxAmount: 5000,
    description:
      "⚠️ CLOSED — The Canada Greener Homes Grant (solar PV) closed to new applicants in February 2024. The Canada Greener Homes Affordability Program (CGHAP) may cover solar PV depending on province — check canada.ca/greener-homes. Provincial net metering programs remain active.",
    eligibility: [
      "Program closed to new applicants in February 2024",
      "Check canada.ca for replacement federal programs",
    ],
    url: "https://www.canada.ca/en/natural-resources-canada/news/2021/05/canada-greener-homes-grant.html",
    active: false,
  },

  // ── New Brunswick ─────────────────────────────────────────────────────────
  {
    id: "nb-power-heat-pump",
    name: "SaveEnergyNB Heat Pump Rebate (NB Power)",
    provider: "nb-power",
    provinces: ["NB"],
    services: ["heat-pump"],
    maxAmount: 2000,
    description:
      "NB Power's heat pump rebates are delivered through SaveEnergyNB's Total Home Energy Savings program: up to $1,500 for a ducted air-source heat pump, $400 per ductless mini-split head (multi-zone $350/head), $1,000 for a furnace add-on, and up to $2,000 for geothermal. Income-qualified households ($70,000 and under) receive free upgrades — including a mini-split heat pump — through the Enhanced Energy Savings program. The federal OHPA oil-conversion top-up (which advanced up to $15,000 for higher-income oil households) CLOSED to new registrations on June 30, 2026; only already-enrolled participants continue (all work complete by March 31, 2027).",
    eligibility: [
      "New Brunswick homeowner, primary or secondary residence",
      "NB Power electricity customer",
      "Installed by a SaveEnergyNB registered contractor",
      "Up to $1,500 ducted air-source / $400 per mini-split head / $2,000 geothermal (Total Home Energy Savings)",
      "Income $70k and under: free upgrades incl. mini-split (Enhanced Energy Savings)",
      "Federal OHPA oil top-up (up to $15,000, income over $70k) CLOSED to new applicants June 30, 2026",
    ],
    url: "https://www.saveenergynb.ca/for-home/enhanced-energy-savings-program/",
    active: true,
  },

  // ── PEI ───────────────────────────────────────────────────────────────────
  {
    id: "pei-heat-pump",
    name: "efficiencyPEI — Point-of-Sale Heat Pump Rebate",
    provider: "pei-fund",
    provinces: ["PEI"],
    services: ["heat-pump"],
    maxAmount: 900,
    description:
      "efficiencyPEI's instant point-of-sale heat pump rebates remain OPEN: $900 per ductless mini-split (reduced from $1,200). Central-ducted systems qualify for a higher rebate — confirm the current amount at princeedwardisland.ca. The FREE full-conversion streams — Net Zero Free and the federal OHPA-linked program — were paused June 2, 2025 due to overwhelming demand and, as of 2026, are still not accepting new applications (only already-approved households are being completed). Confirm current status at princeedwardisland.ca. When active, the free program was income-qualified: net household income up to $100,000 (1–3 people), $122,000 (4), or $129,000 (5+), with at least 500 L of oil used the prior heating season. Check princeedwardisland.ca before counting on the free stream.",
    eligibility: [
      "Paid point-of-sale rebates OPEN: $900 per mini-split; higher for central-ducted (confirm current amount at princeedwardisland.ca)",
      "Free full-conversion streams paused June 2, 2025; still not accepting new applications as of 2026 (confirm at princeedwardisland.ca)",
      "Free program income (when active): ≤ $100,000 (1–3 ppl), ≤ $122,000 (4), ≤ $129,000 (5+); ≥ 500 L oil prior season",
      "Check princeedwardisland.ca — free stream not accepting new applications",
    ],
    url: "https://www.princeedwardisland.ca/en/topic/rebates-and-programs",
    active: true,
  },

  // ── Newfoundland ──────────────────────────────────────────────────────────
  {
    id: "nl-heat-pump",
    name: "takeCHARGE Oil to Electric Incentive (NL)",
    provider: "nl-crown",
    provinces: ["NL"],
    services: ["heat-pump"],
    maxAmount: 9000,
    description:
      "Newfoundland & Labrador's takeCHARGE Oil to Electric program helps homeowners replace a whole-home oil or propane heating system with electric heat pumps. Trigger fuel is oil (at least 500 L over 12 months) or propane (at least 1,000 L over 12 months). The general stream provides up to $9,000, while income-qualified households can receive up to $22,000 — covering equipment, installation, electrical panel upgrades, and oil-tank removal where needed. Applies to mini-split, multi-split, and central heat pumps. Delivered by Newfoundland Power and NL Hydro.",
    eligibility: [
      "Newfoundland & Labrador homeowner replacing an oil or propane heating system (oil ≥ 500 L or propane ≥ 1,000 L over 12 months)",
      "Primary residence connected to NL Hydro or Newfoundland Power grid",
      "Cold-climate heat pump installed by a participating contractor",
      "General stream up to $9,000; income-qualified up to $22,000",
      "Applications typically processed in 6–8 weeks",
    ],
    url: "https://takechargenl.ca/oiltoelectric/",
    active: true,
  },

  // ── Ontario ───────────────────────────────────────────────────────────────
  {
    id: "enbridge-her-plus",
    name: "Ontario Home Renovation Savings (HRS) — Heat Pump",
    provider: "enbridge",
    provinces: ["ON"],
    services: ["heat-pump"],
    maxAmount: 7500,
    description:
      "Ontario's active program is the government-backed Home Renovation Savings (HRS), administered through Enbridge Gas and Save on Energy (the earlier HER+ closed after December 31, 2025). HRS pays up to $7,500 for a cold-climate air-source heat pump (electric-, oil-, propane- or wood-heated homes) and up to $12,000 for a ground-source (geothermal) system. Natural-gas-heated homes qualify for a smaller amount ($2,000 air-source / $3,000 geothermal). Funding is currently committed through Nov 30, 2026 (subject to change without notice). Visit homerenovationsavings.ca for current offers.",
    eligibility: [
      "Home Renovation Savings (HRS) program — homerenovationsavings.ca",
      "Up to $7,500 for air-source cold-climate heat pumps; up to $12,000 for geothermal (electric/oil/propane/wood homes)",
      "Ontario homeowner; funding committed through Nov 30, 2026 (confirm at homerenovationsavings.ca)",
    ],
    url: "https://www.homerenovationsavings.ca/",
    active: true,
  },
];

export function getRebatesByService(service: string): RebateProgram[] {
  if (service === "all") return rebatePrograms;
  return rebatePrograms.filter((r) => r.services.includes(service as "heat-pump" | "solar" | "both"));
}

export function getRebatesByProvince(province: string): RebateProgram[] {
  if (province === "all") return rebatePrograms;
  return rebatePrograms.filter((r) => r.provinces.includes(province));
}

export const totalMaxRebate = {
  heatPump: 15000, // OHPA up to $15,000 combined (up to $5,000 provincial + up to $10,000 federal), income + oil qualified; standard $3,000 stream closed Dec 2025
  solar: 0,        // No active federal upfront grant — net metering savings ongoing
  both: 15000,
};

export interface ProvinceComparisonRow {
  province: string;
  heatPumpProvincial: number;
  heatPumpFederal: number;
  incomeBonus: number;
  solarFederal: number;
  totalMax: number;
}

export const provinceComparison: ProvinceComparisonRow[] = [
  { province: "NS",  heatPumpProvincial: 5000, heatPumpFederal: 10000, incomeBonus: 0, solarFederal: 0, totalMax: 15000 },
  { province: "NB",  heatPumpProvincial: 2000, heatPumpFederal: 0, incomeBonus: 0,     solarFederal: 0, totalMax: 2000  },
  { province: "PEI", heatPumpProvincial: 900, heatPumpFederal: 0, incomeBonus: 0,     solarFederal: 0, totalMax: 900  },
  { province: "NL",  heatPumpProvincial: 9000, heatPumpFederal: 0, incomeBonus: 0,     solarFederal: 0, totalMax: 9000  },
  { province: "ON",  heatPumpProvincial: 7500, heatPumpFederal: 0, incomeBonus: 0,     solarFederal: 0, totalMax: 7500  },
];
