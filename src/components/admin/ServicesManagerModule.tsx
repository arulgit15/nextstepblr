"use client";

import React, { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Pencil, Plus, Save, Trash2, X } from "lucide-react";
import type { ServiceCategory, ServiceItem } from "@/types/cms";
import { slugify } from "@/lib/utils";
import {
  AdminCard,
  ConfirmDialog,
  Field,
  MediaPickerField,
  inputCls,
  textareaCls,
} from "@/components/admin/AdminPrimitives";

function emptyService(categoryId: string): Omit<ServiceItem, "id"> & { id?: string } {
  return {
    categoryId,
    slug: "",
    title: "",
    tagline: "",
    shortDescription: "",
    heroBadge: "NextStep Growth System",
    imageUrl: "",
    problemTitle: "The Problem",
    problemDescription: "",
    whatItIs: "",
    timelineExpectation: "",
    deliverables: [
      { number: "01", title: "Discovery & Audit", description: "" },
      { number: "02", title: "Strategy Blueprint", description: "" },
      { number: "03", title: "Core Execution", description: "" },
      { number: "04", title: "Conversion Optimisation", description: "" },
      { number: "05", title: "Tracking & Attribution", description: "" },
      { number: "06", title: "Monthly Scaling", description: "" },
    ],
    processSteps: [
      { step: "1", title: "Audit", description: "" },
      { step: "2", title: "Strategy", description: "" },
      { step: "3", title: "Build & Launch", description: "" },
      { step: "4", title: "Track & Scale", description: "" },
    ],
    monthlyMetrics: [
      { number: "01", label: "Traffic & Visibility", bars: [25, 38, 52, 68, 84, 94] },
      { number: "02", label: "Qualified Leads", bars: [20, 34, 48, 60, 78, 90] },
      { number: "03", label: "Conversion Rate", bars: [30, 42, 55, 66, 80, 92] },
      { number: "04", title: "", label: "Pipeline Velocity", bars: [24, 36, 50, 65, 82, 95] } as never,
    ].map((m) => ({ number: m.number, label: m.label, bars: m.bars })),
    industriesServed: ["B2B SaaS", "D2C Retail"],
    faqs: [{ question: "How quickly do we see impact?", answer: "Initial wins land within the first 2–4 weeks." }],
    seoTitle: "",
    seoDescription: "",
    isFeatured: false,
    status: "published",
    sortOrder: 99,
  };
}

