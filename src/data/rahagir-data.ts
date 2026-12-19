export interface CrisisStat {
  value: string;
  label: string;
  detail: string;
}

export interface Stakeholder {
  role: string;
  action: string;
  tag: string;
}

export interface SystemPart {
  id: string;
  number: string;
  name: string;
  stage: string;
  category: "Daily Layer" | "Emergency Core";
  tagline: string;
  description: string;
  highlights: string[];
}

export interface NoveltyRow {
  need: string;
  today: string;
  rahagir: string;
}

export interface PilotMetric {
  metric: string;
  measurement: string;
  target: string;
}

export interface BudgetItem {
  item: string;
  basis: string;
  cost: string;
}

export interface RiskItem {
  id: string;
  risk: string;
  mitigation: string;
}

export const CRISIS_STATS: CrisisStat[] = [
  {
    value: "36.3",
    label: "Deaths per 100 crashes",
    detail: "Up from 21.6 in 2005 — highway crashes in India are getting deadlier.",
  },
  {
    value: "70.8%",
    label: "Deaths in rural areas",
    detail: "National Highways carry 36.6% of deaths on about 31% of crashes.",
  },
  {
    value: "66.8%",
    label: "Two-wheelers & pedestrians",
    detail: "Two-wheeler riders (46.2%) and pedestrians (20.6%); 66.1% aged 18–45.",
  },
  {
    value: "217",
    label: "Rah-Veer claims in 4 years",
    detail: "RTI data shows the ₹25,000 bystander reward barely reaches helpers.",
  },
];

export const STAKEHOLDERS: Stakeholder[] = [
  {
    role: "Bystanders (Rah-Veers)",
    tag: "First on scene",
    action:
      "Report a crash with an exact location, receive guided first-aid steps, legal reassurance, and an auto-filled Rah-Veer evidence pack.",
  },
  {
    role: "Ambulance & 108 Dispatchers",
    tag: "Routing & dispatch",
    action:
      "Receive the exact crash location, one-tap triage answers, and the recommended trauma-ready hospital with travel-time comparison.",
  },
  {
    role: "Hospital Duty Desks",
    tag: "Live readiness",
    action:
      "Update trauma readiness in three taps on WhatsApp each shift: CT scanner, neuro/ortho surgeon on call, ICU bed, and O-negative blood.",
  },
  {
    role: "Daily Riders & Truckers",
    tag: "Prevention & network",
    action:
      "Hear voice hazard warnings, earn safe-riding rewards in the background, report road defects, and train as verified 2 km helpers.",
  },
  {
    role: "Road Agencies & Contractors",
    tag: "Accountability",
    action:
      "Receive verified, de-duplicated defect reports tied directly to their highway stretch and Defect Liability Period (DLP) contract.",
  },
];

