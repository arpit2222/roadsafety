import { NextResponse } from "next/server";
import { getSupabaseClient } from "@/lib/supabase";
import { hoursSinceUpdate } from "@/lib/sahibed-engine";

export async function GET() {
  try {
    const supabase = getSupabaseClient();

    const [hospitalsRes, stretchesRes, crashesRes, hazardsRes, ridersRes] =
      await Promise.all([
        supabase
          .from("hospitals")
          .select("*")
          .order("km_marker", { ascending: true }),
        supabase
          .from("highway_stretches")
          .select("*")
          .order("km_start", { ascending: true }),
        supabase
          .from("crash_incidents")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(30),
        supabase
          .from("hazard_reports")
          .select("*")
          .order("reported_at", { ascending: false })
          .limit(40),
        supabase
          .from("riders")
          .select("*")
          .order("total_points", { ascending: false })
          .limit(30),
      ]);

    if (hospitalsRes.error) throw hospitalsRes.error;
    if (stretchesRes.error) throw stretchesRes.error;
    if (crashesRes.error) throw crashesRes.error;
    if (hazardsRes.error) throw hazardsRes.error;
    if (ridersRes.error) throw ridersRes.error;

    const hospitals = hospitalsRes.data ?? [];
    const stretches = stretchesRes.data ?? [];
    const crashes = crashesRes.data ?? [];
    const hazards = hazardsRes.data ?? [];
    const riders = ridersRes.data ?? [];

    const hospitalById = new Map(hospitals.map((h) => [h.id, h]));
    const stretchById = new Map(stretches.map((s) => [s.id, s]));

    const enrichedCrashes = crashes.map((c) => ({
      ...c,
      matched_hospital: c.matched_hospital_id
        ? hospitalById.get(c.matched_hospital_id) ?? null
        : null,
      nearest_hospital: c.nearest_hospital_id
        ? hospitalById.get(c.nearest_hospital_id) ?? null
        : null,
    }));

    const enrichedHazards = hazards.map((h) => ({
      ...h,
      stretch: h.stretch_id ? stretchById.get(h.stretch_id) ?? null : null,
    }));

    const traumaReadyHospitals = hospitals.filter(
      (h) =>
        h.pm_rahat_designated &&
        h.ct_working &&
        (h.neuro_surgeon_on_call || h.ortho_surgeon_on_call) &&
        hoursSinceUpdate(h.last_shift_update) <= 8
    ).length;

    const avoidedReferrals = crashes.filter(
      (c) =>
        c.matched_hospital_id &&
        c.nearest_hospital_id &&
        c.matched_hospital_id !== c.nearest_hospital_id
    ).length;

    const nightCrashes = crashes.filter((c) => c.time_of_day === "night").length;
    const dayCrashes = crashes.filter((c) => c.time_of_day === "day").length;
    const helperArrivals = crashes.filter((c) => c.helper_on_scene).length;
    const openHazards = hazards.filter((h) => h.status !== "closed_verified").length;
    const verifiedHelpers = riders.filter((r) => r.rah_veer_trained).length;

    return NextResponse.json({
      hospitals,
      stretches,
      crashes: enrichedCrashes,
      hazards: enrichedHazards,
      riders,
      kpis: {
        totalHospitals: hospitals.length,
        traumaReadyHospitals,
        totalCrashes: crashes.length,
        avoidedReferrals,
        nightCrashes,
        dayCrashes,
        helperArrivals,
        openHazards,
        totalHazards: hazards.length,
        verifiedHelpers,
        totalRiders: riders.length,
      },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to load corridor dashboard";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
