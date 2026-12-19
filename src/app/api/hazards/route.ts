import { NextResponse } from "next/server";
import { z } from "zod";
import { findStretchForKm, parseKmFromCode } from "@/lib/sahibed-engine";
import { getSupabaseClient, type HighwayStretchRow } from "@/lib/supabase";

const CreateHazardSchema = z.object({
  km_code: z.string().trim().min(2).max(24),
  hazard_type: z.enum([
    "pothole",
    "missing_sign",
    "unmarked_breaker",
    "dead_streetlight",
    "fog_blindspot",
  ]),
  description: z.string().trim().min(6).max(400),
  reporter_name: z.string().trim().min(2).max(80),
});

const UpdateHazardSchema = z.object({
  id: z.string().uuid(),
  action: z.enum(["confirm", "notify_contractor", "close_with_after_photo"]),
  after_photo_note: z.string().trim().min(4).max(300).optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = CreateHazardSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid hazard report payload", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const input = parsed.data;
    const supabase = getSupabaseClient();

    const { data: stretches, error: stretchError } = await supabase
      .from("highway_stretches")
      .select("*");

    if (stretchError) throw stretchError;

    const kmMarker = parseKmFromCode(input.km_code);
    const stretch = findStretchForKm(
      kmMarker,
      (stretches ?? []) as HighwayStretchRow[]
    );

    const { data, error } = await supabase
      .from("hazard_reports")
      .insert({
        stretch_id: stretch?.id ?? null,
        km_code: input.km_code.toUpperCase(),
        hazard_type: input.hazard_type,
        description: input.description,
        reporter_name: input.reporter_name,
        ai_verified: true,
        confirmations: 1,
        status: "contractor_notified",
      })
      .select("*")
      .single();

    if (error) throw error;

    return NextResponse.json({ hazard: data, stretch }, { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to create hazard report";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const parsed = UpdateHazardSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid hazard update payload", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { id, action, after_photo_note } = parsed.data;
    const supabase = getSupabaseClient();

    if (action === "confirm") {
      const { data: existing, error: fetchErr } = await supabase
        .from("hazard_reports")
        .select("confirmations")
        .eq("id", id)
        .single();
      if (fetchErr) throw fetchErr;

      const { data, error } = await supabase
        .from("hazard_reports")
        .update({ confirmations: (existing.confirmations ?? 1) + 1 })
        .eq("id", id)
        .select("*")
        .single();
      if (error) throw error;
      return NextResponse.json({ hazard: data });
    }

    if (action === "notify_contractor") {
      const { data, error } = await supabase
        .from("hazard_reports")
        .update({ status: "awaiting_after_photo" })
        .eq("id", id)
        .select("*")
        .single();
      if (error) throw error;
      return NextResponse.json({ hazard: data });
    }

    if (!after_photo_note) {
      return NextResponse.json(
        { error: "Citizen after-photo verification note is required to close a defect." },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from("hazard_reports")
      .update({
        status: "closed_verified",
        closed_at: new Date().toISOString(),
        after_photo_note,
      })
      .eq("id", id)
      .select("*")
      .single();

    if (error) throw error;
    return NextResponse.json({ hazard: data });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to update hazard report";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
