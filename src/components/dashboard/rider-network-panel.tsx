"use client";

import { useState } from "react";
import {
  Award,
  CheckCircle2,
  HeartHandshake,
  Radio,
  ShieldAlert,
  ShieldCheck,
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { HighwayStretchRow, RiderRow } from "@/lib/supabase";

interface RiderNetworkPanelProps {
  riders: RiderRow[];
  stretches: HighwayStretchRow[];
  onRefresh: () => Promise<void>;
}

export function RiderNetworkPanel({
  riders,
  stretches,
  onRefresh,
}: RiderNetworkPanelProps) {
  const [selectedRiderId, setSelectedRiderId] = useState(riders[0]?.id ?? "");
  const [distanceKm, setDistanceKm] = useState(24);
  const [overspeedMin, setOverspeedMin] = useState(1);
  const [harshBraking, setHarshBraking] = useState(0);
  const [phoneHandled, setPhoneHandled] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  async function handleLogTrip(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedRiderId) return;
    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/riders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "log_trip",
          rider_id: selectedRiderId,
          distance_km: Number(distanceKm),
          overspeed_minutes: Number(overspeedMin),
          harsh_braking_count: Number(harshBraking),
          phone_handled_above_10kmh: phoneHandled,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to log trip");
      setFeedback(json.message);
      await onRefresh();
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : "Error logging trip");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCompleteTraining(riderId: string) {
    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/riders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "complete_rah_veer_training",
          rider_id: riderId,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to certify helper");
      setFeedback(json.message);
      await onRefresh();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Left: Safe-Ride Score Simulator & Road Saathi Alerts */}
      <div className="space-y-5 lg:col-span-5">
        <Card className="border-stone-200 bg-white shadow-xs">
          <CardHeader className="border-b border-stone-100 pb-4">
            <div className="flex items-center gap-2">
              <div className="flex size-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200">
                <ShieldCheck className="size-4" />
              </div>
              <div>
                <CardTitle className="text-base font-bold text-slate-950">
                  Safe-Ride Score Logger
                </CardTitle>
                <CardDescription className="text-xs">
                  Background scoring · Phone handling &gt; 10 km/h = 0 points
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-5">
            <form onSubmit={handleLogTrip} className="space-y-3.5">
              <label className="block space-y-1 text-xs font-medium text-slate-700">
                <span>Select Rider</span>
                <select
                  value={selectedRiderId}
                  onChange={(e) => setSelectedRiderId(e.target.value)}
                  className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-slate-950 outline-none"
                >
                  {riders.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.full_name} ({r.district} · KM {r.home_km})
                    </option>
                  ))}
                </select>
              </label>

              <div className="grid grid-cols-3 gap-2">
                <label className="space-y-1 text-xs font-medium text-slate-700">
                  <span>Trip (km)</span>
                  <input
                    type="number"
                    min={1}
                    max={200}
                    value={distanceKm}
                    onChange={(e) => setDistanceKm(Number(e.target.value))}
                    className="w-full rounded-lg border border-stone-300 bg-white px-2.5 py-2 font-mono text-sm"
                  />
                </label>
                <label className="space-y-1 text-xs font-medium text-slate-700">
                  <span>Overspeed (m)</span>
                  <input
                    type="number"
                    min={0}
                    max={60}
                    value={overspeedMin}
                    onChange={(e) => setOverspeedMin(Number(e.target.value))}
                    className="w-full rounded-lg border border-stone-300 bg-white px-2.5 py-2 font-mono text-sm"
                  />
                </label>
                <label className="space-y-1 text-xs font-medium text-slate-700">
                  <span>Harsh Brake</span>
                  <input
                    type="number"
                    min={0}
                    max={30}
                    value={harshBraking}
                    onChange={(e) => setHarshBraking(Number(e.target.value))}
                    className="w-full rounded-lg border border-stone-300 bg-white px-2.5 py-2 font-mono text-sm"
                  />
                </label>
              </div>

              <button
                type="button"
                onClick={() => setPhoneHandled((v) => !v)}
                className={`flex w-full items-center justify-between rounded-lg border px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
                  phoneHandled
                    ? "border-red-300 bg-red-50 text-red-900"
                    : "border-emerald-200 bg-emerald-50/70 text-emerald-950"
                }`}
              >
                <span className="flex items-center gap-1.5">
                  {phoneHandled ? (
                    <ShieldAlert className="size-4 text-red-600" />
                  ) : (
                    <ShieldCheck className="size-4 text-emerald-600" />
                  )}
                  Phone handled while moving &gt; 10 km/h?
                </span>
                <span className="font-mono">
                  {phoneHandled ? "YES (0 PTS)" : "NO"}
                </span>
              </button>

              {feedback && (
                <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-950">
                  {feedback}
                </p>
              )}

              <Button
                type="submit"
                disabled={submitting}
                className="h-10 w-full bg-slate-950 text-sm font-semibold text-white hover:bg-slate-800"
              >
                {submitting ? "Scoring Trip..." : "Score Trip & Update Points"}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Road Saathi Live Audio Alerts */}
        <Card className="border-stone-200 bg-slate-950 text-white shadow-xs">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2 text-amber-400">
              <Radio className="size-4" />
              <CardTitle className="text-sm font-bold text-white">
                Road Saathi — Active NH-9 Voice Warnings
              </CardTitle>
            </div>
            <CardDescription className="text-xs text-slate-400">
              Played automatically by kilometre location in Hindi &amp; regional
              languages
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5 text-xs">
            {stretches.map((s) => (
              <div
                key={s.id}
                className="rounded-lg border border-slate-800 bg-slate-900 p-3"
              >
                <p className="font-mono text-[11px] font-semibold text-amber-300">
                  {s.stretch_code} · KM {s.km_start}–{s.km_end}
                </p>
                <ul className="mt-1.5 space-y-1 text-slate-300">
                  {s.black_spot_alerts.map((alert) => (
                    <li key={alert}>• &ldquo;{alert}&rdquo;</li>
                  ))}
                </ul>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Right: Unified Points & Verified Rah-Veer Helper Network */}
      <div className="space-y-4 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-slate-950">
              Verified Rah-Veer Helpers &amp; Corridor Leaderboard
            </h3>
            <p className="text-xs text-slate-600">
              Riders completing the 10-minute Rah-Veer Ready course are alerted
              within 2 km of any crash.
            </p>
          </div>
          <Badge className="bg-amber-100 text-amber-950">
            <Award className="mr-1 size-3.5" />
            Unified Points System
          </Badge>
        </div>

        <div className="overflow-hidden rounded-xl border border-stone-200 bg-white shadow-xs">
          <Table>
            <TableHeader className="bg-stone-50">
              <TableRow className="border-stone-200">
                <TableHead className="text-xs font-semibold text-slate-700">
                  Rider
                </TableHead>
                <TableHead className="text-xs font-semibold text-slate-700">
                  Corridor Zone
                </TableHead>
                <TableHead className="text-xs font-semibold text-slate-700">
                  Safe Score
                </TableHead>
                <TableHead className="text-xs font-semibold text-slate-700">
                  Rah-Veer Ready
                </TableHead>
                <TableHead className="text-right text-xs font-semibold text-slate-700">
                  Points
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {riders.map((r) => (
                <TableRow key={r.id} className="border-stone-200">
                  <TableCell>
                    <p className="text-sm font-semibold text-slate-950">
                      {r.full_name}
                    </p>
                    <p className="text-[11px] capitalize text-slate-500">
                      {r.role_type.replace("_", " ")} · {r.safe_trips_count} trips
                    </p>
                  </TableCell>
                  <TableCell className="text-xs text-slate-700">
                    <span className="font-mono font-semibold">KM {r.home_km}</span>
                    <span className="block text-[11px] text-slate-500">
                      {r.district}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="font-mono text-sm font-bold text-emerald-700">
                      {r.avg_safe_score}/100
                    </span>
                    <span className="block text-[11px] text-slate-500">
                      {r.current_streak_days}d streak
                    </span>
                  </TableCell>
                  <TableCell>
                    {r.rah_veer_trained ? (
                      <Badge className="bg-emerald-50 text-[11px] text-emerald-800 ring-1 ring-emerald-200">
                        <CheckCircle2 className="mr-1 size-3" />
                        Verified Helper
                      </Badge>
                    ) : (
                      <Button
                        size="xs"
                        variant="outline"
                        disabled={submitting}
                        onClick={() => handleCompleteTraining(r.id)}
                        className="border-amber-300 bg-amber-50 text-amber-950 hover:bg-amber-100"
                      >
                        <HeartHandshake className="mr-1 size-3" />
                        Certify (+250)
                      </Button>
                    )}
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm font-bold text-slate-950">
                    {r.total_points.toLocaleString("en-IN")}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
