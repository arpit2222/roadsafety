"use client";

import { useState } from "react";
import {
  Activity,
  Ambulance,
  CheckCircle2,
  Download,
  FileCheck2,
  Hospital,
  MessageSquare,
  Moon,
  QrCode,
  ShieldCheck,
  Sun,
  Users,
} from "lucide-react";

import type { EnrichedCrash } from "@/components/dashboard/types";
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

interface DispatchResult {
  incident: {
    id: string;
    km_code: string;
    care_level: string;
    rah_veer_pack_id: string;
    helpers_alerted: number;
  };
  match: {
    matchedHospital: HospitalRow;
    nearestHospital: HospitalRow;
    etaMatchedMin: number;
    etaNearestMin: number;
    matchReason: string;
    avoidedLikelyReferral: boolean;
  };
}

interface SahiBedPanelProps {
  crashes: EnrichedCrash[];
  onRefresh: () => Promise<void>;
}

const CARE_LABELS: Record<string, { label: string; className: string }> = {
  critical_neuro: {
    label: "Critical Neuro / CT",
    className: "bg-red-100 text-red-900 border-red-200",
  },
  ortho_trauma: {
    label: "Ortho / Bleeding Trauma",
    className: "bg-amber-100 text-amber-900 border-amber-200",
  },
  basic: {
    label: "Basic Stabilisation",
    className: "bg-emerald-100 text-emerald-900 border-emerald-200",
  },
};