export function ServicesManagerModule({
  notify,
}: {
  notify: (type: "success" | "error", text: string) => void;
}) {
  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [editing, setEditing] = useState<(Omit<ServiceItem, "id"> & { id?: string }) | null>(null);
  const [newCatName, setNewCatName] = useState("");
  const [editingCat, setEditingCat] = useState<ServiceCategory | null>(null);
  const [deleteCatTarget, setDeleteCatTarget] = useState<ServiceCategory | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ServiceItem | null>(null);

  async function load() {
    const res = await fetch("/api/admin/services");
    if (res.ok) {
      const data = await res.json();
      setCategories(data.categories || []);
      setServices(data.services || []);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleSaveService(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    const payload = {
      ...editing,
      slug: editing.slug || slugify(editing.title),
    };
    const res = await fetch("/api/admin/services", {
      method: editing.id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: payload }),
    });
    if (res.ok) {
      notify("success", "Service saved and updated!");
      setEditing(null);
      load();
    } else {
      notify("error", "Could not save service.");
    }
  }

  async function handleCreateCategory(e: React.FormEvent) {
    e.preventDefault();
    if (!newCatName.trim()) return;
    const res = await fetch("/api/admin/services", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind: "category",
        data: {
          slug: slugify(newCatName),
          name: newCatName.trim(),
          shortDescription: "Custom service discipline managed from CMS.",
          icon: "Sparkles",
          sortOrder: categories.length + 1,
          isPublished: true,
        },
      }),
    });
    if (res.ok) {
      setNewCatName("");
      notify("success", "Category created.");
      load();
    }
  }

  async function handleSaveCategory(e: React.FormEvent) {
    e.preventDefault();
    if (!editingCat || !editingCat.name.trim()) return;
    const res = await fetch("/api/admin/services", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind: "category",
        data: { ...editingCat, slug: editingCat.slug || slugify(editingCat.name) },
      }),
    });
    if (res.ok) {
      setEditingCat(null);
      notify("success", "Service category updated.");
      load();
    } else notify("error", "Failed to update category.");
  }

  async function confirmDeleteCategory() {
    if (!deleteCatTarget) return;
    const res = await fetch(`/api/admin/services?id=${deleteCatTarget.id}&kind=category`, {
      method: "DELETE",
    });
    setDeleteCatTarget(null);
    if (res.ok) {
      notify("success", "Category deleted.");
      load();
    } else notify("error", "Could not delete category.");
  }

  async function handleMove(idx: number, dir: -1 | 1) {
    const target = idx + dir;
    if (target < 0 || target >= services.length) return;
    const copy = [...services];
    const [item] = copy.splice(idx, 1);
    copy.splice(target, 0, item);
    const items = copy.map((s, i) => ({ id: s.id, sortOrder: i + 1 }));
    setServices(copy);
    await fetch("/api/admin/services", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "reorder", items }),
    });
    notify("success", "Service order updated.");
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    const res = await fetch(`/api/admin/services?id=${deleteTarget.id}`, {
      method: "DELETE",
    });
    setDeleteTarget(null);
    if (res.ok) {
      notify("success", "Service deleted.");
      load();
    }
  }

  return (
    <div className="space-y-6">
      {/* Categories Bar */}
      <AdminCard title="Service Categories" description="Organize services into groups shown in the Mega Menu and /services page.">
        <div className="mb-4 flex flex-wrap gap-2">
          {categories.map((c) => (
            <span
              key={c.id}
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-200"
            >
              <span>{c.name}</span>
              <button
                type="button"
                aria-label={`Edit category ${c.name}`}
                onClick={() => setEditingCat(c)}
                className="text-zinc-400 hover:text-ns-accent"
              >
                <Pencil className="h-3 w-3" />
              </button>
              <button
                type="button"
                aria-label={`Delete category ${c.name}`}
                onClick={() => setDeleteCatTarget(c)}
                className="text-zinc-400 hover:text-red-400"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
        {editingCat && (
          <form onSubmit={handleSaveCategory} className="mb-4 grid grid-cols-1 gap-2 rounded-xl border border-zinc-800 bg-zinc-900/40 p-3 sm:grid-cols-3">
            <input
              required
              className={inputCls}
              placeholder="Category name"
              value={editingCat.name}
              onChange={(e) => setEditingCat({ ...editingCat, name: e.target.value })}
            />
            <input
              className={inputCls}
              placeholder="Short description"
              value={editingCat.shortDescription}
              onChange={(e) => setEditingCat({ ...editingCat, shortDescription: e.target.value })}
            />
            <div className="flex gap-2">
              <button type="submit" className="h-10 rounded-lg bg-ns-accent px-3 text-xs font-semibold text-black hover:bg-white">
                Save
              </button>
              <button type="button" onClick={() => setEditingCat(null)} className="h-10 rounded-lg border border-zinc-700 px-3 text-xs text-zinc-300">
                Cancel
              </button>
            </div>
          </form>
        )}
        <form onSubmit={handleCreateCategory} className="flex max-w-md gap-2">
          <input
            className={inputCls}
            placeholder="New category name..."
            value={newCatName}
            onChange={(e) => setNewCatName(e.target.value)}
          />
          <button
            type="submit"
            className="inline-flex h-10 shrink-0 items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 text-xs font-medium text-white hover:border-ns-accent"
          >
            <Plus className="h-3.5 w-3.5" /> Add Category
          </button>
        </form>
      </AdminCard>

      {/* Services List or Form Editor */}
      {editing ? (
        <AdminCard
          title={editing.id ? `Edit Service: ${editing.title}` : "Create New Service"}
          actions={
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="h-9 rounded-lg border border-zinc-700 px-3 text-xs text-zinc-300 hover:bg-zinc-900"
            >
              Back to list
            </button>
          }
        >
          <form onSubmit={handleSaveService} className="space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Service Title *">
                <input
                  required
                  className={inputCls}
                  value={editing.title}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      title: e.target.value,
                      slug: editing.id ? editing.slug : slugify(e.target.value),
                    })
                  }
                />
              </Field>
              <Field label="URL Slug">
                <input
                  required
                  className={inputCls}
                  value={editing.slug}
                  onChange={(e) => setEditing({ ...editing, slug: slugify(e.target.value) })}
                />
              </Field>
              <Field label="Category">
                <select
                  className={inputCls}
                  value={editing.categoryId}
                  onChange={(e) => setEditing({ ...editing, categoryId: e.target.value })}
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Publish Status & Featured">
                <div className="flex items-center gap-3">
                  <select
                    className={inputCls}
                    value={editing.status}
                    onChange={(e) =>
                      setEditing({ ...editing, status: e.target.value as "published" | "draft" })
                    }
                  >
                    <option value="published">Published (Live)</option>
                    <option value="draft">Draft (Hidden)</option>
                  </select>
                  <label className="flex shrink-0 items-center gap-1.5 text-xs text-white">
                    <input
                      type="checkbox"
                      checked={editing.isFeatured}
                      onChange={(e) => setEditing({ ...editing, isFeatured: e.target.checked })}
                      className="accent-ns-accent"
                    />
                    Featured
                  </label>
                </div>
              </Field>
              <Field label="Hero Badge Label">
                <input
                  className={inputCls}
                  value={editing.heroBadge}
                  onChange={(e) => setEditing({ ...editing, heroBadge: e.target.value })}
                />
              </Field>
              <Field label="Industries Served (comma-separated)">
                <input
                  className={inputCls}
                  value={editing.industriesServed.join(", ")}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      industriesServed: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                    })
                  }
                />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Tagline (Hero Headline)">
                  <input
                    className={inputCls}
                    value={editing.tagline}
                    onChange={(e) => setEditing({ ...editing, tagline: e.target.value })}
                  />
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Field label="Short Description (Catalog Card)">
                  <textarea
                    rows={2}
                    className={textareaCls}
                    value={editing.shortDescription}
                    onChange={(e) => setEditing({ ...editing, shortDescription: e.target.value })}
                  />
                </Field>
              </div>
              <div className="sm:col-span-2">
                <MediaPickerField
                  label="Service Image"
                  folder="services"
                  value={editing.imageUrl || ""}
                  onChange={(url) => setEditing({ ...editing, imageUrl: url })}
                />
              </div>
              <div className="sm:col-span-2">
                <Field label="01 · The Problem">
                  <textarea
                    rows={2}
                    className={textareaCls}
                    value={editing.problemDescription}
                    onChange={(e) => setEditing({ ...editing, problemDescription: e.target.value })}
                  />
                </Field>
              </div>
              <Field label="02 · What It Is">
                <textarea
                  rows={3}
                  className={textareaCls}
                  value={editing.whatItIs}
                  onChange={(e) => setEditing({ ...editing, whatItIs: e.target.value })}
                />
              </Field>
              <Field label="03 · Expected Timeline">
                <textarea
                  rows={3}
                  className={textareaCls}
                  value={editing.timelineExpectation}
                  onChange={(e) => setEditing({ ...editing, timelineExpectation: e.target.value })}
                />
              </Field>
            </div>

            {/* Deliverables */}
            <div className="space-y-2 border-t border-zinc-800 pt-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white">Six Deliverables</span>
                <button
                  type="button"
                  onClick={() =>
                    setEditing({
                      ...editing,
                      deliverables: [
                        ...editing.deliverables,
                        { number: `0${editing.deliverables.length + 1}`, title: "Deliverable", description: "" },
                      ],
                    })
                  }
                  className="text-xs text-ns-accent"
                >
                  + Add deliverable
                </button>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {editing.deliverables.map((d, idx) => (
                  <div key={idx} className="space-y-1.5 rounded-xl border border-zinc-800 p-3">
                    <input
                      className={inputCls}
                      value={d.title}
                      onChange={(e) => {
                        const next = [...editing.deliverables];
                        next[idx] = { ...d, title: e.target.value };
                        setEditing({ ...editing, deliverables: next });
                      }}
                    />
                    <input
                      className={`${inputCls} text-zinc-400`}
                      placeholder="Description..."
                      value={d.description}
                      onChange={(e) => {
                        const next = [...editing.deliverables];
                        next[idx] = { ...d, description: e.target.value };
                        setEditing({ ...editing, deliverables: next });
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Process Steps & FAQs */}
            <div className="grid grid-cols-1 gap-4 border-t border-zinc-800 pt-4 sm:grid-cols-2">
              <div className="space-y-2">
                <span className="text-xs font-semibold text-white">4-Step Execution Process</span>
                {editing.processSteps.map((st, idx) => (
                  <div key={idx} className="grid grid-cols-3 gap-2">
                    <input
                      className={inputCls}
                      value={st.title}
                      onChange={(e) => {
                        const next = [...editing.processSteps];
                        next[idx] = { ...st, title: e.target.value };
                        setEditing({ ...editing, processSteps: next });
                      }}
                    />
                    <input
                      className={`${inputCls} col-span-2`}
                      value={st.description}
                      onChange={(e) => {
                        const next = [...editing.processSteps];
                        next[idx] = { ...st, description: e.target.value };
                        setEditing({ ...editing, processSteps: next });
                      }}
                    />
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white">Service FAQs</span>
                  <button
                    type="button"
                    onClick={() =>
                      setEditing({
                        ...editing,
                        faqs: [...editing.faqs, { question: "New question?", answer: "" }],
                      })
                    }
                    className="text-xs text-ns-accent"
                  >
                    + Add FAQ
                  </button>
                </div>
                {editing.faqs.map((faq, idx) => (
                  <div key={idx} className="space-y-1.5 rounded-xl border border-zinc-800 p-2.5">
                    <input
                      className={inputCls}
                      value={faq.question}
                      onChange={(e) => {
                        const next = [...editing.faqs];
                        next[idx] = { ...faq, question: e.target.value };
                        setEditing({ ...editing, faqs: next });
                      }}
                    />
                    <input
                      className={`${inputCls} text-zinc-400`}
                      value={faq.answer}
                      onChange={(e) => {
                        const next = [...editing.faqs];
                        next[idx] = { ...faq, answer: e.target.value };
                        setEditing({ ...editing, faqs: next });
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Monthly Growth Metric Cards */}
            <div className="space-y-2 border-t border-zinc-800 pt-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white">Monthly Growth Metrics (01–04 Sparklines)</span>
                <button
                  type="button"
                  onClick={() =>
                    setEditing({
                      ...editing,
                      monthlyMetrics: [
                        ...editing.monthlyMetrics,
                        { number: `0${editing.monthlyMetrics.length + 1}`, label: "New Metric", bars: [25, 40, 55, 70, 82, 95] },
                      ],
                    })
                  }
                  className="text-xs text-ns-accent"
                >
                  + Add metric
                </button>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {editing.monthlyMetrics.map((m, idx) => (
                  <div key={idx} className="grid grid-cols-12 gap-2 rounded-xl border border-zinc-800 p-2.5">
                    <input
                      className={`${inputCls} col-span-5`}
                      placeholder="Label"
                      value={m.label}
                      onChange={(e) => {
                        const next = [...editing.monthlyMetrics];
                        next[idx] = { ...m, label: e.target.value };
                        setEditing({ ...editing, monthlyMetrics: next });
                      }}
                    />
                    <input
                      className={`${inputCls} col-span-6`}
                      placeholder="Bars: 25,40,55,70,85,95"
                      value={m.bars.join(", ")}
                      onChange={(e) => {
                        const parsed = e.target.value
                          .split(",")
                          .map((v) => Math.max(5, Math.min(100, Number(v.trim()) || 50)));
                        const next = [...editing.monthlyMetrics];
                        next[idx] = { ...m, bars: parsed.length ? parsed : [30, 50, 70, 90] };
                        setEditing({ ...editing, monthlyMetrics: next });
                      }}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setEditing({ ...editing, monthlyMetrics: editing.monthlyMetrics.filter((_, i) => i !== idx) })
                      }
                      className="col-span-1 flex items-center justify-center rounded-lg border border-zinc-800 text-zinc-400 hover:text-red-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* SEO */}
            <div className="grid grid-cols-1 gap-4 border-t border-zinc-800 pt-4 sm:grid-cols-2">
              <Field label="SEO Title">
                <input
                  className={inputCls}
                  value={editing.seoTitle}
                  onChange={(e) => setEditing({ ...editing, seoTitle: e.target.value })}
                />
              </Field>
              <Field label="SEO Meta Description">
                <input
                  className={inputCls}
                  value={editing.seoDescription}
                  onChange={(e) => setEditing({ ...editing, seoDescription: e.target.value })}
                />
              </Field>
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="submit"
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-ns-accent px-5 text-xs font-semibold text-black hover:bg-white"
              >
                <Save className="h-3.5 w-3.5" /> Save Service
              </button>
            </div>
          </form>
        </AdminCard>
      ) : (
        <AdminCard
          title="All Services"
          description="Create, edit, reorder, or publish services — each automatically generates a full /services/[slug] page."
          actions={
            <button
              type="button"
              onClick={() => setEditing(emptyService(categories[0]?.id || ""))}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-ns-accent px-3.5 text-xs font-semibold text-black hover:bg-white"
            >
              <Plus className="h-3.5 w-3.5" /> New Service
            </button>
          }
        >
          <div className="space-y-2">
            {services.map((s, idx) => (
              <div
                key={s.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-3 text-xs"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-white">{s.title}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                        s.status === "published"
                          ? "bg-ns-accent/15 text-ns-accent"
                          : "bg-amber-500/15 text-amber-300"
                      }`}
                    >
                      {s.status}
                    </span>
                  </div>
                  <div className="mt-0.5 text-[11px] text-zinc-500">
                    /services/{s.slug} · {s.categoryName || "Uncategorized"}
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleMove(idx, -1)}
                    aria-label="Move up"
                    className="rounded-lg border border-zinc-800 p-1.5 text-zinc-400 hover:text-white"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMove(idx, 1)}
                    aria-label="Move down"
                    className="rounded-lg border border-zinc-800 p-1.5 text-zinc-400 hover:text-white"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditing(s)}
                    className="h-8 rounded-lg border border-zinc-700 px-3 font-medium text-white hover:border-ns-accent"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(s)}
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
        open={Boolean(deleteTarget)}
        title="Delete Service"
        message={`Permanently delete "${deleteTarget?.title}"?`}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
      <ConfirmDialog
        open={Boolean(deleteCatTarget)}
        title="Delete Service Category"
        message={`Permanently delete category "${deleteCatTarget?.name}"?`}
        onConfirm={confirmDeleteCategory}
        onCancel={() => setDeleteCatTarget(null)}
      />
    </div>
  );
}
