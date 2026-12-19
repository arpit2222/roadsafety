import { NextResponse } from "next/server";
import { z } from "zod";
import { scoreSafeTrip } from "@/lib/sahibed-engine";
import { getSupabaseClient } from "@/lib/supabase";

const RiderActionSchema = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("log_trip"),
    rider_id: z.string().uuid(),
    distance_km: z.number().min(1).max(200),
    overspeed_minutes: z.number().int().min(0).max(60),
    harsh_braking_count: z.number().int().min(0).max(30),
    phone_handled_above_10kmh: z.boolean(),
  }),
  z.object({
    action: z.literal("complete_rah_veer_training"),
    rider_id: z.string().uuid(),
  }),
]);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = RiderActionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid rider action payload", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const supabase = getSupabaseClient();
    const payload = parsed.data;

    const { data: rider, error: fetchError } = await supabase
      .from("riders")
      .select("*")
      .eq("id", payload.rider_id)
      .single();

    if (fetchError) throw fetchError;

    if (payload.action === "complete_rah_veer_training") {
      const bonusPoints = rider.rah_veer_trained ? 0 : 250;
      const { data: updated, error: updateError } = await supabase
        .from("riders")
        .update({
          rah_veer_trained: true,
          total_points: rider.total_points + bonusPoints,
        })
        .eq("id", payload.rider_id)
        .select("*")
        .single();

      if (updateError) throw updateError;
      return NextResponse.json({
        rider: updated,
        message:
          bonusPoints > 0
            ? `${updated.full_name} is now a verified Rah-Veer helper (+250 pts) and will be alerted within 2 km of crashes.`
            : `${updated.full_name} is already a verified Rah-Veer helper.`,
      });
    }

    const result = scoreSafeTrip({
      distanceKm: payload.distance_km,
      overspeedMinutes: payload.overspeed_minutes,
      harshBrakingCount: payload.harsh_braking_count,
      phoneHandledAbove10Kmh: payload.phone_handled_above_10kmh,
    });

    const newTripsCount = rider.safe_trips_count + 1;
    const newAvgScore = Math.round(
      (rider.avg_safe_score * rider.safe_trips_count + result.score) /
        newTripsCount
    );
    const newStreak =
      result.score >= 70 ? rider.current_streak_days + 1 : 0;

    const { data: updated, error: updateError } = await supabase
      .from("riders")
      .update({
        safe_trips_count: newTripsCount,
        avg_safe_score: newAvgScore,
        current_streak_days: newStreak,
        total_points: rider.total_points + result.pointsAwarded,
      })
      .eq("id", payload.rider_id)
      .select("*")
      .single();

    if (updateError) throw updateError;

    return NextResponse.json({
      rider: updated,
      tripResult: result,
      message: result.note,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to update rider profile";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
