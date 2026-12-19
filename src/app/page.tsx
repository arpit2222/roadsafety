import Link from "next/link";
import {
  Activity,
  AlertCircle,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  CloudFog,
  FileCheck2,
  Hospital,
  MapPin,
  MessageSquare,
  Moon,
  QrCode,
  Route,
  Shield,
  Smartphone,
  Users,
} from "lucide-react";

import {
  RiskAccordion,
  SimulationExplorer,
  SystemJourneyTabs,
} from "@/components/rahagir-interactive";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  BUDGET_ITEMS,
  CRISIS_STATS,
  NOVELTY_ROWS,
  PILOT_METRICS,
  POLICY_ANCHORS,
  STAKEHOLDERS,
  TECH_STACK,
} from "@/data/rahagir-data";
import { cn } from "@/lib/utils";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-stone-50 text-slate-900">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-stone-50/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a href="#" className="flex items-center gap-2.5">
            <div className="flex size-9 flex-col overflow-hidden rounded-md border border-slate-900 shadow-xs">
              <div className="h-3.5 w-full bg-amber-400" />
              <div className="flex flex-1 items-center justify-center bg-white font-mono text-[9px] font-bold tracking-tight text-slate-950">
                NH9
              </div>
            </div>
            <div>
              <span className="text-base font-bold tracking-tight text-slate-950">
                Rahagir
              </span>
              <span className="ml-1.5 text-sm font-medium text-amber-700">
                राहगीर
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <a href="#problem" className="transition-colors hover:text-slate-950">
              Problem
            </a>
            <a href="#system" className="transition-colors hover:text-slate-950">
              5-Part System
            </a>
            <a href="#pilot" className="transition-colors hover:text-slate-950">
              NH-9 Pilot
            </a>
            <a href="#novelty" className="transition-colors hover:text-slate-950">
              Novelty
            </a>
            <a href="#impact" className="transition-colors hover:text-slate-950">
              Impact &amp; Cost
            </a>
          </nav>

          <Link
            href="/dashboard"
            className={cn(
              buttonVariants({ size: "sm" }),
              "bg-slate-950 text-white hover:bg-slate-800"
            )}
          >
            Live Dashboard
            <ArrowRight className="ml-1 size-3.5" />
          </Link>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-stone-200 bg-white">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.14),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(220,38,38,0.06),transparent_40%)]"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="bg-amber-100 text-amber-950 hover:bg-amber-100">
                    Road Safety Innovation Challenge &amp; Hackathon 2027
                  </Badge>
                  <Badge variant="outline" className="border-red-200 bg-red-50 text-red-800">
                    Theme 3 · Emergency Care
                  </Badge>
                </div>

                <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
                  Get every highway crash victim to a hospital that can{" "}
                  <span className="underline decoration-amber-400 decoration-4 underline-offset-4">
                    actually treat them
                  </span>
                  , the first time.
                </h1>

                <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                  <strong className="font-semibold text-slate-900">
                    Rahagir (राहगीर)
                  </strong>{" "}
                  means both <em>&ldquo;traveller&rdquo;</em> and{" "}
                  <em>&ldquo;passer-by&rdquo;</em>: the daily rider and the bystander who
                  stops to help. It uses everyday safe-riding rewards to build what golden-hour
                  rescue depends on — trained helpers nearby, an exact location for every
                  stretch of road, and a verified map of highway hazards.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/dashboard"
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "h-11 bg-slate-950 px-5 text-sm font-semibold text-white hover:bg-slate-800"
                    )}
                  >
                    Launch Live NH-9 Dashboard
                    <ArrowRight className="ml-1.5 size-4" />
                  </Link>
                  <a
                    href="#system"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "lg" }),
                      "h-11 border-stone-300 bg-white px-5 text-sm font-semibold text-slate-900 hover:bg-stone-100"
                    )}
                  >
                    Explore the 5-Part System
                  </a>
                </div>
              </div>

              {/* Hero Visual: Interactive-style SahiBed Flow Card */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5 text-white shadow-xl">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-11 w-14 flex-col overflow-hidden rounded-md border border-slate-700">
                        <div className="flex h-4 items-center justify-center bg-amber-400 font-mono text-[9px] font-bold text-slate-950">
                          NH-9
                        </div>
                        <div className="flex flex-1 items-center justify-center bg-white font-mono text-xs font-extrabold text-slate-950">
                          312
                        </div>
                      </div>
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-wider text-amber-400">
                          SahiBed Live Dispatch
                        </p>
                        <p className="text-sm font-semibold text-white">
                          Code NH9-312 · Hapur Stretch
                        </p>
                      </div>
                    </div>
                    <Badge className="bg-emerald-500/20 font-mono text-[10px] text-emerald-300 ring-1 ring-emerald-500/40">
                      QR + SMS
                    </Badge>
                  </div>

                  <div className="mt-4 space-y-3">
                    <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-3.5">
                      <div className="flex items-center justify-between text-xs text-slate-400">
                        <span className="flex items-center gap-1.5 font-medium text-slate-200">
                          <QrCode className="size-3.5 text-amber-400" />
                          1. Exact Location + Legal Reassurance
                        </span>
                        <span className="font-mono text-[11px] text-emerald-400">
                          Verified
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                        WhatsApp chat opened from kilometre stone (works via SMS with no
                        data). Bystander assured of Good Samaritan protection.
                      </p>
                    </div>

                    <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-3.5">
                      <div className="flex items-center justify-between text-xs text-slate-400">
                        <span className="flex items-center gap-1.5 font-medium text-slate-200">
                          <Activity className="size-3.5 text-red-400" />
                          2. One-Tap Triage → Trauma Level
                        </span>
                        <span className="font-mono text-[11px] text-red-400">
                          CT + Surgeon
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-slate-400">
                        Head injury + heavy bleeding selected. Nearest clinic skipped (no
                        working CT this shift).
                      </p>
                    </div>

                    <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/30 p-3.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-1.5 font-semibold text-emerald-300">
                          <Hospital className="size-3.5" />
                          3. Matched PM-RAHAT Trauma Hospital
                        </span>
                        <span className="font-mono text-[11px] text-emerald-300">
                          Cashless ₹1.5L
                        </span>
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5 font-mono text-[10px] text-emerald-200">
                        <span className="rounded bg-emerald-500/20 px-2 py-0.5">
                          CT Active
                        </span>
                        <span className="rounded bg-emerald-500/20 px-2 py-0.5">
                          Neuro On-Call
                        </span>
                        <span className="rounded bg-emerald-500/20 px-2 py-0.5">
                          ICU Bed Ready
                        </span>
                        <span className="rounded bg-emerald-500/20 px-2 py-0.5">
                          2 Helpers &lt; 2 km
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-3 text-[11px] text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <FileCheck2 className="size-3.5 text-amber-400" />
                      Auto-filled ₹25,000 Rah-Veer evidence pack
                    </span>
                    <span className="font-mono text-slate-500">108 Final Call</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Crisis Metrics Strip */}
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CRISIS_STATS.map((stat) => (
                <Card
                  key={stat.label}
                  className="border-stone-200 bg-stone-50/70 shadow-none"
                >
                  <CardContent className="p-5">
                    <p className="font-mono text-3xl font-extrabold tracking-tight text-slate-950">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {stat.label}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {stat.detail}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Problem & Stakeholders */}
        <section id="problem" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-red-700">
                The Golden-Hour Gap
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-slate-950">
                Why rural highway crashes turn fatal after the impact
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                On India&apos;s rural National Highways, crash victims are routinely rushed
                to the <strong>nearest</strong> hospital — not the nearest one with a working
                CT scanner, an on-call surgeon, and blood. They are then referred onward
                while the golden hour runs out.
              </p>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                Meanwhile, bystanders who want to help often cannot describe exactly where
                they are on a dark highway and fear legal trouble. Even though India&apos;s{" "}
                <strong>Rah-Veer</strong> scheme offers ₹25,000 to Good Samaritans, an RTI
                reply showed only <strong>217 people</strong> received it across four years.
              </p>
              <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-4 text-xs leading-relaxed text-amber-950">
                <strong className="font-semibold">Who gets hurt most:</strong> Two-wheeler
                riders (46.2%) and pedestrians (20.6%) account for two-thirds of road deaths;
                people aged 18–45 make up 66.1%.
              </div>
            </div>

            <div className="space-y-4 lg:col-span-7">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                  Who uses Rahagir &amp; what they do
                </h3>
                <span className="flex items-center gap-1.5 text-xs text-slate-500">
                  <Users className="size-3.5" />5 connected roles
                </span>
              </div>
              <div className="grid gap-3.5 sm:grid-cols-2">
                {STAKEHOLDERS.map((item, idx) => (
                  <Card
                    key={item.role}
                    className={cn(
                      "border-stone-200 bg-white shadow-xs",
                      idx === STAKEHOLDERS.length - 1 && "sm:col-span-2"
                    )}
                  >
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between gap-2">
                        <CardTitle className="text-sm font-bold text-slate-950">
                          {item.role}
                        </CardTitle>
                        <Badge
                          variant="secondary"
                          className="bg-stone-100 text-[11px] font-medium text-slate-700"
                        >
                          {item.tag}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <p className="text-xs leading-relaxed text-slate-600">
                        {item.action}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Separator className="bg-stone-200" />

        {/* 5-Part Proposed Solution */}
        <section id="system" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-700">
              Proposed Solution
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-950">
              Five integrated parts, one for every stage of a journey
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              The <strong className="text-slate-900">Emergency Core (Parts 04 &amp; 05)</strong>{" "}
              is what saves lives after a crash. The{" "}
              <strong className="text-slate-900">Daily Layer (Parts 01–03)</strong> keeps
              riders actively using the app every day — so trained helpers and fresh hazard
              data already exist on the highway when a crash happens.
            </p>
          </div>

          <div className="mt-8">
            <SystemJourneyTabs />
          </div>

          {/* Unified Points System & Technology Strip */}
          <div className="mt-8 grid gap-5 lg:grid-cols-12">
            <Card className="border-amber-200/80 bg-amber-50/50 shadow-none lg:col-span-7">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2 text-amber-900">
                  <Award className="size-4" />
                  <CardTitle className="text-base font-bold">
                    One verified points system links everything
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="text-sm leading-relaxed text-slate-700">
                Safe trips, verified hazard reports, confirmed repairs, completed first-aid
                training, and — worth the most — helping at a crash all feed a single
                reward system with badges, district/college leaderboards, and fleet
                challenges.{" "}
                <strong className="text-slate-900">
                  Anti-gaming by design:
                </strong>{" "}
                no points for tapping while moving, reports require two users or AI
                confirmation, and repair points unlock only after a citizen after-photo.
              </CardContent>
            </Card>

            <Card className="border-stone-200 bg-white shadow-none lg:col-span-5">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2 text-slate-900">
                  <Smartphone className="size-4 text-slate-600" />
                  <CardTitle className="text-base font-bold">
                    Built for rural highway realities
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-1.5">
                  {TECH_STACK.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="border-stone-200 bg-stone-50 font-mono text-[11px] font-medium text-slate-700"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Dark Night-Case Section: NH-9 Pilot Corridor & 5,000-Crash Simulation */}
        <section
          id="pilot"
          className="border-y border-slate-800 bg-slate-950 text-white"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-medium text-amber-300">
                  <Moon className="size-3.5" />
                  Night is the design case
                </div>
                <h2 className="text-3xl font-bold tracking-tight text-white">
                  Pilot Corridor: 160 km of NH-9
                </h2>
                <p className="text-sm leading-relaxed text-slate-300">
                  <strong>Delhi – Ghaziabad – Hapur – Moradabad (Uttar Pradesh)</strong>:
                  about 160 km of mixed urban and rural National Highway where night brings
                  fewer bystanders, fog, patchy mobile data, and thinner hospital staffing.
                </p>

                <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/70 p-4">
                  <div className="flex items-start gap-3">
                    <Route className="mt-0.5 size-4 shrink-0 text-amber-400" />
                    <div>
                      <p className="text-xs font-semibold text-white">
                        330 Kilometre-Stone Code Plates
                      </p>
                      <p className="text-xs text-slate-400">
                        Retroreflective QR + SMS plates fixed by NHAI / state PWD along NH-9.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CloudFog className="mt-0.5 size-4 shrink-0 text-amber-400" />
                    <div>
                      <p className="text-xs font-semibold text-white">
                        Hardest Conditions Fallback
                      </p>
                      <p className="text-xs text-slate-400">
                        Night, rain, and fog weaken photo checks and data — so SMS codes,
                        voice-only alerts, and 108 dispatcher fallback are first-class.
                        Pilot results will be reported separately for night and day.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-amber-400" />
                    <div>
                      <p className="text-xs font-semibold text-white">
                        Next Field Validation Step
                      </p>
                      <p className="text-xs text-slate-400">
                        Field observation is not yet done: before the final pitch, the team
                        plans to visit 5 NH-9 hospitals to audit referrals and survey 50
                        delivery riders on daily features.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 sm:p-6">
                  <SimulationExplorer />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Novelty Comparison Table */}
        <section id="novelty" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-700">
              What Makes Rahagir Novel
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-950">
              Beyond crash detection: solving where the victim goes and who is there to help
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Most crash-response ideas stop at detecting impact. Rahagir closes the two
              gaps that follow — and ties everyday good behaviour directly to the helper
              network and contractor accountability needed to save lives.
            </p>
          </div>

          <div className="mt-8 overflow-hidden rounded-xl border border-stone-200 bg-white shadow-xs">
            <Table>
              <TableHeader className="bg-stone-100/80">
                <TableRow className="border-stone-200 hover:bg-stone-100/80">
                  <TableHead className="w-[180px] font-semibold text-slate-900">
                    Need
                  </TableHead>
                  <TableHead className="font-semibold text-slate-700">
                    What exists today
                  </TableHead>
                  <TableHead className="font-semibold text-emerald-900">
                    What Rahagir adds
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {NOVELTY_ROWS.map((row) => (
                  <TableRow key={row.need} className="border-stone-200">
                    <TableCell className="align-top font-semibold text-slate-950">
                      {row.need}
                    </TableCell>
                    <TableCell className="align-top text-sm leading-relaxed text-slate-600 whitespace-normal">
                      {row.today}
                    </TableCell>
                    <TableCell className="align-top text-sm font-medium leading-relaxed text-slate-900 whitespace-normal">
                      <span className="inline-flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                        <span>{row.rahagir}</span>
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </section>

        <Separator className="bg-stone-200" />

        {/* Impact Targets, Feasibility Budget & Risks */}
        <section id="impact" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="space-y-14">
            {/* 6-Month Pilot Targets */}
            <div>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="max-w-2xl space-y-2">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700">
                    Road Safety Impact
                  </p>
                  <h2 className="text-3xl font-bold tracking-tight text-slate-950">
                    6-Month Pilot Targets (Hypotheses to Test)
                  </h2>
                </div>
                <Badge
                  variant="outline"
                  className="border-amber-300 bg-amber-50 text-amber-950"
                >
                  <AlertCircle className="mr-1 size-3.5" />
                  Pilot hypotheses — no field results yet
                </Badge>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {PILOT_METRICS.map((item) => (
                  <Card
                    key={item.metric}
                    className="border-stone-200 bg-white shadow-xs"
                  >
                    <CardHeader className="pb-2">
                      <p className="font-mono text-lg font-bold text-emerald-700">
                        {item.target}
                      </p>
                      <CardTitle className="text-sm font-semibold leading-snug text-slate-950">
                        {item.metric}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <p className="flex items-center gap-1.5 text-xs text-slate-500">
                        <Clock className="size-3.5 shrink-0" />
                        Measured via: {item.measurement}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <p className="mt-4 text-xs text-slate-500">
                Baselines for response time and secondary transfers will be collected from
                corridor hospitals and e-DAR in Month 1, before Rahagir goes live.
              </p>
            </div>

            {/* Deployment, Budget & Risk Mitigation */}
            <div className="grid gap-8 lg:grid-cols-12">
              {/* Budget Card */}
              <Card className="border-stone-200 bg-white shadow-xs lg:col-span-7">
                <CardHeader>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Feasibility &amp; Cost Estimate
                      </p>
                      <CardTitle className="mt-1 text-xl font-bold text-slate-950">
                        6-Month NH-9 Pilot Budget (~160 km)
                      </CardTitle>
                    </div>
                    <div className="rounded-lg bg-slate-950 px-3.5 py-2 text-right text-white">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-amber-400">
                        Estimated Total
                      </p>
                      <p className="font-mono text-lg font-bold">≈ ₹9,12,500</p>
                    </div>
                  </div>
                  <CardDescription>
                    Deployed with the District Road Safety Committee, 108 ambulance service,
                    NHAI/PWD, PM-RAHAT hospitals, and insurer/fleet reward sponsors.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="overflow-hidden rounded-lg border border-stone-200">
                    <Table>
                      <TableHeader className="bg-stone-50">
                        <TableRow className="border-stone-200">
                          <TableHead className="text-xs font-semibold text-slate-700">
                            Item
                          </TableHead>
                          <TableHead className="text-xs font-semibold text-slate-700">
                            Basis
                          </TableHead>
                          <TableHead className="text-right text-xs font-semibold text-slate-700">
                            Cost (₹)
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {BUDGET_ITEMS.map((b) => (
                          <TableRow key={b.item} className="border-stone-200">
                            <TableCell className="text-xs font-medium text-slate-900 whitespace-normal">
                              {b.item}
                            </TableCell>
                            <TableCell className="text-xs text-slate-600 whitespace-normal">
                              {b.basis}
                            </TableCell>
                            <TableCell className="text-right font-mono text-xs font-semibold text-slate-900">
                              {b.cost}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-500">
                    Cost figures are the team&apos;s estimates, not vendor quotes. After the
                    pilot, running costs drop to hosting, messaging, and one coordinator per
                    district; software scales by corridor.
                  </p>
                </CardContent>
              </Card>

              {/* Risk Mitigation Accordion */}
              <Card className="border-stone-200 bg-white shadow-xs lg:col-span-5">
                <CardHeader>
                  <div className="flex items-center gap-2 text-slate-900">
                    <Shield className="size-4 text-amber-600" />
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Risk Handling
                    </p>
                  </div>
                  <CardTitle className="text-xl font-bold text-slate-950">
                    How Rahagir handles failure modes
                  </CardTitle>
                  <CardDescription>
                    Designed for real-world friction: stale updates, noisy triage, rider
                    distraction, and privacy.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <RiskAccordion />
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Policy & Evidence Grounding */}
        <section className="border-t border-stone-200 bg-stone-100/70">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Policy &amp; Evidence Grounding
                </p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-950">
                  Built on existing Indian road safety institutions
                </h2>
              </div>
              <span className="flex items-center gap-1.5 text-xs text-slate-500">
                <MessageSquare className="size-3.5" />
                Current stage: Working prototype · 12 passing tests
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {POLICY_ANCHORS.map((anchor) => (
                <div
                  key={anchor.title}
                  className="rounded-xl border border-stone-200 bg-white p-4"
                >
                  <h3 className="text-sm font-bold text-slate-950">{anchor.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {anchor.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-stone-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="font-bold text-slate-950">Rahagir (राहगीर)</span>
            <span>·</span>
            <span>Road Safety Innovation Challenge &amp; Hackathon 2027</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Theme 3: Emergency Care that Saves Crash Victims</span>
            <span className="hidden sm:inline">·</span>
            <span className="font-mono text-slate-400">NH-9 Pilot Concept</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
