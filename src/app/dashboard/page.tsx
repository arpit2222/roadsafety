import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";

export const metadata: Metadata = {
  title: "NH-9 Live Command Dashboard · Rahagir (राहगीर)",
  description:
    "End-to-end Rahagir NH-9 corridor dashboard: SahiBed 108 crash dispatch, live PM-RAHAT hospital duty desk, Report & Fix DLP tracker, and Rah-Veer helper network backed by Supabase.",
};

export default function DashboardPage() {
  return <DashboardShell />;
}
