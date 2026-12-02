"use client";

import React, { useEffect, useState } from "react";
import {
  Briefcase,
  CheckCircle2,
  ExternalLink,
  Inbox,
  Layers,
  Mail,
  RefreshCw,
  Users,
} from "lucide-react";
import type { DashboardOverview } from "@/types/cms";
import { AdminCard } from "@/components/admin/AdminPrimitives";

export function OverviewModule({
  onNavigate,
}: {
  onNavigate: (tab: string) => void;
}) {
  const [overview, setOverview] = useState<DashboardOverview | null>(null);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/admin/overview");
    if (res.ok) {
      const data = await res.json();
      setOverview(data.overview);
    }
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  if (loading || !overview) {
    return (
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="h-28 animate-pulse rounded-2xl border border-zinc-800 bg-zinc-900/50"
          />
        ))}
      </div>
    );
  }

  const kpis = [
    {
      label: "Total Website Leads",
      value: overview.totalLeads,
      accent: "text-white",
      tab: "leads",
      icon: Inbox,
    },
    {
      label: "New Enquiries",
      value: overview.newLeads,
      accent: "text-ns-accent",
      tab: "leads",
      icon: Inbox,
    },
    {
      label: "Contacted Leads",
      value: overview.contactedLeads,
      accent: "text-amber-400",
      tab: "leads",
      icon: Inbox,
    },
    {
      label: "Closed Leads",
      value: overview.closedLeads,
      accent: "text-emerald-400",
      tab: "leads",
      icon: CheckCircle2,
    },
    {
      label: "Newsletter Subscribers",
      value: overview.newsletterSubscribers,
      accent: "text-white",
      tab: "newsletter",
      icon: Mail,
    },
    {
      label: "Published Services",
      value: `${overview.publishedServices} / ${overview.totalServices}`,
      accent: "text-white",
      tab: "services",
      icon: Layers,
    },
    {
      label: "Portfolio Projects",
      value: `${overview.publishedProjects} / ${overview.totalProjects}`,
      accent: "text-white",
      tab: "portfolio",
      icon: Briefcase,
    },
    {
      label: "Team Members",
      value: overview.teamMembersCount,
      accent: "text-white",
      tab: "team",
      icon: Users,
    },
  ];

  const hasDrafts =
    overview.hasUnpublishedSiteConfig ||
    overview.hasUnpublishedPages.length > 0;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => {
          const Icon = k.icon;
          return (
            <button
              key={k.label}
              type="button"
              onClick={() => onNavigate(k.tab)}
              className="group rounded-2xl border border-zinc-800/90 bg-zinc-950 p-5 text-left transition hover:border-ns-accent/50"
            >
              <div className="flex items-center justify-between text-zinc-500">
                <span className="text-xs font-medium">{k.label}</span>
                <Icon className="h-4 w-4 group-hover:text-ns-accent" />
              </div>
              <div
                className={`font-mono-tabular mt-3 text-3xl font-bold ${k.accent}`}
              >
                {k.value}
              </div>
            </button>
          );
        })}
      </div>

      <AdminCard
        title="Website Content Status"
        description="Live status of your public NextStep website and pending CMS drafts."
        actions={
          <button
            type="button"
            onClick={load}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-zinc-800 px-3 text-xs text-zinc-300 hover:bg-zinc-900"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Refresh</span>
          </button>
        }
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-2 text-xs">
            <div className="flex items-center gap-2">
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  hasDrafts ? "bg-amber-400" : "bg-ns-accent"
                }`}
              />
              <span className="font-medium text-white">
                {hasDrafts
                  ? "Pending unpublished draft changes detected"
                  : "All pages & global brand settings are published live"}
              </span>
            </div>
            {overview.hasUnpublishedSiteConfig && (
              <p className="text-amber-300">
                • Global Brand / Website Settings has unpublished edits
              </p>
            )}
            {overview.hasUnpublishedPages.map((slug) => (
              <p key={slug} className="text-amber-300">
                • Page /{slug === "home" ? "" : slug} has unpublished edits
              </p>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            <a
              href="/?preview=1"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-700 px-3.5 text-xs font-medium text-zinc-200 hover:bg-zinc-800"
            >
              <span>Preview Draft Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-ns-accent px-3.5 text-xs font-semibold text-black hover:bg-white"
            >
              <span>Open Live Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </AdminCard>
    </div>
  );
}
