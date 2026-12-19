import { NextResponse } from "next/server";
import { z } from "zod";
import {
  deriveCareLevel,
  matchHospital,
  parseKmFromCode,
} from "@/lib/sahibed-engine";
import { getSupabaseClient, type HospitalRow } from "@/lib/supabase";

const CreateCrashSchema = z.object({
  km_code: z.string().trim().min(2).max(24),
  channel: z.enum(["whatsapp_qr", "sms_offline", "app"]),
  time_of_day: z.enum(["day", "night"]),
  reporter_name: z.string().trim().min(2).max(80),
  conscious: z.boolean(),
  breathing: z.boolean(),
  heavy_bleeding: z.boolean(),
  head_injury: z.boolean(),
});

const UpdateCrashSchema = z.object({
  id: z.string().uuid(),
  status: z
    .enum(["reported", "dispatched", "en_route", "arrived", "referred"])
    .optional(),
  helper_on_scene: z.boolean().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = CreateCrashSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid crash report payload", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const input = parsed.data;
    const supabase = getSupabaseClient();

    const [hospitalsRes, ridersRes] = await Promise.all([
      supabase.from("hospitals").select("*"),
      supabase.from("riders").select("id, home_km, rah_veer_trained"),
    ]);

    if (hospitalsRes.error) throw hospitalsRes.error;
    if (ridersRes.error) throw ridersRes.error;

    const hospitals = (hospitalsRes.data ?? []) as HospitalRow[];
    const kmMarker = parseKmFromCode(input.km_code);
    const careLevel = deriveCareLevel({
      conscious: input.conscious,
      breathing: input.breathing,
      heavy_bleeding: input.heavy_bleeding,
      head_injury: input.head_injury,
    });

    const match = matchHospital(kmMarker, careLevel, hospitals);

    // Count verified Rah-Veer helpers within nearby corridor stretch (demo radius 15 km / 2 km micro-zone)
    const nearbyHelpers = (ridersRes.data ?? []).filter(
      (r) => r.rah_veer_trained && Math.abs(Number(r.home_km) - kmMarker) <= 20
    ).length;

    const packCode = `RV-NH9-${new Date().getFullYear()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    const { data: inserted, error: insertError } = await supabase
      .from("crash_incidents")
      .insert({
        km_code: input.km_code.toUpperCase(),
        km_marker: kmMarker,
        channel: input.channel,
        time_of_day: input.time_of_day,
        reporter_name: input.reporter_name,
        conscious: input.conscious,
        breathing: input.breathing,
        heavy_bleeding: input.heavy_bleeding,
        head_injury: input.head_injury,
        care_level: careLevel,
        matched_hospital_id: match.matchedHospital.id,
        nearest_hospital_id: match.nearestHospital.id,
        eta_matched_min: match.etaMatchedMin,
        eta_nearest_min: match.etaNearestMin,
        helpers_alerted: Math.max(1, nearbyHelpers),
        helper_on_scene: false,
        rah_veer_pack_id: packCode,
        status: "dispatched",
      })
      .select("*")
      .single();

    if (insertError) throw insertError;

    return NextResponse.json(
      {
        incident: inserted,
        match: {
          matchedHospital: match.matchedHospital,
          nearestHospital: match.nearestHospital,
          etaMatchedMin: match.etaMatchedMin,
          etaNearestMin: match.etaNearestMin,
          matchReason: match.matchReason,
          avoidedLikelyReferral: match.avoidedLikelyReferral,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to dispatch crash incident";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const parsed = UpdateCrashSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid update payload", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { id, ...updates } = parsed.data;
    const supabase = getSupabaseClient();

    const { data, error } = await supabase
      .from("crash_incidents")
      .update(updates)
      .eq("id", id)
      .select("*")
      .single();

    if (error) throw error;

    return NextResponse.json({ incident: data });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to update crash incident";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
