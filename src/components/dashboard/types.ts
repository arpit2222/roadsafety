import type {
  CrashIncidentRow,
  HazardReportRow,
  HighwayStretchRow,
  HospitalRow,
  RiderRow,
} from "@/lib/supabase";

export interface EnrichedCrash extends CrashIncidentRow {
  matched_hospital: HospitalRow | null;
  nearest_hospital: HospitalRow | null;
}

export interface EnrichedHazard extends HazardReportRow {
  stretch: HighwayStretchRow | null;
}

export interface DashboardKpis {
  totalHospitals: number;
  traumaReadyHospitals: number;
  totalCrashes: number;
  avoidedReferrals: number;
  nightCrashes: number;
  dayCrashes: number;
  helperArrivals: number;
  openHazards: number;
  totalHazards: number;
  verifiedHelpers: number;
  totalRiders: number;
}

export interface DashboardPayload {
  hospitals: HospitalRow[];
  stretches: HighwayStretchRow[];
  crashes: EnrichedCrash[];
  hazards: EnrichedHazard[];
  riders: RiderRow[];
  kpis: DashboardKpis;
}
