"use client";

import React, { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Plus, RefreshCw, Save, Trash2 } from "lucide-react";
import type {
  PricingBillingType,
  PricingPlan,
  TeamMember,
  TeamPageData,
} from "@/types/cms";
import {
  AdminCard,
  ConfirmDialog,
  Field,
  MediaPickerField,
  inputCls,
  textareaCls,
} from "@/components/admin/AdminPrimitives";

const PRICING_CATEGORIES: {
  key: "all" | "monthly" | "website" | "creative" | "videography";
  label: string;
}[] = [
  { key: "all", label: "All Categories" },
  { key: "monthly", label: "01 · Package Level" },
  { key: "website", label: "02 · Website Level" },
  { key: "creative", label: "03 · Creative Level" },
  { key: "videography", label: "04 · Videography Level" },
];

const BILLING_LABELS: Record<PricingBillingType, string> = {
  monthly: "01 Package",
  website: "02 Website",
  creative: "03 Creative",
  videography: "04 Videography",
  hourly: "Hourly",
  bundle: "Bundle",
};

export function TeamAndPricingModule({
  mode,
  notify,
}: {
  mode: "team" | "pricing";
  notify: (type: "success" | "error", text: string) => void;
}) {
  // Team state
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [teamPage, setTeamPage] = useState<TeamPageData | null>(null);
  const [editMember, setEditMember] = useState<(Omit<TeamMember, "id"> & { id?: string }) | null>(null);
  const [delMember, setDelMember] = useState<TeamMember | null>(null);

  // Pricing state
  const [plans, setPlans] = useState<PricingPlan[]>([]);
  const [pricingTab, setPricingTab] = useState<
    "all" | "monthly" | "website" | "creative" | "videography"
  >("all");
  const [editPlan, setEditPlan] = useState<(Omit<PricingPlan, "id"> & { id?: string }) | null>(null);
  const [delPlan, setDelPlan] = useState<PricingPlan | null>(null);
  const [syncConfirmOpen, setSyncConfirmOpen] = useState(false);

  async function loadTeam() {
    const [mRes, pRes] = await Promise.all([
      fetch("/api/admin/team"),
      fetch("/api/admin/pages/team"),
    ]);
    if (mRes.ok) setMembers((await mRes.json()).members || []);
    if (pRes.ok) setTeamPage((await pRes.json()).data || null);
  }

  async function loadPricing() {
    const res = await fetch("/api/admin/pricing");
    if (res.ok) setPlans((await res.json()).plans || []);
  }

  useEffect(() => {
    if (mode === "team") loadTeam();
    else loadPricing();
  }, [mode]);

  async function saveTeamPage() {
    if (!teamPage) return;
    const res = await fetch("/api/admin/pages/team", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: teamPage, publishNow: true }),
    });
    if (res.ok) notify("success", "Team & Hiring settings saved!");
    else notify("error", "Failed to save team page.");
  }

  async function saveMember(e: React.FormEvent) {
    e.preventDefault();
    if (!editMember) return;
    const res = await fetch("/api/admin/team", {
      method: editMember.id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: editMember }),
    });
    if (res.ok) {
      notify("success", "Team member saved!");
      setEditMember(null);
      loadTeam();
    } else notify("error", "Could not save team member.");
  }

  async function moveMember(idx: number, dir: -1 | 1) {
    const target = idx + dir;
    if (target < 0 || target >= members.length) return;
    const copy = [...members];
    const [item] = copy.splice(idx, 1);
    copy.splice(target, 0, item);
    setMembers(copy);
    await fetch("/api/admin/team", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind: "reorder",
        items: copy.map((m, i) => ({ id: m.id, sortOrder: i + 1 })),
      }),
    });
    notify("success", "Display order updated.");
  }

  async function savePlan(e: React.FormEvent) {
    e.preventDefault();
    if (!editPlan) return;
    const res = await fetch("/api/admin/pricing", {
      method: editPlan.id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: editPlan }),
    });
    if (res.ok) {
      notify("success", "Pricing plan saved!");
      setEditPlan(null);
      loadPricing();
    } else notify("error", "Could not save pricing plan.");
  }

  async function syncCatalogueDefaults() {
    const res = await fetch("/api/admin/pricing", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "sync" }),
    });
    setSyncConfirmOpen(false);
    if (res.ok) {
      notify("success", "Synced pricing catalogue to latest 4-section schedule!");
      loadPricing();
    } else {
      notify("error", "Could not sync catalogue.");
    }
  }

  if (mode === "team") {
    return (
      <div className="space-y-6">
        {teamPage && (
          <AdminCard
            title="Team Hero & Hiring Card"
            actions={
              <button
                type="button"
                onClick={saveTeamPage}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-ns-accent px-3.5 text-xs font-semibold text-black hover:bg-white"
              >
                <Save className="h-3.5 w-3.5" /> Save Page Settings
              </button>
            }
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Hero Wordmark">
                <input
                  className={inputCls}
                  value={teamPage.heroWordmark}
                  onChange={(e) => setTeamPage({ ...teamPage, heroWordmark: e.target.value })}
                />
              </Field>
              <Field label="Hero Card Title">
                <input
                  className={inputCls}
                  value={teamPage.heroTitle}
                  onChange={(e) => setTeamPage({ ...teamPage, heroTitle: e.target.value })}
                />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Hero Subtitle">
                  <textarea
                    rows={2}
                    className={textareaCls}
                    value={teamPage.heroSubtitle}
                    onChange={(e) => setTeamPage({ ...teamPage, heroSubtitle: e.target.value })}
                  />
                </Field>
              </div>
              <Field label="Founders Section Heading">
                <input
                  className={inputCls}
                  value={teamPage.foundersHeading}
                  onChange={(e) => setTeamPage({ ...teamPage, foundersHeading: e.target.value })}
                />
              </Field>
              <Field label="Founders Section Subtitle">
                <input
                  className={inputCls}
                  value={teamPage.foundersSubtitle}
                  onChange={(e) => setTeamPage({ ...teamPage, foundersSubtitle: e.target.value })}
                />
              </Field>
              <Field label="Team Grid Heading">
                <input
                  className={inputCls}
                  value={teamPage.teamHeading}
                  onChange={(e) => setTeamPage({ ...teamPage, teamHeading: e.target.value })}
                />
              </Field>
              <Field label="Team Grid Subtitle">
                <input
                  className={inputCls}
                  value={teamPage.teamSubtitle}
                  onChange={(e) => setTeamPage({ ...teamPage, teamSubtitle: e.target.value })}
                />
              </Field>
              <Field label="Hiring Card Status">
                <label className="flex h-10 items-center gap-2 text-xs text-white">
                  <input
                    type="checkbox"
                    checked={teamPage.hiringCard.enabled}
                    onChange={(e) =>
                      setTeamPage({
                        ...teamPage,
                        hiringCard: { ...teamPage.hiringCard, enabled: e.target.checked },
                      })
                    }
                    className="accent-ns-accent"
                  />
                  Show &ldquo;We&apos;re hiring&rdquo; capsule card
                </label>
              </Field>
              <Field label="Hiring Card Title">
                <input
                  className={inputCls}
                  value={teamPage.hiringCard.title}
                  onChange={(e) =>
                    setTeamPage({
                      ...teamPage,
                      hiringCard: { ...teamPage.hiringCard, title: e.target.value },
                    })
                  }
                />
              </Field>
              <Field label="Hiring Card Subtitle">
                <input
                  className={inputCls}
                  value={teamPage.hiringCard.subtitle}
                  onChange={(e) =>
                    setTeamPage({
                      ...teamPage,
                      hiringCard: { ...teamPage.hiringCard, subtitle: e.target.value },
                    })
                  }
                />
              </Field>
              <Field label="Hiring CTA Label & Link">
                <div className="grid grid-cols-2 gap-2">
                  <input
                    className={inputCls}
                    placeholder="Apply"
                    value={teamPage.hiringCard.ctaLabel}
                    onChange={(e) =>
                      setTeamPage({
                        ...teamPage,
                        hiringCard: { ...teamPage.hiringCard, ctaLabel: e.target.value },
                      })
                    }
                  />
                  <input
                    className={inputCls}
                    placeholder="/contact"
                    value={teamPage.hiringCard.ctaHref}
                    onChange={(e) =>
                      setTeamPage({
                        ...teamPage,
                        hiringCard: { ...teamPage.hiringCard, ctaHref: e.target.value },
                      })
                    }
                  />
                </div>
              </Field>
            </div>
          </AdminCard>
        )}

        {editMember ? (
          <AdminCard
            title={editMember.id ? `Edit ${editMember.name}` : "Add Team Member"}
            actions={
              <button
                type="button"
                onClick={() => setEditMember(null)}
                className="h-9 rounded-lg border border-zinc-700 px-3 text-xs text-zinc-300"
              >
                Back to list
              </button>
            }
          >
            <form onSubmit={saveMember} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Name *">
                  <input
                    required
                    className={inputCls}
                    value={editMember.name}
                    onChange={(e) => setEditMember({ ...editMember, name: e.target.value })}
                  />
                </Field>
                <Field label="Role / Title *">
                  <input
                    required
                    className={inputCls}
                    value={editMember.role}
                    onChange={(e) => setEditMember({ ...editMember, role: e.target.value })}
                  />
                </Field>
                <Field label="Hover Sticker Text">
                  <input
                    className={inputCls}
                    placeholder="e.g. Zero layout shift"
                    value={editMember.hoverSticker}
                    onChange={(e) => setEditMember({ ...editMember, hoverSticker: e.target.value })}
                  />
                </Field>
                <Field label="Role Type & Status">
                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-1.5 text-xs text-white">
                      <input
                        type="checkbox"
                        checked={editMember.isFounder}
                        onChange={(e) => setEditMember({ ...editMember, isFounder: e.target.checked })}
                        className="accent-ns-accent"
                      />
                      Founder
                    </label>
                    <select
                      className={inputCls}
                      value={editMember.status}
                      onChange={(e) =>
                        setEditMember({ ...editMember, status: e.target.value as "published" | "draft" })
                      }
                    >
                      <option value="published">Published</option>
                      <option value="draft">Hidden (Draft)</option>
                    </select>
                  </div>
                </Field>
                <div className="sm:col-span-2">
                  <Field label="LinkedIn Profile URL (Optional)">
                    <input
                      className={inputCls}
                      placeholder="https://linkedin.com/in/..."
                      value={editMember.linkedinUrl || ""}
                      onChange={(e) => setEditMember({ ...editMember, linkedinUrl: e.target.value })}
                    />
                  </Field>
                </div>
                <div className="sm:col-span-2">
                  <MediaPickerField
                    label="Portrait Photo"
                    folder="team"
                    value={editMember.photoUrl || ""}
                    onChange={(url) => setEditMember({ ...editMember, photoUrl: url })}
                  />
                </div>
                <div className="sm:col-span-2">
                  <Field label="Short Bio">
                    <textarea
                      rows={2}
                      className={textareaCls}
                      value={editMember.bio}
                      onChange={(e) => setEditMember({ ...editMember, bio: e.target.value })}
                    />
                  </Field>
                </div>
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-ns-accent px-5 text-xs font-semibold text-black hover:bg-white"
                >
                  <Save className="h-3.5 w-3.5" /> Save Team Member
                </button>
              </div>
            </form>
          </AdminCard>
        ) : (
          <AdminCard
            title="Founders & Studio Team"
            actions={
              <button
                type="button"
                onClick={() =>
                  setEditMember({
                    name: "",
                    role: "",
                    bio: "",
                    hoverSticker: "",
                    photoUrl: "",
                    isFounder: false,
                    linkedinUrl: "",
                    status: "published",
                    sortOrder: members.length + 1,
                  })
                }
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-ns-accent px-3.5 text-xs font-semibold text-black hover:bg-white"
              >
                <Plus className="h-3.5 w-3.5" /> Add Member
              </button>
            }
          >
            <div className="space-y-2">
              {members.map((m, idx) => (
                <div
                  key={m.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-3 text-xs"
                >
                  <div className="flex items-center gap-3">
                    {m.photoUrl ? (
                      <img
                        src={m.photoUrl}
                        alt=""
                        className="h-10 w-10 rounded-full border border-zinc-800 object-cover"
                      />
                    ) : (
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-zinc-700 bg-black text-[11px] font-semibold text-ns-accent">
                        {m.name.slice(0, 2).toUpperCase()}
                      </span>
                    )}
                    <div>
                      <div className="flex items-center gap-2 font-semibold text-white">
                        <span>{m.name}</span>
                        {m.isFounder && (
                          <span className="rounded-full bg-ns-accent/20 px-2 py-0.5 text-[10px] text-ns-accent">
                            Founder
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-zinc-500">
                        {m.role} · Sticker: &ldquo;{m.hoverSticker}&rdquo;
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => moveMember(idx, -1)}
                      className="rounded-lg border border-zinc-800 p-1.5 text-zinc-400 hover:text-white"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveMember(idx, 1)}
                      className="rounded-lg border border-zinc-800 p-1.5 text-zinc-400 hover:text-white"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditMember(m)}
                      className="h-8 rounded-lg border border-zinc-700 px-3 text-white hover:border-ns-accent"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => setDelMember(m)}
                      className="rounded-lg border border-zinc-800 p-1.5 text-zinc-400 hover:text-red-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </AdminCard>
        )}

        <ConfirmDialog
          open={Boolean(delMember)}
          title="Remove Team Member"
          message={`Remove "${delMember?.name}" from the team page?`}
          onConfirm={async () => {
            if (!delMember) return;
            await fetch(`/api/admin/team?id=${delMember.id}`, { method: "DELETE" });
            setDelMember(null);
            notify("success", "Member removed.");
            loadTeam();
          }}
          onCancel={() => setDelMember(null)}
        />
      </div>
    );
  }

  // Pricing Mode
  const filteredPlans =
    pricingTab === "all"
      ? plans
      : plans.filter((p) => p.billingType === pricingTab);

  const defaultNewType: PricingBillingType =
    pricingTab === "all" ? "monthly" : pricingTab;

  return (
    <div className="space-y-6">
      {editPlan ? (
        <AdminCard
          title={editPlan.id ? `Edit: ${editPlan.name}` : "Create Pricing Item"}
          actions={
            <button
              type="button"
              onClick={() => setEditPlan(null)}
              className="h-9 rounded-lg border border-zinc-700 px-3 text-xs text-zinc-300"
            >
              Back to catalogue
            </button>
          }
        >
          <form onSubmit={savePlan} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Catalogue Section">
                <select
                  className={inputCls}
                  value={editPlan.billingType}
                  onChange={(e) => {
                    const nextType = e.target.value as PricingBillingType;
                    setEditPlan({
                      ...editPlan,
                      billingType: nextType,
                      features:
                        nextType === "videography" && editPlan.features.length < 3
                          ? [
                              "Entry Level | Per Video | ₹9,999/-",
                              "Mid Level | Per Video | ₹19,999/-",
                              "Top Level | Per Video | ₹39,999/-",
                            ]
                          : editPlan.features,
                    });
                  }}
                >
                  <option value="monthly">01 · Package Level (Startup / Growth / Brand)</option>
                  <option value="website">02 · Website Level</option>
                  <option value="creative">03 · Creative Level (Rate Card Item)</option>
                  <option value="videography">04 · Videography Level (Matrix Row)</option>
                </select>
              </Field>
              <Field label="Title / Service Name *">
                <input
                  required
                  className={inputCls}
                  value={editPlan.name}
                  onChange={(e) => setEditPlan({ ...editPlan, name: e.target.value })}
                />
              </Field>
              <Field label={editPlan.billingType === "videography" ? "Summary Range *" : "Price Label *"}>
                <input
                  required
                  className={inputCls}
                  placeholder="e.g. ₹18,000 or ₹1,500 to ₹2,500"
                  value={editPlan.priceLabel}
                  onChange={(e) => setEditPlan({ ...editPlan, priceLabel: e.target.value })}
                />
              </Field>
              <Field label="Unit / Suffix (Optional)">
                <input
                  className={inputCls}
                  placeholder="/- or per month or per item"
                  value={editPlan.pricePeriod}
                  onChange={(e) => setEditPlan({ ...editPlan, pricePeriod: e.target.value })}
                />
              </Field>
              <Field label="Badge Tag (Optional)">
                <input
                  className={inputCls}
                  placeholder="e.g. Most popular / Up to 5 Pages"
                  value={editPlan.badge}
                  onChange={(e) => setEditPlan({ ...editPlan, badge: e.target.value })}
                />
              </Field>
              <Field label="Sort Order & CTA">
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="number"
                    className={inputCls}
                    value={editPlan.sortOrder}
                    onChange={(e) =>
                      setEditPlan({ ...editPlan, sortOrder: Number(e.target.value) || 0 })
                    }
                  />
                  <input
                    className={inputCls}
                    placeholder="CTA Label"
                    value={editPlan.ctaLabel}
                    onChange={(e) => setEditPlan({ ...editPlan, ctaLabel: e.target.value })}
                  />
                  <input
                    className={inputCls}
                    placeholder="/contact"
                    value={editPlan.ctaHref}
                    onChange={(e) => setEditPlan({ ...editPlan, ctaHref: e.target.value })}
                  />
                </div>
              </Field>
              <div className="sm:col-span-2">
                <Field label="Subtitle & Billing Note">
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <input
                      className={inputCls}
                      placeholder="Short summary"
                      value={editPlan.subtitle}
                      onChange={(e) => setEditPlan({ ...editPlan, subtitle: e.target.value })}
                    />
                    <input
                      className={inputCls}
                      placeholder="Billing note"
                      value={editPlan.billingNote}
                      onChange={(e) => setEditPlan({ ...editPlan, billingNote: e.target.value })}
                    />
                  </div>
                </Field>
              </div>
              {editPlan.billingType === "videography" ? (
                <div className="sm:col-span-2">
                  <Field label="Videography Tiers (Format: Tier Name | Scope | Price)">
                    <div className="space-y-2">
                      {["Entry Level", "Mid Level", "Top Level"].map((tierTitle, tIdx) => {
                        const raw = editPlan.features[tIdx] || `${tierTitle} | Per Video | ₹0/-`;
                        const parts = raw.split("|").map((s) => s.trim());
                        const scopeVal = parts[1] || "";
                        const priceVal = parts[2] || "";
                        const updateTier = (newScope: string, newPrice: string) => {
                          const next = [...editPlan.features];
                          while (next.length < 3) next.push("");
                          next[tIdx] = `${tierTitle} | ${newScope} | ${newPrice}`;
                          setEditPlan({ ...editPlan, features: next });
                        };
                        return (
                          <div key={tierTitle} className="grid grid-cols-3 gap-2">
                            <input
                              disabled
                              value={tierTitle}
                              className={`${inputCls} opacity-70`}
                            />
                            <input
                              placeholder="Scope (e.g. 5 Photos)"
                              value={scopeVal}
                              onChange={(e) => updateTier(e.target.value, priceVal)}
                              className={inputCls}
                            />
                            <input
                              placeholder="Price (e.g. ₹9,999/-)"
                              value={priceVal}
                              onChange={(e) => updateTier(scopeVal, e.target.value)}
                              className={inputCls}
                            />
                          </div>
                        );
                      })}
                    </div>
                  </Field>
                </div>
              ) : (
                <div className="sm:col-span-2">
                  <Field label="Included Deliverables / Features (one per line)">
                    <textarea
                      rows={5}
                      className={textareaCls}
                      value={editPlan.features.join("\n")}
                      onChange={(e) =>
                        setEditPlan({
                          ...editPlan,
                          features: e.target.value.split("\n").map((s) => s.trim()).filter(Boolean),
                        })
                      }
                    />
                  </Field>
                </div>
              )}
              <div className="flex items-center gap-6 sm:col-span-2">
                <label className="flex items-center gap-2 text-xs text-white">
                  <input
                    type="checkbox"
                    checked={editPlan.isHighlighted}
                    onChange={(e) => setEditPlan({ ...editPlan, isHighlighted: e.target.checked })}
                    className="accent-ns-accent"
                  />
                  Highlight card with crimson glow
                </label>
                <label className="flex items-center gap-2 text-xs text-white">
                  <input
                    type="checkbox"
                    checked={editPlan.isVisible}
                    onChange={(e) => setEditPlan({ ...editPlan, isVisible: e.target.checked })}
                    className="accent-ns-accent"
                  />
                  Visible on public /pricing page
                </label>
              </div>
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-ns-accent px-5 text-xs font-semibold text-white hover:bg-white hover:text-black"
              >
                <Save className="h-3.5 w-3.5" /> Save Item
              </button>
            </div>
          </form>
        </AdminCard>
      ) : (
        <AdminCard
          title="Pricing Catalogue Management"
          actions={
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSyncConfirmOpen(true)}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3 text-xs font-medium text-zinc-200 hover:border-ns-accent"
              >
                <RefreshCw className="h-3.5 w-3.5" /> Sync Latest Catalogue
              </button>
              <button
                type="button"
                onClick={() =>
                  setEditPlan({
                    billingType: defaultNewType,
                    name: "",
                    subtitle: "",
                    priceLabel: "₹",
                    pricePeriod: defaultNewType === "monthly" ? "/-" : "",
                    billingNote: "",
                    badge: "",
                    ctaLabel: "Enquire",
                    ctaHref: "/contact",
                    features:
                      defaultNewType === "videography"
                        ? [
                            "Entry Level | Per Video | ₹9,999/-",
                            "Mid Level | Per Video | ₹19,999/-",
                            "Top Level | Per Video | ₹39,999/-",
                          ]
                        : ["Deliverable 1", "Deliverable 2"],
                    isHighlighted: false,
                    isVisible: true,
                    sortOrder: plans.length + 1,
                  })
                }
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-ns-accent px-3.5 text-xs font-semibold text-white hover:bg-white hover:text-black"
              >
                <Plus className="h-3.5 w-3.5" /> Add Item
              </button>
            </div>
          }
        >
          <div className="mb-4 flex flex-wrap gap-2">
            {PRICING_CATEGORIES.map((tab) => {
              const count =
                tab.key === "all"
                  ? plans.length
                  : plans.filter((p) => p.billingType === tab.key).length;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setPricingTab(tab.key)}
                  className={`h-8 rounded-lg border px-3 text-xs font-medium transition ${
                    pricingTab === tab.key
                      ? "border-ns-accent bg-ns-accent text-white"
                      : "border-zinc-800 bg-zinc-900/60 text-zinc-300 hover:border-zinc-600"
                  }`}
                >
                  {tab.label} ({count})
                </button>
              );
            })}
          </div>

          <div className="space-y-2">
            {filteredPlans.map((p) => (
              <div
                key={p.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-3 text-xs"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md border border-zinc-700 px-2 py-0.5 font-mono text-[10px] uppercase text-zinc-300">
                      {BILLING_LABELS[p.billingType] || p.billingType}
                    </span>
                    <span className="font-semibold text-white">{p.name}</span>
                    <span className="font-mono text-ns-accent">
                      {p.priceLabel} {p.pricePeriod}
                    </span>
                    {p.isHighlighted && (
                      <span className="rounded bg-ns-accent/20 px-2 py-0.5 text-[10px] font-semibold text-ns-accent">
                        Highlighted
                      </span>
                    )}
                    {!p.isVisible && (
                      <span className="rounded bg-zinc-800 px-2 py-0.5 text-[10px] text-zinc-400">
                        Hidden
                      </span>
                    )}
                  </div>
                  <div className="mt-0.5 truncate text-[11px] text-zinc-500">
                    {p.subtitle || p.features.slice(0, 3).join(" · ")}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditPlan(p)}
                    className="h-8 rounded-lg border border-zinc-700 px-3 text-white hover:border-ns-accent"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setDelPlan(p)}
                    className="rounded-lg border border-zinc-800 p-1.5 text-zinc-400 hover:text-red-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </AdminCard>
      )}

      <ConfirmDialog
        open={Boolean(delPlan)}
        title="Delete Pricing Item"
        message={`Delete "${delPlan?.name}" (${BILLING_LABELS[delPlan?.billingType || "monthly"]})?`}
        onConfirm={async () => {
          if (!delPlan) return;
          await fetch(`/api/admin/pricing?id=${delPlan.id}`, { method: "DELETE" });
          setDelPlan(null);
          notify("success", "Item deleted.");
          loadPricing();
        }}
        onCancel={() => setDelPlan(null)}
      />

      <ConfirmDialog
        open={syncConfirmOpen}
        title="Sync Latest 4-Section Catalogue"
        message="Replace all current pricing items with the latest 4-section schedule (Package, Website, Creative, Videography)?"
        onConfirm={syncCatalogueDefaults}
        onCancel={() => setSyncConfirmOpen(false)}
      />
    </div>
  );
}
