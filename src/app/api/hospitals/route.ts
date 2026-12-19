import { NextResponse } from "next/server";
import { z } from "zod";
import { getSupabaseClient } from "@/lib/supabase";

const UpdateHospitalSchema = z.object({
  id: z.string().uuid(),
  ct_working: z.boolean(),
  neuro_surgeon_on_call: z.boolean(),
  ortho_surgeon_on_call: z.boolean(),
  icu_beds_available: z.number().int().min(0).max(100),
  o_neg_blood_available: z.boolean(),
});

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const parsed = UpdateHospitalSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid shift update payload", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { id, ...fields } = parsed.data;
    const supabase = getSupabaseClient();

    const { data, error } = await supabase
      .from("hospitals")
      .update({
        ...fields,
        last_shift_update: new Date().toISOString(),
      })
      .eq("id", id)
      .select("*")
      .single();

    if (error) throw error;

    return NextResponse.json({ hospital: data });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to update hospital readiness";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