export function SahiBedPanel({ crashes, onRefresh }: SahiBedPanelProps) {
  const [kmCode, setKmCode] = useState("NH9-086");
  const [channel, setChannel] = useState<"whatsapp_qr" | "sms_offline" | "app">(
    "whatsapp_qr"
  );
  const [timeOfDay, setTimeOfDay] = useState<"night" | "day">("night");
  const [reporterName, setReporterName] = useState("Amit Kumar");
  const [conscious, setConscious] = useState(false);
  const [breathing, setBreathing] = useState(true);
  const [heavyBleeding, setHeavyBleeding] = useState(true);
  const [headInjury, setHeadInjury] = useState(true);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastDispatch, setLastDispatch] = useState<DispatchResult | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  async function handleDispatch(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/crashes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          km_code: kmCode,
          channel,
          time_of_day: timeOfDay,
          reporter_name: reporterName,
          conscious,
          breathing,
          heavy_bleeding: heavyBleeding,
          head_injury: headInjury,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Dispatch failed");
      setLastDispatch(json as DispatchResult);
      await onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Dispatch failed");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleUpdateCrash(
    id: string,
    payload: { status?: string; helper_on_scene?: boolean }
  ) {
    setUpdatingId(id);
    try {
      const res = await fetch("/api/crashes", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...payload }),
      });
      if (!res.ok) {
        const json = await res.json();
        throw new Error(json.error || "Failed to update incident");
      }
      await onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed");
    } finally {
      setUpdatingId(null);
    }
  }

  function handleExportEdar() {
    const payload = {
      schema: "e-DAR / iRAD Compatible Export (Rahagir NH-9 Pilot)",
      exported_at: new Date().toISOString(),
      corridor: "NH-9 Delhi-Ghaziabad-Hapur-Moradabad",
      records: crashes.map((c) => ({
        incident_id: c.id,
        km_code: c.km_code,
        km_marker: c.km_marker,
        channel: c.channel,
        time_of_day: c.time_of_day,
        care_level: c.care_level,
        matched_hospital: c.matched_hospital?.name ?? null,
        nearest_hospital: c.nearest_hospital?.name ?? null,
        eta_matched_min: c.eta_matched_min,
        eta_nearest_min: c.eta_nearest_min,
        rah_veer_pack_id: c.rah_veer_pack_id,
        helper_on_scene: c.helper_on_scene,
        status: c.status,
        created_at: c.created_at,
      })),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `rahagir-edar-export-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Left: Live SahiBed Crash Intake & Matching */}
      <div className="space-y-5 lg:col-span-5">
        <Card className="border-stone-200 bg-white shadow-xs">
          <CardHeader className="border-b border-stone-100 pb-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="flex size-8 items-center justify-center rounded-lg bg-red-50 text-red-600 ring-1 ring-red-200">
                  <Ambulance className="size-4" />
                </div>
                <div>
                  <CardTitle className="text-base font-bold text-slate-950">
                    SahiBed Crash Intake
                  </CardTitle>
                  <CardDescription className="text-xs">
                    Live NH-9 hospital matching + Rah-Veer evidence pack
                  </CardDescription>
                </div>
              </div>
              <Badge className="bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200">
                Legal Protection Active
              </Badge>
            </div>
          </CardHeader>

          <CardContent className="pt-5">
            <form onSubmit={handleDispatch} className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="space-y-1.5 text-xs font-medium text-slate-700">
                  <span>Kilometre-Stone Code</span>
                  <input
                    type="text"
                    value={kmCode}
                    onChange={(e) => setKmCode(e.target.value)}
                    placeholder="NH9-086"
                    required
                    className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 font-mono text-sm text-slate-950 outline-none focus:border-slate-950"
                  />
                </label>

                <label className="space-y-1.5 text-xs font-medium text-slate-700">
                  <span>Bystander / Reporter Name</span>
                  <input
                    type="text"
                    value={reporterName}
                    onChange={(e) => setReporterName(e.target.value)}
                    required
                    className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-slate-950 outline-none focus:border-slate-950"
                  />
                </label>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <span className="text-xs font-medium text-slate-700">
                    Intake Channel
                  </span>
                  <div className="grid grid-cols-3 gap-1 rounded-lg bg-stone-100 p-1">
                    {(
                      [
                        { id: "whatsapp_qr", label: "QR/WA" },
                        { id: "sms_offline", label: "SMS" },
                        { id: "app", label: "App" },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setChannel(opt.id)}
                        className={`rounded-md py-1.5 text-xs font-medium transition-colors ${
                          channel === opt.id
                            ? "bg-white text-slate-950 shadow-xs"
                            : "text-slate-600 hover:text-slate-950"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="text-xs font-medium text-slate-700">
                    Conditions
                  </span>
                  <div className="grid grid-cols-2 gap-1 rounded-lg bg-stone-100 p-1">
                    <button
                      type="button"
                      onClick={() => setTimeOfDay("night")}
                      className={`flex items-center justify-center gap-1 rounded-md py-1.5 text-xs font-medium transition-colors ${
                        timeOfDay === "night"
                          ? "bg-slate-950 text-amber-300 shadow-xs"
                          : "text-slate-600 hover:text-slate-950"
                      }`}
                    >
                      <Moon className="size-3" />
                      Night
                    </button>
                    <button
                      type="button"
                      onClick={() => setTimeOfDay("day")}
                      className={`flex items-center justify-center gap-1 rounded-md py-1.5 text-xs font-medium transition-colors ${
                        timeOfDay === "day"
                          ? "bg-white text-slate-950 shadow-xs"
                          : "text-slate-600 hover:text-slate-950"
                      }`}
                    >
                      <Sun className="size-3" />
                      Day
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    One-Tap Triage (Picks care level, not diagnosis)
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    {
                      label: "Conscious?",
                      value: conscious,
                      toggle: () => setConscious((v) => !v),
                      dangerWhenFalse: true,
                    },
                    {
                      label: "Breathing?",
                      value: breathing,
                      toggle: () => setBreathing((v) => !v),
                      dangerWhenFalse: true,
                    },
                    {
                      label: "Heavy Bleeding?",
                      value: heavyBleeding,
                      toggle: () => setHeavyBleeding((v) => !v),
                      dangerWhenFalse: false,
                    },
                    {
                      label: "Head Injury?",
                      value: headInjury,
                      toggle: () => setHeadInjury((v) => !v),
                      dangerWhenFalse: false,
                    },
                  ].map((item) => {
                    const isAlert = item.dangerWhenFalse
                      ? !item.value
                      : item.value;
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={item.toggle}
                        className={`flex items-center justify-between rounded-lg border px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
                          isAlert
                            ? "border-red-300 bg-red-50 text-red-900"
                            : "border-stone-200 bg-stone-50 text-slate-700"
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="font-mono text-[11px]">
                          {item.value ? "YES" : "NO"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {error && (
                <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                  {error}
                </p>
              )}

              <Button
                type="submit"
                disabled={submitting}
                className="h-10 w-full bg-red-600 text-sm font-semibold text-white hover:bg-red-700"
              >
                {submitting
                  ? "Matching Trauma Hospital..."
                  : "Run SahiBed Match & Dispatch 108"}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Live Match Result Callout */}
        {lastDispatch && (
          <Card className="border-emerald-300 bg-slate-950 text-white shadow-md">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between gap-2">
                <Badge className="bg-emerald-500/20 font-mono text-[11px] text-emerald-300">
                  MATCHED · {lastDispatch.incident.km_code}
                </Badge>
                <span className="font-mono text-xs text-amber-300">
                  Pack {lastDispatch.incident.rah_veer_pack_id}
                </span>
              </div>
              <CardTitle className="mt-1 text-lg font-bold text-white">
                {lastDispatch.match.matchedHospital.name}
              </CardTitle>
              <CardDescription className="text-xs text-slate-300">
                {lastDispatch.match.matchReason}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-lg border border-slate-800 bg-slate-900 p-3">
                  <p className="text-slate-400">Matched ETA</p>
                  <p className="mt-0.5 font-mono text-lg font-bold text-emerald-400">
                    {lastDispatch.match.etaMatchedMin} min
                  </p>
                </div>
                <div className="rounded-lg border border-slate-800 bg-slate-900 p-3">
                  <p className="text-slate-400">Nearest Hospital ETA</p>
                  <p className="mt-0.5 font-mono text-lg font-bold text-slate-300">
                    {lastDispatch.match.etaNearestMin} min
                  </p>
                  <p className="truncate text-[11px] text-slate-500">
                    {lastDispatch.match.nearestHospital.name}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-emerald-500/20 bg-emerald-950/30 px-3 py-2 text-emerald-200">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="size-3.5" />
                  Good Samaritan proof logged (₹25,000 eligible)
                </span>
                <span className="font-mono">
                  {lastDispatch.incident.helpers_alerted} helper(s) alerted
                </span>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Right: Live 108 Dispatch Queue */}
      <div className="space-y-4 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-slate-950">
              Live 108 Dispatch &amp; SahiBed Log
            </h3>
            <p className="text-xs text-slate-500">
              Persisted in Supabase · Dispatcher sees matched vs. nearest hospital
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportEdar}
            className="border-stone-300 bg-white text-xs text-slate-800"
          >
            <Download className="mr-1.5 size-3.5" />
            Export e-DAR JSON
          </Button>
        </div>

        <div className="space-y-3">
          {crashes.map((crash) => {
            const careBadge = CARE_LABELS[crash.care_level] ?? CARE_LABELS.basic;
            const bypassedNearest =
              crash.matched_hospital_id &&
              crash.nearest_hospital_id &&
              crash.matched_hospital_id !== crash.nearest_hospital_id;

            return (
              <Card
                key={crash.id}
                className="border-stone-200 bg-white shadow-xs"
              >
                <CardContent className="space-y-3 p-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-amber-400 px-2 py-0.5 font-mono text-xs font-bold text-slate-950">
                        {crash.km_code}
                      </span>
                      <Badge variant="outline" className={careBadge.className}>
                        <Activity className="mr-1 size-3" />
                        {careBadge.label}
                      </Badge>
                      <Badge
                        variant="secondary"
                        className="bg-stone-100 font-mono text-[11px] text-slate-700"
                      >
                        {crash.channel === "sms_offline" ? (
                          <MessageSquare className="mr-1 size-3" />
                        ) : (
                          <QrCode className="mr-1 size-3" />
                        )}
                        {crash.channel}
                      </Badge>
                      <Badge
                        variant="outline"
                        className={
                          crash.time_of_day === "night"
                            ? "border-slate-700 bg-slate-900 text-amber-300"
                            : "border-stone-200 bg-stone-50 text-slate-700"
                        }
                      >
                        {crash.time_of_day === "night" ? "Night" : "Day"}
                      </Badge>
                    </div>

                    <Badge
                      className={
                        crash.status === "arrived"
                          ? "bg-emerald-600 text-white"
                          : crash.status === "referred"
                          ? "bg-red-600 text-white"
                          : "bg-slate-900 text-white"
                      }
                    >
                      {crash.status.replace("_", " ")}
                    </Badge>
                  </div>

                  <div className="grid gap-2 rounded-lg border border-stone-100 bg-stone-50 p-3 text-xs sm:grid-cols-2">
                    <div>
                      <p className="flex items-center gap-1 font-semibold text-emerald-800">
                        <Hospital className="size-3.5" />
                        Matched: {crash.matched_hospital?.name ?? "Assigned"}
                      </p>
                      <p className="mt-0.5 font-mono text-slate-600">
                        ETA {crash.eta_matched_min} min · PM-RAHAT{" "}
                        {crash.matched_hospital?.pm_rahat_designated
                          ? "Cashless"
                          : "Non-designated"}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-500">
                        Nearest: {crash.nearest_hospital?.name ?? "—"} (
                        {crash.eta_nearest_min} min)
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-600">
                        {bypassedNearest
                          ? "Bypassed nearest hospital to avoid secondary referral."
                          : "Nearest hospital is trauma-capable this shift."}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                    <div className="flex flex-wrap items-center gap-3 text-slate-600">
                      <span className="flex items-center gap-1">
                        <FileCheck2 className="size-3.5 text-amber-600" />
                        <span className="font-mono">{crash.rah_veer_pack_id}</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="size-3.5 text-slate-500" />
                        {crash.helper_on_scene
                          ? "Helper on scene"
                          : `${crash.helpers_alerted} helper(s) alerted`}
                      </span>
                      <span>By {crash.reporter_name}</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {!crash.helper_on_scene && (
                        <Button
                          size="xs"
                          variant="outline"
                          disabled={updatingId === crash.id}
                          onClick={() =>
                            handleUpdateCrash(crash.id, { helper_on_scene: true })
                          }
                        >
                          <CheckCircle2 className="mr-1 size-3 text-emerald-600" />
                          Helper Check-In
                        </Button>
                      )}
                      {crash.status === "dispatched" && (
                        <Button
                          size="xs"
                          variant="secondary"
                          disabled={updatingId === crash.id}
                          onClick={() =>
                            handleUpdateCrash(crash.id, { status: "en_route" })
                          }
                        >
                          Mark En Route
                        </Button>
                      )}
                      {(crash.status === "dispatched" ||
                        crash.status === "en_route") && (
                        <Button
                          size="xs"
                          className="bg-emerald-600 text-white hover:bg-emerald-700"
                          disabled={updatingId === crash.id}
                          onClick={() =>
                            handleUpdateCrash(crash.id, { status: "arrived" })
                          }
                        >
                          Confirm Arrival
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