export const SYSTEM_PARTS: SystemPart[] = [
  {
    id: "road-saathi",
    number: "01",
    name: "Road Saathi",
    stage: "Before & during the trip",
    category: "Daily Layer",
    tagline: "Location-aware audio co-driver in Hindi and regional languages.",
    description:
      "Short voice clips play automatically by location — warning riders before black spots and seasonal risks, while sharing short stories about places along safe stretches so riders keep listening.",
    highlights: [
      'Example alert: "Black spot in 2 km, 4 crashes this year, slow to 50" or "Fog-prone stretch after 10 PM".',
      "Powered by historical crash records and citizen-verified hazard reports.",
      "Voice-only delivery keeps eyes on the road and hands on the bars.",
    ],
  },
  {
    id: "safe-ride",
    number: "02",
    name: "Safe-Ride Score",
    stage: "While riding",
    category: "Daily Layer",
    tagline: "Background trip scoring that rewards calm, distraction-free riding.",
    description:
      "The phone scores each trip automatically in the background across speed against the limit, harsh braking, and phone handling while moving — earning points, streaks, and levels.",
    highlights: [
      "Zero tolerance for distraction: any phone handling above 10 km/h scores zero for that trip.",
      "No tapping while moving — rewards come strictly from verified safe behaviour.",
      "Drives daily adoption through badges, district/college leaderboards, and fleet challenges.",
    ],
  },
  {
    id: "report-fix",
    number: "03",
    name: "Report & Fix",
    stage: "On the road (stopped / passenger)",
    category: "Daily Layer",
    tagline: "Contractor-linked hazard reporting with citizen-verified closure.",
    description:
      "Riders report potholes, missing signs, unmarked speed breakers, and dead streetlights when stopped or as a passenger. AI checks each photo, merges duplicates, and ties the defect to the liable contractor.",
    highlights: [
      "Looks up whether the stretch is under the EPC Defect Liability Period (5 yrs flexible / 10 yrs rigid pavement).",
      "Names the responsible contractor and runs a public repair timer.",
      "Reports close only when a citizen uploads a verified after-photo.",
    ],
  },
  {
    id: "rah-veer-ready",
    number: "04",
    name: "Rah-Veer Ready",
    stage: "Before any crash",
    category: "Emergency Core",
    tagline: "A 10-minute micro-course that builds a trained helper network on the corridor.",
    description:
      "Short, practical first-aid levels teach everyday commuters how to stabilize a crash scene safely. Completing the course makes a user a verified helper who is alerted whenever a crash is reported within 2 km.",
    highlights: [
      "Covers critical golden-hour basics: stopping bleeding, not removing a rider's helmet, and the recovery position.",
      "Verified helpers within 2 km receive immediate crash alerts to bridge the ambulance gap.",
      "Earns high-value points and prepares bystanders to act with confidence.",
    ],
  },
  {
    id: "sahibed",
    number: "05",
    name: "SahiBed",
    stage: "After a crash",
    category: "Emergency Core",
    tagline: "Exact location, triage, live hospital readiness, and Rah-Veer proof in one flow.",
    description:
      "Replaces guesswork and deadly secondary referrals with a low-friction WhatsApp + SMS workflow that matches victims to the nearest PM-RAHAT hospital actually equipped to treat their injury right now.",
    highlights: [
      'Exact location: retroreflective QR + SMS code plates (e.g., "NH9-312") on every kilometre stone — works even with zero mobile data.',
      "One-tap triage (conscious? breathing? heavy bleeding? head injury?) picks a care level, not a diagnosis.",
      "Shift-wise WhatsApp trauma board (CT, surgeon, ICU, O-neg blood) + referral-out score that stays accurate even if updates lag.",
      "Matches to the nearest capable PM-RAHAT designated hospital; dispatcher sees the time trade-off and makes the final call.",
      "Opens with Good Samaritan legal reassurance and turns the timestamped chat into an auto-filled Rah-Veer ₹25,000 evidence pack.",
    ],
  },
];

export const NOVELTY_ROWS: NoveltyRow[] = [
  {
    need: "Choosing a hospital",
    today: "Victims go to the nearest hospital; its trauma capability at that hour is unknown.",
    rahagir:
      "Matches on live trauma readiness, historical referral-out record, and PM-RAHAT cashless designation.",
  },
  {
    need: "Locating a crash",
    today: "Callers describe the spot by landmarks, which is vague on rural highways.",
    rahagir:
      "A code on every kilometre stone (e.g., NH9-312) gives the exact spot via QR or zero-data SMS.",
  },
  {
    need: "Bystander help",
    today: "Good Samaritan protection and the ₹25,000 Rah-Veer reward exist, but few claims are made.",
    rahagir:
      "Legal reassurance upfront, an auto-filled Rah-Veer evidence pack, and trained helpers alerted within 2 km.",
  },
  {
    need: "Road defect complaints",
    today: "NHAI's Rajmargyatra accepts geo-tagged complaints with escalation (2.6/5 App Store rating).",
    rahagir:
      "Ties each defect to the contractor's Defect Liability Period, runs a public timer, and requires a citizen after-photo.",
  },
  {
    need: "Rider behaviour",
    today: "Navigation apps optimise travel time, not crash history.",
    rahagir:
      "Voice warnings built from crash records, plus background rewards for safe, distraction-free riding.",
  },
  {
    need: "Adoption",
    today: "Emergency apps are rarely installed or open at the moment a crash happens.",
    rahagir:
      "Daily rewards and route audio keep riders active, ensuring trained helpers exist on the corridor.",
  },
];

