"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Ambulance,
  CheckCircle2,
  HeartHandshake,
  Hospital,
  Radio,
  ShieldCheck,
  Wrench,
} from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RISK_ITEMS, SYSTEM_PARTS } from "@/data/rahagir-data";

const PART_ICONS: Record<string, React.ReactNode> = {
  "road-saathi": <Radio className="size-4" />,
  "safe-ride": <ShieldCheck className="size-4" />,
  "report-fix": <Wrench className="size-4" />,
  "rah-veer-ready": <HeartHandshake className="size-4" />,
  sahibed: <Ambulance className="size-4" />,
};

export function SystemJourneyTabs() {
  return (
    <Tabs defaultValue="sahibed" className="w-full">
      <TabsList className="grid h-auto w-full grid-cols-2 gap-1.5 rounded-xl bg-stone-200/70 p-1.5 sm:grid-cols-5">
        {SYSTEM_PARTS.map((part) => (
          <TabsTrigger
            key={part.id}
            value={part.id}
            className="flex h-auto flex-col items-start gap-1 rounded-lg px-3 py-2.5 text-left data-active:bg-white data-active:text-slate-950 data-active:shadow-sm"
          >
            <div className="flex w-full items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold text-amber-700">
                {part.number}
              </span>
              <span
                className={
                  part.category === "Emergency Core"
                    ? "size-2 rounded-full bg-red-500"
                    : "size-2 rounded-full bg-amber-500"
                }
                aria-hidden="true"
              />
            </div>
            <span className="text-xs font-semibold leading-tight sm:text-sm">
              {part.name}
            </span>
          </TabsTrigger>
        ))}
      </TabsList>

      {SYSTEM_PARTS.map((part) => (
        <TabsContent key={part.id} value={part.id} className="mt-5">
          <Card className="border-stone-200 bg-white shadow-sm">
            <CardHeader className="border-b border-stone-100 pb-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div
                    className={
                      part.category === "Emergency Core"
                        ? "flex size-9 items-center justify-center rounded-lg bg-red-50 text-red-600 ring-1 ring-red-200/80"
                        : "flex size-9 items-center justify-center rounded-lg bg-amber-50 text-amber-700 ring-1 ring-amber-200/80"
                    }
                  >
                    {PART_ICONS[part.id]}
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-slate-500">
                      Part {part.number} · {part.stage}
                    </p>
                    <CardTitle className="text-xl font-bold text-slate-950">
                      {part.name}
                    </CardTitle>
                  </div>
                </div>
                <Badge
                  variant={
                    part.category === "Emergency Core"
                      ? "destructive"
                      : "secondary"
                  }
                  className={
                    part.category === "Emergency Core"
                      ? "bg-red-600 text-white"
                      : "bg-amber-100 text-amber-900"
                  }
                >
                  {part.category}
                </Badge>
              </div>
              <CardDescription className="pt-2 text-base font-medium text-slate-800">
                {part.tagline}
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6 pt-6 md:grid-cols-5">
              <div className="space-y-3 md:col-span-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  How it works
                </h4>
                <p className="text-sm leading-relaxed text-slate-700">
                  {part.description}
                </p>
              </div>
              <div className="space-y-3 md:col-span-3">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Key capabilities
                </h4>
                <ul className="space-y-2.5">
                  {part.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      ))}
    </Tabs>
  );
}

export function SimulationExplorer() {
  const [mode, setMode] = useState<"standard" | "degraded">("standard");

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-amber-400">
            5,000-Crash Synthetic Simulation · 160 km NH-9 Model
          </p>
          <h3 className="mt-1 text-xl font-bold text-white">
            SahiBed Matching vs. Nearest-Hospital Routing
          </h3>
        </div>
        <div className="inline-flex rounded-lg border border-slate-700 bg-slate-900 p-1">
          <button
            type="button"
            onClick={() => setMode("standard")}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              mode === "standard"
                ? "bg-amber-500 text-slate-950"
                : "text-slate-300 hover:text-white"
            }`}
          >
            Live Shift Updates
          </button>
          <button
            type="button"
            onClick={() => setMode("degraded")}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              mode === "degraded"
                ? "bg-amber-500 text-slate-950"
                : "text-slate-300 hover:text-white"
            }`}
          >
            Poor Data Stress-Test
          </button>
        </div>
      </div>

      {mode === "standard" ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-5">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Serious & critical victims needing a 2nd hospital</span>
              <Hospital className="size-4 text-emerald-400" />
            </div>
            <div className="mt-4 space-y-3">
              <div>
                <div className="mb-1 flex justify-between font-mono text-xs">
                  <span className="text-slate-400">Nearest hospital (today)</span>
                  <span className="text-red-400">71.5%</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full w-[71.5%] rounded-full bg-red-500/80" />
                </div>
              </div>
              <div>
                <div className="mb-1 flex justify-between font-mono text-xs">
                  <span className="font-semibold text-white">Rahagir SahiBed match</span>
                  <span className="font-semibold text-emerald-400">8.8%</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full w-[8.8%] rounded-full bg-emerald-400" />
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-5">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Median time to definitive trauma treatment</span>
              <Ambulance className="size-4 text-amber-400" />
            </div>
            <div className="mt-4 flex items-end gap-4">
              <div>
                <p className="font-mono text-xs text-slate-400">Nearest hospital</p>
                <p className="font-mono text-2xl font-bold text-slate-400 line-through decoration-red-500/70">
                  64 min
                </p>
              </div>
              <div className="pb-1 font-mono text-slate-500">→</div>
              <div>
                <p className="font-mono text-xs text-emerald-400">Rahagir match</p>
                <p className="font-mono text-3xl font-bold text-white">37 min</p>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Saves 27 minutes at the median by avoiding hospitals lacking a working CT,
              surgeon, or blood bank during that shift.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-amber-500/30 bg-slate-900/90 p-5">
            <div className="flex items-center justify-between text-xs text-amber-300">
              <span>With 60% accurate & 60% stale hospital data</span>
              <AlertTriangle className="size-4 text-amber-400" />
            </div>
            <div className="mt-4 space-y-3">
              <div>
                <div className="mb-1 flex justify-between font-mono text-xs">
                  <span className="text-slate-400">Nearest hospital (today)</span>
                  <span className="text-red-400">71.5%</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full w-[71.5%] rounded-full bg-red-500/80" />
                </div>
              </div>
              <div>
                <div className="mb-1 flex justify-between font-mono text-xs">
                  <span className="font-semibold text-white">Rahagir (degraded data)</span>
                  <span className="font-semibold text-amber-300">16.2%</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full w-[16.2%] rounded-full bg-amber-400" />
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-amber-500/30 bg-slate-900/90 p-5">
            <div className="flex items-center justify-between text-xs text-amber-300">
              <span>Honest tail-risk finding (slowest 10%)</span>
              <AlertTriangle className="size-4 text-amber-400" />
            </div>
            <div className="mt-4 flex items-end gap-4">
              <div>
                <p className="font-mono text-xs text-slate-400">Nearest hospital</p>
                <p className="font-mono text-2xl font-bold text-slate-300">144 min</p>
              </div>
              <div className="pb-1 font-mono text-slate-500">vs.</div>
              <div>
                <p className="font-mono text-xs text-amber-300">Rahagir (poor data)</p>
                <p className="font-mono text-2xl font-bold text-amber-200">149 min</p>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              When hospital updates are heavily stale, the slowest 10% of cases did slightly
              worse — which is why Rahagir pairs shift reminders with a referral-out score
              and keeps the 108 dispatcher in final command.
            </p>
          </div>
        </div>
      )}

      <p className="rounded-lg border border-slate-800 bg-slate-900/60 px-3.5 py-2.5 text-xs text-slate-400">
        <strong className="font-semibold text-slate-200">Methodology note:</strong>{" "}
        These figures come from a working software prototype with 12 passing automated tests
        and a 5,000-crash synthetic NH-9 simulation. They test the matching logic under
        stated assumptions and are not field results.
      </p>
    </div>
  );
}

export function RiskAccordion() {
  return (
    <Accordion defaultValue={["risk-hospitals"]} className="w-full">
      {RISK_ITEMS.map((item) => (
        <AccordionItem
          key={item.id}
          value={item.id}
          className="border-stone-200 px-1"
        >
          <AccordionTrigger className="py-4 text-left text-sm font-semibold text-slate-900 hover:no-underline">
            {item.risk}
          </AccordionTrigger>
          <AccordionContent className="pb-4 text-sm leading-relaxed text-slate-600">
            {item.mitigation}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
