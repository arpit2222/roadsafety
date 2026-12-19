"use client";

import { useState } from "react";
import {
  Camera,
  CheckCircle2,
  Clock,
  ThumbsUp,
  Wrench,
} from "lucide-react";

import type { EnrichedHazard } from "@/components/dashboard/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface ReportFixPanelProps {
  hazards: EnrichedHazard[];
  onRefresh: () => Promise<void>;
}

const HAZARD_LABELS: Record<string, string> = {
  pothole: "Deep Pothole",
  missing_sign: "Missing Sign",
  unmarked_breaker: "Unmarked Breaker",
  dead_streetlight: "Dead Streetlight",
  fog_blindspot: "Fog Blindspot",
};

function daysOpen(reportedAt: string, closedAt: string | null) {
  const end = closedAt ? new Date(closedAt).getTime() : Date.now();
  const days = Math.max(
    1,
    Math.round((end - new Date(reportedAt).getTime()) / (1000 * 60 * 60 * 24))
  );
  return days;
}

export function ReportFixPanel({ hazards, onRefresh }: ReportFixPanelProps) {
  const [kmCode, setKmCode] = useState("NH9-068");
  const [hazardType, setHazardType] = useState<
    "pothole" | "missing_sign" | "unmarked_breaker" | "dead_streetlight" | "fog_blindspot"
  >("pothole");
  const [description, setDescription] = useState("");
  const [reporterName, setReporterName] = useState("Vikas Tyagi");
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [closingId, setClosingId] = useState<string | null>(null);
  const [afterNote, setAfterNote] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setNotice(null);
    try {
      const res = await fetch("/api/hazards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          km_code: kmCode,
          hazard_type: hazardType,
          description,
          reporter_name: reporterName,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to report hazard");
      setDescription("");
      setNotice(
        `Hazard logged & tied to ${json.stretch?.contractor_name ?? "NH-9 EPC Contractor"} (${json.stretch?.dlp_years ?? 5}-yr DLP).`
      );
      await onRefresh();
    } catch (err) {
      setNotice(err instanceof Error ? err.message : "Submission failed");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleAction(
    id: string,
    action: "confirm" | "notify_contractor" | "close_with_after_photo",
    note?: string
  ) {
    const res = await fetch("/api/hazards", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id,
        action,
        after_photo_note: note,
      }),
    });
    if (res.ok) {
      setClosingId(null);
      setAfterNote("");
      await onRefresh();
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Left: Report a Defect */}
      <div className="lg:col-span-4">
        <Card className="border-stone-200 bg-white shadow-xs">
          <CardHeader className="border-b border-stone-100 pb-4">
            <div className="flex items-center gap-2">
              <div className="flex size-8 items-center justify-center rounded-lg bg-amber-50 text-amber-700 ring-1 ring-amber-200">
                <Wrench className="size-4" />
              </div>
              <div>
                <CardTitle className="text-base font-bold text-slate-950">
                  Report &amp; Fix Defect
                </CardTitle>
                <CardDescription className="text-xs">
                  Auto-maps to contractor Defect Liability Period
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-5">
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <label className="block space-y-1 text-xs font-medium text-slate-700">
                <span>Kilometre-Stone Code (stopped / passenger only)</span>
                <input
                  type="text"
                  value={kmCode}
                  onChange={(e) => setKmCode(e.target.value)}
                  required
                  className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 font-mono text-sm text-slate-950 outline-none focus:border-slate-950"
                />
              </label>

              <label className="block space-y-1 text-xs font-medium text-slate-700">
                <span>Hazard Type</span>
                <select
                  value={hazardType}
                  onChange={(e) =>
                    setHazardType(
                      e.target.value as
                        | "pothole"
                        | "missing_sign"
                        | "unmarked_breaker"
                        | "dead_streetlight"
                        | "fog_blindspot"
                    )
                  }
                  className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-slate-950 outline-none focus:border-slate-950"
                >
                  <option value="pothole">Deep Pothole</option>
                  <option value="dead_streetlight">Dead Streetlight</option>
                  <option value="unmarked_breaker">Unmarked Speed Breaker</option>
                  <option value="missing_sign">Missing Warning Sign</option>
                  <option value="fog_blindspot">Fog Blindspot</option>
                </select>
              </label>

              <label className="block space-y-1 text-xs font-medium text-slate-700">
                <span>Description</span>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe lane position and night visibility hazard..."
                  required
                  minLength={6}
                  className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-slate-950 outline-none focus:border-slate-950"
                />
              </label>

              <label className="block space-y-1 text-xs font-medium text-slate-700">
                <span>Reporter Name</span>
                <input
                  type="text"
                  value={reporterName}
                  onChange={(e) => setReporterName(e.target.value)}
                  required
                  className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-slate-950 outline-none focus:border-slate-950"
                />
              </label>

              {notice && (
                <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-900">
                  {notice}
                </p>
              )}

              <Button
                type="submit"
                disabled={submitting}
                className="h-10 w-full bg-slate-950 text-sm font-semibold text-white hover:bg-slate-800"
              >
                {submitting
                  ? "Verifying & Matching DLP Contractor..."
                  : "Submit Verified Hazard Report"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Right: Public DLP Repair Tracker */}
      <div className="space-y-4 lg:col-span-8">
        <div>
          <h3 className="text-base font-bold text-slate-950">
            Contractor Defect Liability (DLP) Public Repair Timer
          </h3>
          <p className="text-xs text-slate-600">
            Reports close only when a citizen submits an after-photo verification. Target:
            median ≤ 15 days.
          </p>
        </div>

        <div className="space-y-3">
          {hazards.map((h) => {
            const openDays = daysOpen(h.reported_at, h.closed_at);
            const isClosed = h.status === "closed_verified";

            return (
              <Card
                key={h.id}
                className="border-stone-200 bg-white shadow-xs"
              >
                <CardContent className="space-y-3 p-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-amber-400 px-2 py-0.5 font-mono text-xs font-bold text-slate-950">
                        {h.km_code}
                      </span>
                      <Badge
                        variant="outline"
                        className="border-stone-300 bg-stone-50 text-xs text-slate-800"
                      >
                        {HAZARD_LABELS[h.hazard_type] ?? h.hazard_type}
                      </Badge>
                      {h.ai_verified && (
                        <Badge className="bg-emerald-50 text-[11px] text-emerald-800 ring-1 ring-emerald-200">
                          AI Verified
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`flex items-center gap-1 font-mono text-xs font-semibold ${
                          !isClosed && openDays > 10
                            ? "text-red-600"
                            : "text-slate-600"
                        }`}
                      >
                        <Clock className="size-3.5" />
                        {openDays}d {isClosed ? "to fix" : "open"}
                      </span>
                      <Badge
                        className={
                          isClosed
                            ? "bg-emerald-600 text-white"
                            : "bg-amber-100 text-amber-950"
                        }
                      >
                        {h.status.replaceAll("_", " ")}
                      </Badge>
                    </div>
                  </div>

                  <p className="text-sm text-slate-800">{h.description}</p>

                  {h.stretch && (
                    <div className="rounded-lg border border-stone-100 bg-stone-50 px-3 py-2 text-xs text-slate-600">
                      <strong className="text-slate-900">
                        Liable Contractor:
                      </strong>{" "}
                      {h.stretch.contractor_name} ·{" "}
                      <span className="font-mono">
                        {h.stretch.pavement_type} ({h.stretch.dlp_years}-yr DLP,
                        active until {h.stretch.dlp_expires_on})
                      </span>
                    </div>
                  )}

                  {h.after_photo_note && (
                    <div className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-xs text-emerald-950">
                      <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-emerald-600" />
                      <span>
                        <strong>Citizen After-Photo Closure:</strong>{" "}
                        {h.after_photo_note}
                      </span>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-slate-500">
                    <span>
                      Reported by {h.reporter_name} · {h.confirmations} citizen
                      confirmation(s)
                    </span>

                    {!isClosed && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Button
                          size="xs"
                          variant="outline"
                          onClick={() => handleAction(h.id, "confirm")}
                        >
                          <ThumbsUp className="mr-1 size-3" />
                          Confirm (+1)
                        </Button>
                        <Button
                          size="xs"
                          className="bg-emerald-600 text-white hover:bg-emerald-700"
                          onClick={() =>
                            setClosingId(closingId === h.id ? null : h.id)
                          }
                        >
                          <Camera className="mr-1 size-3" />
                          Citizen After-Photo Close
                        </Button>
                      </div>
                    )}
                  </div>

                  {closingId === h.id && (
                    <div className="flex flex-col gap-2 rounded-lg border border-emerald-200 bg-emerald-50/50 p-3 sm:flex-row">
                      <input
                        type="text"
                        value={afterNote}
                        onChange={(e) => setAfterNote(e.target.value)}
                        placeholder="Describe verified repair seen in citizen after-photo..."
                        className="flex-1 rounded-md border border-stone-300 bg-white px-2.5 py-1.5 text-xs text-slate-950 outline-none"
                      />
                      <Button
                        size="xs"
                        disabled={afterNote.trim().length < 4}
                        onClick={() =>
                          handleAction(
                            h.id,
                            "close_with_after_photo",
                            afterNote.trim()
                          )
                        }
                        className="bg-emerald-700 text-white hover:bg-emerald-800"
                      >
                        Verify &amp; Close (+Points)
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