export const PILOT_METRICS: PilotMetric[] = [
  {
    metric: "Time from crash report to arrival at a hospital able to treat the injury",
    measurement: "System timestamps and hospital confirmation",
    target: "20% faster than pre-pilot baseline",
  },
  {
    metric: "Crash victims transferred to a second hospital",
    measurement: "Hospital referral log",
    target: "30% fewer than baseline",
  },
  {
    metric: "Reported crashes with a trained helper on scene within 10 minutes",
    measurement: "Helper check-ins",
    target: "1 in 4 reported crashes",
  },
  {
    metric: "Rah-Veer reward claims filed from the corridor",
    measurement: "Evidence packs generated and submitted",
    target: "At least 50 claims",
  },
  {
    metric: "Days to fix verified hazards on stretches under defect liability",
    measurement: "Report date to citizen after-photo",
    target: "Median 15 days or less",
  },
  {
    metric: "Crash deaths on the corridor",
    measurement: "e-DAR records against the previous 3 years",
    target: "Tracked over 12+ months; no short-term claim",
  },
];

export const BUDGET_ITEMS: BudgetItem[] = [
  {
    item: "Kilometre-stone code plates",
    basis: "About 330 retroreflective plates at ₹250",
    cost: "₹82,500",
  },
  {
    item: "Cloud hosting, maps & SMS gateway",
    basis: "About ₹20,000 / month × 6 months",
    cost: "₹1,20,000",
  },
  {
    item: "WhatsApp Business messaging",
    basis: "About ₹15,000 / month × 6 months",
    cost: "₹90,000",
  },
  {
    item: "Two field coordinators",
    basis: "Hospital & helper onboarding (₹35,000 / month each)",
    cost: "₹4,20,000",
  },
  {
    item: "Helper training & starting reward pool",
    basis: "Fixed allocation",
    cost: "₹2,00,000",
  },
];

export const RISK_ITEMS: RiskItem[] = [
  {
    id: "risk-hospitals",
    risk: "Hospitals stop updating trauma readiness",
    mitigation:
      "Stale answers are marked down automatically, and the historical referral-out score still ranks hospitals accurately. Shift reminders via WhatsApp and alignment with PM-RAHAT designation reinforce participation.",
  },
  {
    id: "risk-triage",
    risk: "Bystander triage answers are wrong",
    mitigation:
      "One-tap questions only pick a care level, never a medical diagnosis. The 108 dispatcher sees the time trade-off and makes the final call; whenever unsure, Rahagir defaults to the most capable hospital in range.",
  },
  {
    id: "risk-distraction",
    risk: "The app distracts riders while moving",
    mitigation:
      "No tapping is allowed while moving, hazard warnings are strictly voice-only, and any phone handling above 10 km/h cancels points for that entire trip.",
  },
  {
    id: "risk-gaming",
    risk: "Fake hazard reports or gamed points",
    mitigation:
      "Reports require two-user confirmation or AI photo verification, duplicates are merged automatically, and repair points are awarded only after a citizen uploads an after-photo.",
  },
  {
    id: "risk-privacy",
    risk: "User and bystander privacy",
    mitigation:
      "Location is shared only during an active trip or crash report. Helper identity details are used strictly for Rah-Veer reward claims as required by MoRTH guidelines.",
  },
  {
    id: "risk-data",
    risk: "Access to hospital and highway contract data",
    mitigation:
      "The pilot starts immediately from the public PM-RAHAT hospital list and public NHAI project records, then formalizes a data agreement with the District Road Safety Committee.",
  },
];

export const TECH_STACK = [
  "WhatsApp Business API + SMS Fallback",
  "Android & Web App",
  "PostgreSQL + PostGIS",
  "OpenStreetMap Routing",
  "AI Image Verification",
  "Indian-Language TTS",
  "e-DAR Compatible Schema",
];

export const POLICY_ANCHORS = [
  {
    title: "PM-RAHAT Cashless Treatment",
    detail:
      "Launched nationally on 13 Feb 2026: up to ₹1.5 lakh of free treatment for 7 days at designated hospitals. Treatment elsewhere is stabilisation-only.",
  },
  {
    title: "Rah-Veer Good Samaritan Reward",
    detail:
      "Pays ₹25,000 to bystanders who get seriously injured victims to hospital — yet only 217 people were rewarded in 4 years due to missing documentation.",
  },
  {
    title: "EPC Defect Liability Period",
    detail:
      "Contractors already owe 5 years of upkeep for flexible pavement and 10 years for rigid pavement, built into the contract price with no separate payment.",
  },
  {
    title: "e-DAR / iRAD Integration",
    detail:
      "Designed by RBG Labs at IIT Madras, e-DAR is India's national crash database — the natural institutional home for Rahagir's structured crash records.",
  },
];
