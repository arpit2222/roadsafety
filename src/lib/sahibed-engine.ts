import type { HighwayStretchRow, HospitalRow } from "@/lib/supabase";

export type CareLevel = "basic" | "ortho_trauma" | "critical_neuro";

export interface TriageInput {
  conscious: boolean;
  breathing: boolean;
  heavy_bleeding: boolean;
  head_injury: boolean;
}

export interface HospitalMatchResult {
  matchedHospital: HospitalRow;
  nearestHospital: HospitalRow;
  etaMatchedMin: number;
  etaNearestMin: number;
  matchReason: string;
  avoidedLikelyReferral: boolean;
}

/**
 * Maps one-tap bystander triage answers to a required trauma care level.
 * Note: This selects a care level for routing — it is not a clinical diagnosis.
 */
export function deriveCareLevel(triage: TriageInput): CareLevel {
  if (!triage.conscious || !triage.breathing || triage.head_injury) {
    return "critical_neuro";
  }
  if (triage.heavy_bleeding) {
    return "ortho_trauma";
  }
  return "basic";
}

/**
 * Extracts a numeric corridor kilometre marker (0–160 km on NH-9) from a stone code like "NH9-084".
 */
export function parseKmFromCode(kmCode: string): number {
  const digits = kmCode.match(/\d+(\.\d+)?/);
  if (!digits) return 60;
  const val = Number.parseFloat(digits[0]);
  if (Number.isNaN(val)) return 60;
  if (val > 160) {
    // Map higher stone numbers (e.g., NH9-312) smoothly onto the 160 km pilot model
    return Number((val % 160).toFixed(1));
  }
  return Number(Math.max(0, Math.min(160, val)).toFixed(1));
}

export function estimateEtaMinutes(fromKm: number, toKm: number): number {
  const distanceKm = Math.abs(fromKm - toKm);
  // Highway ambulance average ~55 km/h plus 4 min dispatch/turnaround overhead
  return Math.max(5, Math.round(distanceKm * 1.1 + 4));
}

export function hoursSinceUpdate(isoDate: string): number {
  const diffMs = Date.now() - new Date(isoDate).getTime();
  return Math.max(0, diffMs / (1000 * 60 * 60));
}

function hospitalCapabilityScore(
  hospital: HospitalRow,
  careLevel: CareLevel,
  etaMin: number
): number {
  const staleHours = hoursSinceUpdate(hospital.last_shift_update);
  const isStale = staleHours > 8;

  // Base travel penalty (minutes matter during golden hour)
  let score = 100 - etaMin * 1.35;

  // PM-RAHAT cashless designation bonus
  if (hospital.pm_rahat_designated) score += 18;

  // Historical referral-out rate penalty (stays accurate even when hospitals stop updating)
  score -= Number(hospital.referral_out_rate) * 0.75;

  // Stale shift update penalty
  if (isStale) score -= 22;

  if (careLevel === "critical_neuro") {
    if (hospital.ct_working) score += 38;
    else score -= 45;

    if (hospital.neuro_surgeon_on_call) score += 35;
    else score -= 35;

    if (hospital.icu_beds_available > 0) score += 15;
    else score -= 20;

    if (hospital.o_neg_blood_available) score += 8;
  } else if (careLevel === "ortho_trauma") {
    if (hospital.ct_working) score += 20;
    if (hospital.ortho_surgeon_on_call) score += 30;
    else score -= 30;
    if (hospital.o_neg_blood_available) score += 14;
    if (hospital.icu_beds_available > 0) score += 8;
  } else {
    if (hospital.ortho_surgeon_on_call || hospital.ct_working) score += 10;
  }

  return score;
}

export function matchHospital(
  kmMarker: number,
  careLevel: CareLevel,
  hospitals: HospitalRow[]
): HospitalMatchResult {
  if (hospitals.length === 0) {
    throw new Error("No hospitals available on the NH-9 corridor.");
  }

  const withMetrics = hospitals.map((hospital) => {
    const eta = estimateEtaMinutes(kmMarker, Number(hospital.km_marker));
    const score = hospitalCapabilityScore(hospital, careLevel, eta);
    return { hospital, eta, score };
  });

  const sortedByDistance = [...withMetrics].sort((a, b) => a.eta - b.eta);
  const nearest = sortedByDistance[0];

  const sortedByScore = [...withMetrics].sort((a, b) => b.score - a.score);
  const matched = sortedByScore[0];

  const avoidedLikelyReferral =
    matched.hospital.id !== nearest.hospital.id &&
    (Number(nearest.hospital.referral_out_rate) >= 35 ||
      (careLevel === "critical_neuro" &&
        (!nearest.hospital.ct_working || !nearest.hospital.neuro_surgeon_on_call)));

  const reasons: string[] = [];
  if (matched.hospital.pm_rahat_designated) reasons.push("PM-RAHAT cashless");
  if (matched.hospital.ct_working) reasons.push("working CT");
  if (careLevel === "critical_neuro" && matched.hospital.neuro_surgeon_on_call) {
    reasons.push("neurosurgeon on call");
  } else if (matched.hospital.ortho_surgeon_on_call) {
    reasons.push("ortho surgeon on call");
  }
  if (matched.hospital.icu_beds_available > 0) {
    reasons.push(`${matched.hospital.icu_beds_available} ICU beds`);
  }
  reasons.push(`${matched.hospital.referral_out_rate}% referral-out rate`);

  const matchReason = avoidedLikelyReferral
    ? `Bypassed ${nearest.hospital.name} (high referral risk / missing capability) → matched on ${reasons.join(", ")}.`
    : `Matched on ${reasons.join(", ")}.`;

  return {
    matchedHospital: matched.hospital,
    nearestHospital: nearest.hospital,
    etaMatchedMin: matched.eta,
    etaNearestMin: nearest.eta,
    matchReason,
    avoidedLikelyReferral,
  };
}

export function findStretchForKm(
  kmMarker: number,
  stretches: HighwayStretchRow[]
): HighwayStretchRow | null {
  return (
    stretches.find(
      (s) => kmMarker >= Number(s.km_start) && kmMarker <= Number(s.km_end)
    ) ??
    stretches[0] ??
    null
  );
}

export function scoreSafeTrip(input: {
  distanceKm: number;
  overspeedMinutes: number;
  harshBrakingCount: number;
  phoneHandledAbove10Kmh: boolean;
}): { score: number; pointsAwarded: number; note: string } {
  if (input.phoneHandledAbove10Kmh) {
    return {
      score: 0,
      pointsAwarded: 0,
      note: "Phone handling detected above 10 km/h — trip scored 0 points to prevent distraction.",
    };
  }

  const rawScore = Math.max(
    40,
    Math.min(
      100,
      100 - input.overspeedMinutes * 4 - input.harshBrakingCount * 5
    )
  );
  const pointsAwarded = Math.round((rawScore / 100) * Math.min(60, input.distanceKm) * 2.5);

  return {
    score: rawScore,
    pointsAwarded,
    note: `Verified distraction-free trip (${input.distanceKm} km) earned +${pointsAwarded} points.`,
  };
}
