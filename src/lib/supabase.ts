import { createClient } from "@supabase/supabase-js";

export interface HospitalRow {
  id: string;
  name: string;
  city: string;
  km_marker: number;
  pm_rahat_designated: boolean;
  ct_working: boolean;
  neuro_surgeon_on_call: boolean;
  ortho_surgeon_on_call: boolean;
  icu_beds_available: number;
  o_neg_blood_available: boolean;
  referral_out_rate: number;
  last_shift_update: string;
  contact_phone: string;
  created_at: string;
}

export interface HighwayStretchRow {
  id: string;
  stretch_code: string;
  name: string;
  km_start: number;
  km_end: number;
  pavement_type: "flexible" | "rigid";
  dlp_years: number;
  contractor_name: string;
  dlp_expires_on: string;
  black_spot_alerts: string[];
  created_at: string;
}

export interface CrashIncidentRow {
  id: string;
  km_code: string;
  km_marker: number;
  channel: "whatsapp_qr" | "sms_offline" | "app";
  time_of_day: "day" | "night";
  reporter_name: string;
  conscious: boolean;
  breathing: boolean;
  heavy_bleeding: boolean;
  head_injury: boolean;
  care_level: "basic" | "ortho_trauma" | "critical_neuro";
  matched_hospital_id: string | null;
  nearest_hospital_id: string | null;
  eta_matched_min: number;
  eta_nearest_min: number;
  helpers_alerted: number;
  helper_on_scene: boolean;
  rah_veer_pack_id: string;
  status: "reported" | "dispatched" | "en_route" | "arrived" | "referred";
  created_at: string;
}

export interface HazardReportRow {
  id: string;
  stretch_id: string | null;
  km_code: string;
  hazard_type:
    | "pothole"
    | "missing_sign"
    | "unmarked_breaker"
    | "dead_streetlight"
    | "fog_blindspot";
  description: string;
  reporter_name: string;
  ai_verified: boolean;
  confirmations: number;
  status: "open" | "contractor_notified" | "awaiting_after_photo" | "closed_verified";
  reported_at: string;
  closed_at: string | null;
  after_photo_note: string | null;
}

export interface RiderRow {
  id: string;
  full_name: string;
  role_type: "delivery_rider" | "commuter" | "trucker" | "college_student";
  district: string;
  home_km: number;
  safe_trips_count: number;
  avg_safe_score: number;
  current_streak_days: number;
  rah_veer_trained: boolean;
  total_points: number;
  created_at: string;
}

export function getSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !key) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY environment variables."
    );
  }

  return createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
