"use client";

import React, { useEffect, useState } from "react";
import { Download, Mail, Search, Trash2 } from "lucide-react";
import type { LeadRecord, LeadStatus, NewsletterSubscriber } from "@/types/cms";
import {
  AdminCard,
  ConfirmDialog,
  inputCls,
  textareaCls,
} from "@/components/admin/AdminPrimitives";

const STATUSES: LeadStatus[] = [
  "New",
  "Contacted",
  "Qualified",
  "Closed",
  "Not Interested",
];

export function CrmAndNewsletterModule({
  mode,
  notify,
}: {
  mode: "leads" | "newsletter";
  notify: (type: "success" | "error", text: string) => void;
}) {
  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [statusFilter, setStatusFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedLead, setSelectedLead] = useState<LeadRecord | null>(null);
  const [notesDraft, setNotesDraft] = useState("");
  const [delLead, setDelLead] = useState<LeadRecord | null>(null);

  const [subscribers, setSubscribers] = useState<NewsletterSubscriber[]>([]);
  const [subSearch, setSubSearch] = useState("");
  const [delSub, setDelSub] = useState<NewsletterSubscriber | null>(null);

  async function loadLeads() {
    const params = new URLSearchParams();
    if (statusFilter !== "All") params.set("status", statusFilter);
    if (search.trim()) params.set("search", search.trim());
    const res = await fetch(`/api/leads?${params.toString()}`);
    if (res.ok) setLeads((await res.json()).leads || []);
  }

  async function loadSubscribers() {
    const res = await fetch("/api/newsletter");
    if (res.ok) setSubscribers((await res.json()).subscribers || []);
  }

  useEffect(() => {
    if (mode === "leads") loadLeads();
    else loadSubscribers();
  }, [mode, statusFilter, search]);

  async function updateLeadStatus(id: string, status: LeadStatus) {
    const res = await fetch(`/api/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      notify("success", `Lead marked as ${status}.`);
      loadLeads();
      if (selectedLead?.id === id) {
        setSelectedLead({ ...selectedLead, status });
      }
    }
  }

  async function saveNotes() {
    if (!selectedLead) return;
    const res = await fetch(`/api/leads/${selectedLead.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ internalNotes: notesDraft }),
    });
    if (res.ok) {
      notify("success", "Internal notes saved.");
      loadLeads();
    }
  }

  if (mode === "leads") {
    return (
      <div className="space-y-6">
        <AdminCard
          title="Leads CRM"
          description="Every modal popup, strategy request, and contact form submission lands here automatically."
          actions={
            <a
              href="/api/leads/export"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 text-xs font-medium text-white hover:border-ns-accent"
            >
              <Download className="h-3.5 w-3.5 text-ns-accent" />
              <span>Export CSV</span>
            </a>
          }
        >
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute top-3 left-3 h-4 w-4 text-zinc-500" />
              <input
                className={`${inputCls} pl-9`}
                placeholder="Search by name, email, phone, company..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {["All", ...STATUSES].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStatusFilter(s)}
                  className={`h-9 rounded-lg px-3 text-xs font-medium ${
                    statusFilter === s
                      ? "bg-ns-accent text-black"
                      : "border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {leads.length === 0 ? (
            <div className="rounded-xl border border-dashed border-zinc-800 py-12 text-center text-xs text-zinc-500">
              No enquiries match the current filter.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="space-y-2 lg:col-span-7">
                {leads.map((l) => (
                  <div
                    key={l.id}
                    onClick={() => {
                      setSelectedLead(l);
                      setNotesDraft(l.internalNotes || "");
                    }}
                    className={`cursor-pointer rounded-xl border p-4 text-xs transition ${
                      selectedLead?.id === l.id
                        ? "border-ns-accent bg-ns-accent/[0.06]"
                        : "border-zinc-800 bg-zinc-900/40 hover:border-zinc-700"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-semibold text-white">{l.name}</div>
                        <div className="mt-0.5 text-[11px] text-zinc-400">
                          {l.email} {l.phone ? `· ${l.phone}` : ""}
                        </div>
                      </div>
                      <span className="rounded-full border border-zinc-700 px-2.5 py-0.5 text-[10px] font-semibold text-ns-accent">
                        {l.status}
                      </span>
                    </div>
                    <div className="mt-2 flex items-center justify-between text-[11px] text-zinc-500">
                      <span>Source: {l.source}</span>
                      <span>{new Date(l.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="lg:col-span-5">
                {selectedLead ? (
                  <div className="sticky top-6 space-y-4 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 text-xs">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-base font-semibold text-white">
                          {selectedLead.name}
                        </h3>
                        <p className="text-zinc-400">{selectedLead.email}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setDelLead(selectedLead)}
                        className="rounded-lg border border-zinc-800 p-1.5 text-zinc-400 hover:text-red-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="space-y-1.5 border-y border-zinc-800 py-3 text-zinc-300">
                      <div>Phone: {selectedLead.phone || "—"}</div>
                      <div>Company: {selectedLead.company || "—"}</div>
                      <div>Interest: {selectedLead.serviceInterest || "—"}</div>
                      <div>Source: {selectedLead.source}</div>
                      {selectedLead.message && (
                        <p className="mt-2 rounded-lg bg-black/50 p-2.5 text-zinc-300">
                          {selectedLead.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="mb-1.5 block font-medium text-zinc-300">
                        Pipeline Status
                      </label>
                      <select
                        className={inputCls}
                        value={selectedLead.status}
                        onChange={(e) =>
                          updateLeadStatus(
                            selectedLead.id,
                            e.target.value as LeadStatus
                          )
                        }
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 block font-medium text-zinc-300">
                        Internal Team Notes
                      </label>
                      <textarea
                        rows={3}
                        className={textareaCls}
                        value={notesDraft}
                        onChange={(e) => setNotesDraft(e.target.value)}
                        placeholder="Follow-up call notes, budget range..."
                      />
                      <button
                        type="button"
                        onClick={saveNotes}
                        className="mt-2 h-9 rounded-lg bg-ns-accent px-4 text-xs font-semibold text-black hover:bg-white"
                      >
                        Save Notes
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-2xl border border-dashed border-zinc-800 p-8 text-center text-xs text-zinc-500">
                    Select any lead on the left to inspect details, update status,
                    or add internal notes.
                  </div>
                )}
              </div>
            </div>
          )}
        </AdminCard>

        <ConfirmDialog
          open={Boolean(delLead)}
          title="Delete Lead"
          message={`Permanently delete enquiry from ${delLead?.name}?`}
          onConfirm={async () => {
            if (!delLead) return;
            await fetch(`/api/leads/${delLead.id}`, { method: "DELETE" });
            setDelLead(null);
            setSelectedLead(null);
            notify("success", "Lead deleted.");
            loadLeads();
          }}
          onCancel={() => setDelLead(null)}
        />
      </div>
    );
  }

  // Newsletter Mode
  const filteredSubscribers = subscribers.filter(
    (s) =>
      !subSearch.trim() ||
      s.email.toLowerCase().includes(subSearch.trim().toLowerCase()) ||
      s.source.toLowerCase().includes(subSearch.trim().toLowerCase())
  );

  return (
    <div className="space-y-6">
      <AdminCard
        title="Newsletter Subscribers"
        description="Manage email subscribers collected from your footer signup box."
        actions={
          <a
            href="/api/newsletter?format=csv"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 text-xs font-medium text-white hover:border-ns-accent"
          >
            <Download className="h-3.5 w-3.5 text-ns-accent" /> Export CSV
          </a>
        }
      >
        <div className="relative mb-4 max-w-sm">
          <Search className="absolute top-2.5 left-3 h-4 w-4 text-zinc-500" />
          <input
            className={`${inputCls} h-9 pl-9`}
            placeholder="Search subscribers by email or source..."
            value={subSearch}
            onChange={(e) => setSubSearch(e.target.value)}
          />
        </div>
        {filteredSubscribers.length === 0 ? (
          <div className="rounded-xl border border-dashed border-zinc-800 py-12 text-center text-xs text-zinc-500">
            {subscribers.length === 0 ? "No newsletter subscribers yet." : "No matching subscribers found."}
          </div>
        ) : (
          <div className="space-y-2">
            {filteredSubscribers.map((s) => (
              <div
                key={s.id}
                className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-3 text-xs"
              >
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-ns-accent" />
                  <div>
                    <div className="font-semibold text-white">{s.email}</div>
                    <div className="text-[11px] text-zinc-500">
                      Source: {s.source} · {new Date(s.createdAt).toLocaleString()}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setDelSub(s)}
                  className="rounded-lg border border-zinc-800 p-1.5 text-zinc-400 hover:text-red-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </AdminCard>

      <ConfirmDialog
        open={Boolean(delSub)}
        title="Remove Subscriber"
        message={`Remove ${delSub?.email} from your newsletter list?`}
        onConfirm={async () => {
          if (!delSub) return;
          await fetch(`/api/newsletter?id=${delSub.id}`, { method: "DELETE" });
          setDelSub(null);
          notify("success", "Subscriber removed.");
          loadSubscribers();
        }}
        onCancel={() => setDelSub(null)}
      />
    </div>
  );
}
