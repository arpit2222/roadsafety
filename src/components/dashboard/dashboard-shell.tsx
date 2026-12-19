"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  Ambulance,
  ArrowLeft,
  Database,
  HeartHandshake,
  Hospital,
  Moon,
  RefreshCw,
  Wrench,
} from "lucide-react";

import { HospitalDeskPanel } from "@/components/dashboard/hospital-desk-panel";
import { ReportFixPanel } from "@/components/dashboard/report-fix-panel";
import { RiderNetworkPanel } from "@/components/dashboard/rider-network-panel";
import { SahiBedPanel } from "@/components/dashboard/sahibed-panel";
import type { DashboardPayload } from "@/components/dashboard/types";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

export function DashboardShell() {
  const [data, setData] = useState<DashboardPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchDashboardPayload = useCallback(async () => {
    const res = await fetch("/api/dashboard", { cache: "no-store" });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Failed to load dashboard");
    return json as DashboardPayload;
  }, []);

  const loadDashboard = useCallback(
    async (isRefresh = false) => {
      if (isRefresh) setRefreshing(true);
      else setLoading(true);
      setError(null);

      try {
        const payload = await fetchDashboardPayload();
        setData(payload);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Unable to connect to Supabase"
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [fetchDashboardPayload]
  );

  useEffect(() => {
    let cancelled = false;
    fetchDashboardPayload()
      .then((payload) => {
        if (!cancelled) {
          setData(payload);
          setError(null);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Unable to connect to Supabase"
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [fetchDashboardPayload]);

  return (
    <div className="min-h-screen bg-stone-50 text-slate-900">
      {/* Command Center Header */}
      <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-950 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className={cn(
                buttonVariants({ variant: "ghost", size: "xs" }),
                "text-slate-300 hover:bg-slate-800 hover:text-white"
              )}
            >
              <ArrowLeft className="mr-1 size-3.5" />
              Overview
            </Link>
            <div className="h-5 w-px bg-slate-800" />
            <div className="flex items-center gap-2">
              <span className="rounded bg-amber-400 px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-slate-950">
                NH-9
              </span>
              <span className="text-sm font-bold tracking-tight">
                Rahagir Command Center
              </span>
              <span className="hidden text-xs text-slate-400 sm:inline">
                Delhi – Ghaziabad – Hapur – Moradabad (160 km)
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Badge className="border-emerald-500/30 bg-emerald-500/15 font-mono text-[11px] text-emerald-300">
              <Database className="mr-1 size-3" />
              Supabase Live
            </Badge>
            <Button
              size="xs"
              variant="outline"
              disabled={refreshing}
              onClick={() => void loadDashboard(true)}
              className="border-slate-700 bg-slate-900 text-xs text-slate-200 hover:bg-slate-800 hover:text-white"
            >
              <RefreshCw
                className={`mr-1 size-3 ${refreshing ? "animate-spin" : ""}`}
              />
              Sync
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
        {loading && !data ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-24 animate-pulse rounded-xl border border-stone-200 bg-white"
              />
            ))}
          </div>
        ) : error ? (
          <Card className="border-red-200 bg-red-50">
            <CardContent className="flex flex-wrap items-center justify-between gap-3 p-5 text-sm text-red-900">
              <span>
                <strong>Database Connection Error:</strong> {error}
              </span>
              <Button
                size="sm"
                variant="outline"
                onClick={() => void loadDashboard(false)}
              >
                Retry
              </Button>
            </CardContent>
          </Card>
        ) : data ? (
          <>
            {/* Live Corridor KPI Strip */}
            <section className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
              <Card className="border-stone-200 bg-white shadow-xs">
                <CardContent className="p-4">
                  <p className="text-xs font-medium text-slate-500">
                    Trauma-Ready Hospitals
                  </p>
                  <p className="mt-1 font-mono text-2xl font-extrabold text-emerald-700">
                    {data.kpis.traumaReadyHospitals}/{data.kpis.totalHospitals}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    Fresh shift (&lt;8h) + PM-RAHAT + CT
                  </p>
                </CardContent>
              </Card>

              <Card className="border-stone-200 bg-white shadow-xs">
                <CardContent className="p-4">
                  <p className="text-xs font-medium text-slate-500">
                    Avoided Referrals
                  </p>
                  <p className="mt-1 font-mono text-2xl font-extrabold text-slate-950">
                    {data.kpis.avoidedReferrals}/{data.kpis.totalCrashes}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    Bypassed non-capable nearest clinics
                  </p>
                </CardContent>
              </Card>

              <Card className="border-stone-200 bg-white shadow-xs">
                <CardContent className="p-4">
                  <p className="flex items-center gap-1 text-xs font-medium text-slate-500">
                    <Moon className="size-3 text-amber-600" />
                    Night vs. Day Crashes
                  </p>
                  <p className="mt-1 font-mono text-2xl font-extrabold text-slate-950">
                    {data.kpis.nightCrashes}{" "}
                    <span className="text-sm font-normal text-slate-400">
                      / {data.kpis.dayCrashes}
                    </span>
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    Reported separately per pilot protocol
                  </p>
                </CardContent>
              </Card>

              <Card className="border-stone-200 bg-white shadow-xs">
                <CardContent className="p-4">
                  <p className="text-xs font-medium text-slate-500">
                    Open DLP Hazards
                  </p>
                  <p className="mt-1 font-mono text-2xl font-extrabold text-amber-700">
                    {data.kpis.openHazards}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    {data.kpis.totalHazards - data.kpis.openHazards} closed by
                    citizen after-photo
                  </p>
                </CardContent>
              </Card>

              <Card className="border-stone-200 bg-white shadow-xs">
                <CardContent className="p-4">
                  <p className="text-xs font-medium text-slate-500">
                    Verified Rah-Veers
                  </p>
                  <p className="mt-1 font-mono text-2xl font-extrabold text-slate-950">
                    {data.kpis.verifiedHelpers}/{data.kpis.totalRiders}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    {data.kpis.helperArrivals} crash check-ins logged
                  </p>
                </CardContent>
              </Card>
            </section>

            {/* Operational Workspace Tabs */}
            <Tabs defaultValue="sahibed" className="w-full">
              <TabsList className="grid h-auto w-full grid-cols-2 gap-1.5 rounded-xl bg-stone-200/80 p-1.5 sm:grid-cols-4">
                <TabsTrigger
                  value="sahibed"
                  className="flex items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-semibold data-active:bg-white data-active:text-slate-950 sm:text-sm"
                >
                  <Ambulance className="size-4 text-red-600" />
                  SahiBed 108 Dispatch
                </TabsTrigger>
                <TabsTrigger
                  value="hospitals"
                  className="flex items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-semibold data-active:bg-white data-active:text-slate-950 sm:text-sm"
                >
                  <Hospital className="size-4 text-emerald-600" />
                  Hospital Duty Desk
                </TabsTrigger>
                <TabsTrigger
                  value="hazards"
                  className="flex items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-semibold data-active:bg-white data-active:text-slate-950 sm:text-sm"
                >
                  <Wrench className="size-4 text-amber-600" />
                  Report &amp; Fix (DLP)
                </TabsTrigger>
                <TabsTrigger
                  value="riders"
                  className="flex items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-semibold data-active:bg-white data-active:text-slate-950 sm:text-sm"
                >
                  <HeartHandshake className="size-4 text-slate-800" />
                  Riders &amp; Rah-Veer
                </TabsTrigger>
              </TabsList>

              <TabsContent value="sahibed" className="mt-6">
                <SahiBedPanel
                  crashes={data.crashes}
                  onRefresh={() => loadDashboard(true)}
                />
              </TabsContent>

              <TabsContent value="hospitals" className="mt-6">
                <HospitalDeskPanel
                  hospitals={data.hospitals}
                  onRefresh={() => loadDashboard(true)}
                />
              </TabsContent>

              <TabsContent value="hazards" className="mt-6">
                <ReportFixPanel
                  hazards={data.hazards}
                  onRefresh={() => loadDashboard(true)}
                />
              </TabsContent>

              <TabsContent value="riders" className="mt-6">
                <RiderNetworkPanel
                  riders={data.riders}
                  stretches={data.stretches}
                  onRefresh={() => loadDashboard(true)}
                />
              </TabsContent>
            </Tabs>
          </>
        ) : null}
      </main>
    </div>
  );
}
