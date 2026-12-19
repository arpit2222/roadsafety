"use client";

import { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Hospital,
  Save,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { HospitalRow } from "@/lib/supabase";

interface HospitalDeskPanelProps {
  hospitals: HospitalRow[];
  onRefresh: () => Promise<void>;
}

interface HospitalDraft {
  ct_working: boolean;
  neuro_surgeon_on_call: boolean;
  ortho_surgeon_on_call: boolean;
  icu_beds_available: number;
  o_neg_blood_available: boolean;
}

function getStaleHours(iso: string) {
  return Math.max(0, (Date.now() - new Date(iso).getTime()) / (1000 * 60 * 60));
}

export function HospitalDeskPanel({
  hospitals,
  onRefresh,
}: HospitalDeskPanelProps) {
  const [drafts, setDrafts] = useState<Record<string, HospitalDraft>>({});
  const [savingId, setSavingId] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  function getDraft(h: HospitalRow): HospitalDraft {
    return (
      drafts[h.id] ?? {
        ct_working: h.ct_working,
        neuro_surgeon_on_call: h.neuro_surgeon_on_call,
        ortho_surgeon_on_call: h.ortho_surgeon_on_call,
        icu_beds_available: h.icu_beds_available,
        o_neg_blood_available: h.o_neg_blood_available,
      }
    );
  }

  function updateDraft(h: HospitalRow, patch: Partial<HospitalDraft>) {
    const current = getDraft(h);
    setDrafts((prev) => ({
      ...prev,
      [h.id]: { ...current, ...patch },
    }));
  }

  async function saveShift(h: HospitalRow) {
    const draft = getDraft(h);
    setSavingId(h.id);
    setSavedNotice(null);
    try {
      const res = await fetch("/api/hospitals", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: h.id, ...draft }),
      });
      if (!res.ok) throw new Error("Failed to update shift readiness");
      setSavedNotice(`Updated live shift readiness for ${h.name}`);
      await onRefresh();
    } finally {
      setSavingId(null);
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-slate-950">
            Hospital Duty Desk — 3-Tap Shift Readiness Board
          </h3>
          <p className="text-xs text-slate-600">
            Mirrors the WhatsApp shift bot. Stale updates (&gt; 8 hrs) are automatically
            marked down, while referral-out rates keep ranking accurate.
          </p>
        </div>
        {savedNotice && (
          <Badge className="bg-emerald-100 text-emerald-900">
            <CheckCircle2 className="mr-1 size-3.5" />
            {savedNotice}
          </Badge>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {hospitals.map((h) => {
          const draft = getDraft(h);
          const staleHrs = getStaleHours(h.last_shift_update);
          const isStale = staleHrs > 8;

          return (
            <Card
              key={h.id}
              className={`border bg-white shadow-xs ${
                isStale ? "border-amber-300" : "border-stone-200"
              }`}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded bg-stone-100 px-1.5 py-0.5 font-mono text-[11px] font-bold text-slate-800">
                        KM {h.km_marker}
                      </span>
                      {h.pm_rahat_designated ? (
                        <Badge className="bg-emerald-50 text-[11px] text-emerald-800 ring-1 ring-emerald-200">
                          PM-RAHAT Cashless
                        </Badge>
                      ) : (
                        <Badge
                          variant="outline"
                          className="border-stone-300 text-[11px] text-slate-600"
                        >
                          Stabilisation Only
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="mt-1.5 flex items-center gap-1.5 text-base font-bold text-slate-950">
                      <Hospital className="size-4 text-slate-500" />
                      {h.name}
                    </CardTitle>
                    <CardDescription className="text-xs">
                      {h.city} · {h.contact_phone}
                    </CardDescription>
                  </div>

                  <div className="text-right">
                    <p className="font-mono text-xs font-bold text-slate-900">
                      {h.referral_out_rate}%
                    </p>
                    <p className="text-[10px] text-slate-500">Referral-out</p>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-3.5">
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { key: "ct_working", label: "CT Scanner Working" },
                      { key: "neuro_surgeon_on_call", label: "Neurosurgeon On-Call" },
                      { key: "ortho_surgeon_on_call", label: "Ortho Surgeon On-Call" },
                      { key: "o_neg_blood_available", label: "O-Neg Blood Stock" },
                    ] as const
                  ).map((field) => {
                    const active = draft[field.key];
                    return (
                      <button
                        key={field.key}
                        type="button"
                        onClick={() =>
                          updateDraft(h, { [field.key]: !active })
                        }
                        className={`flex items-center justify-between rounded-lg border px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                          active
                            ? "border-emerald-300 bg-emerald-50 text-emerald-950"
                            : "border-stone-200 bg-stone-50 text-slate-500"
                        }`}
                      >
                        <span className="truncate">{field.label}</span>
                        <span className="ml-1 font-mono text-[10px] font-bold">
                          {active ? "ON" : "OFF"}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-slate-700">
                      ICU Beds:
                    </span>
                    <div className="inline-flex items-center rounded-md border border-stone-300 bg-white">
                      <button
                        type="button"
                        onClick={() =>
                          updateDraft(h, {
                            icu_beds_available: Math.max(
                              0,
                              draft.icu_beds_available - 1
                            ),
                          })
                        }
                        className="px-2 py-1 text-xs font-bold text-slate-700 hover:bg-stone-100"
                      >
                        -
                      </button>
                      <span className="w-7 text-center font-mono text-xs font-bold text-slate-950">
                        {draft.icu_beds_available}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateDraft(h, {
                            icu_beds_available: draft.icu_beds_available + 1,
                          })
                        }
                        className="px-2 py-1 text-xs font-bold text-slate-700 hover:bg-stone-100"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`flex items-center gap-1 text-[11px] ${
                        isStale ? "font-semibold text-amber-700" : "text-slate-500"
                      }`}
                    >
                      {isStale ? (
                        <AlertTriangle className="size-3" />
                      ) : (
                        <Clock className="size-3" />
                      )}
                      {staleHrs < 1
                        ? "Updated <1h ago"
                        : `Updated ${Math.round(staleHrs)}h ago`}
                    </span>

                    <Button
                      size="xs"
                      disabled={savingId === h.id}
                      onClick={() => saveShift(h)}
                      className="bg-slate-950 text-white hover:bg-slate-800"
                    >
                      <Save className="mr-1 size-3" />
                      {savingId === h.id ? "Saving..." : "Save Shift"}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
