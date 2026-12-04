"use client";

import React, { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Pencil, Plus, Save, Star, Trash2, X } from "lucide-react";
import type { PortfolioCategory, PortfolioProject } from "@/types/cms";
import { slugify } from "@/lib/utils";
import {
  AdminCard,
  ConfirmDialog,
  Field,
  MediaPickerField,
  inputCls,
  textareaCls,
} from "@/components/admin/AdminPrimitives";

function emptyProject(categoryId: string): Omit<PortfolioProject, "id"> & { id?: string } {
  return {
    categoryId,
    slug: "",
    title: "",
    clientName: "",
    summary: "",
    deliverables: ["Design", "Development"],
    metricsHighlight: "",
    images: [],
    videoUrl: null,
    testimonialQuote: "",
    testimonialAuthor: "",
    testimonialRole: "",
    liveUrl: "",
    isFeatured: true,
    status: "published",
    sortOrder: 99,
  };
}

export function PortfolioManagerModule({
  notify,
}: {
  notify: (type: "success" | "error", text: string) => void;
}) {
  const [categories, setCategories] = useState<PortfolioCategory[]>([]);
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [editing, setEditing] = useState<(Omit<PortfolioProject, "id"> & { id?: string }) | null>(null);
  const [newCatName, setNewCatName] = useState("");
  const [editingCat, setEditingCat] = useState<PortfolioCategory | null>(null);
  const [deleteCatTarget, setDeleteCatTarget] = useState<PortfolioCategory | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<PortfolioProject | null>(null);

  async function load() {
    const res = await fetch("/api/admin/portfolio");
    if (res.ok) {
      const data = await res.json();
      setCategories(data.categories || []);
      setProjects(data.projects || []);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleSaveProject(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    const payload = {
      ...editing,
      slug: editing.slug || slugify(editing.title),
    };
    const res = await fetch("/api/admin/portfolio", {
      method: editing.id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: payload }),
    });
    if (res.ok) {
      notify("success", "Case study saved!");
      setEditing(null);
      load();
    } else {
      notify("error", "Failed to save project.");
    }
  }

  async function handleAddCat(e: React.FormEvent) {
    e.preventDefault();
    if (!newCatName.trim()) return;
    const res = await fetch("/api/admin/portfolio", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind: "category",
        data: { slug: slugify(newCatName), name: newCatName.trim(), sortOrder: categories.length + 1 },
      }),
    });
    if (res.ok) {
      setNewCatName("");
      notify("success", "Portfolio category added.");
      load();
    }
  }

  async function handleSaveCat(e: React.FormEvent) {
    e.preventDefault();
    if (!editingCat || !editingCat.name.trim()) return;
    const res = await fetch("/api/admin/portfolio", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind: "category",
        data: { ...editingCat, slug: editingCat.slug || slugify(editingCat.name) },
      }),
    });
    if (res.ok) {
      setEditingCat(null);
      notify("success", "Portfolio category updated.");
      load();
    } else notify("error", "Failed to update category.");
  }

  async function confirmDeleteCat() {
    if (!deleteCatTarget) return;
    const res = await fetch(`/api/admin/portfolio?id=${deleteCatTarget.id}&kind=category`, {
      method: "DELETE",
    });
    setDeleteCatTarget(null);
    if (res.ok) {
      notify("success", "Portfolio category deleted.");
      load();
    } else notify("error", "Could not delete category.");
  }

  async function handleMove(idx: number, dir: -1 | 1) {
    const target = idx + dir;
    if (target < 0 || target >= projects.length) return;
    const copy = [...projects];
    const [item] = copy.splice(idx, 1);
    copy.splice(target, 0, item);
    setProjects(copy);
    await fetch("/api/admin/portfolio", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind: "reorder",
        items: copy.map((p, i) => ({ id: p.id, sortOrder: i + 1 })),
      }),
    });
    notify("success", "Order updated.");
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    const res = await fetch(`/api/admin/portfolio?id=${deleteTarget.id}`, {
      method: "DELETE",
    });
    setDeleteTarget(null);
    if (res.ok) {
      notify("success", "Project deleted.");
      load();
    }
  }

  return (
    <div className="space-y-6">
      <AdminCard title="Portfolio Categories">
        <div className="mb-3 flex flex-wrap gap-2">
          {categories.map((c) => (
            <span
              key={c.id}
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs text-zinc-200"
            >
              <span>{c.name}</span>
              <button
                type="button"
                aria-label={`Edit portfolio category ${c.name}`}
                onClick={() => setEditingCat(c)}
                className="text-zinc-400 hover:text-ns-accent"
              >
                <Pencil className="h-3 w-3" />
              </button>
              <button
                type="button"
                aria-label={`Delete portfolio category ${c.name}`}
                onClick={() => setDeleteCatTarget(c)}
                className="text-zinc-400 hover:text-red-400"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
        {editingCat && (
          <form onSubmit={handleSaveCat} className="mb-3 flex max-w-md gap-2">
            <input
              required
              className={inputCls}
              value={editingCat.name}
              onChange={(e) => setEditingCat({ ...editingCat, name: e.target.value })}
            />
            <button type="submit" className="h-10 rounded-lg bg-ns-accent px-3 text-xs font-semibold text-black hover:bg-white">
              Save
            </button>
            <button type="button" onClick={() => setEditingCat(null)} className="h-10 rounded-lg border border-zinc-700 px-3 text-xs text-zinc-300">
              Cancel
            </button>
          </form>
        )}
        <form onSubmit={handleAddCat} className="flex max-w-md gap-2">
          <input
            className={inputCls}
            placeholder="New portfolio category..."
            value={newCatName}
            onChange={(e) => setNewCatName(e.target.value)}
          />
          <button
            type="submit"
            className="inline-flex h-10 shrink-0 items-center gap-1 rounded-lg border border-zinc-700 px-3.5 text-xs text-white hover:border-ns-accent"
          >
            <Plus className="h-3.5 w-3.5" /> Add
          </button>
        </form>
      </AdminCard>

      {editing ? (
        <AdminCard
          title={editing.id ? `Edit Project: ${editing.title}` : "Add Portfolio Case Study"}
          actions={
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="h-9 rounded-lg border border-zinc-700 px-3 text-xs text-zinc-300"
            >
              Back to list
            </button>
          }
        >
          <form onSubmit={handleSaveProject} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Project Title *">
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
              <Field label="Client Name *">
                <input
                  required
                  className={inputCls}
                  value={editing.clientName}
                  onChange={(e) => setEditing({ ...editing, clientName: e.target.value })}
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
              <Field label="Status & Featured">
                <div className="flex items-center gap-3">
                  <select
                    className={inputCls}
                    value={editing.status}
                    onChange={(e) =>
                      setEditing({ ...editing, status: e.target.value as "published" | "draft" })
                    }
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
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
              <div className="sm:col-span-2">
                <Field label="Project Summary">
                  <textarea
                    rows={3}
                    className={textareaCls}
                    value={editing.summary}
                    onChange={(e) => setEditing({ ...editing, summary: e.target.value })}
                  />
                </Field>
              </div>
              <Field label="Metrics Highlight">
                <input
                  className={inputCls}
                  placeholder="e.g. 3.1x qualified demo requests"
                  value={editing.metricsHighlight}
                  onChange={(e) => setEditing({ ...editing, metricsHighlight: e.target.value })}
                />
              </Field>
              <Field label="Deliverables (comma-separated)">
                <input
                  className={inputCls}
                  value={editing.deliverables.join(", ")}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      deliverables: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                    })
                  }
                />
              </Field>
              <div className="space-y-3 sm:col-span-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white">Case Study Gallery Slides</span>
                  <button
                    type="button"
                    onClick={() => setEditing({ ...editing, images: [...editing.images, ""] })}
                    className="inline-flex h-8 items-center gap-1 rounded-lg border border-zinc-700 px-2.5 text-xs text-white hover:border-ns-accent"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Slide
                  </button>
                </div>
                {(editing.images.length ? editing.images : [""]).map((imgUrl, sIdx) => (
                  <div key={sIdx} className="flex items-end gap-2">
                    <div className="flex-1">
                      <MediaPickerField
                        label={sIdx === 0 ? "Primary Mockup / Cover Slide" : `Slide #${sIdx + 1}`}
                        folder="portfolio"
                        value={imgUrl}
                        onChange={(url) => {
                          const next = [...(editing.images.length ? editing.images : [""])];
                          next[sIdx] = url;
                          setEditing({ ...editing, images: next.filter((u, idx2) => idx2 === 0 || Boolean(u)) });
                        }}
                      />
                    </div>
                    {editing.images.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setEditing({
                            ...editing,
                            images: editing.images.filter((_, i) => i !== sIdx),
                          })
                        }
                        className="mb-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 text-zinc-400 hover:text-red-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
              <div className="sm:col-span-2">
                <Field label="Live Project URL (Optional)">
                  <input
                    className={inputCls}
                    placeholder="https://client-site.com"
                    value={editing.liveUrl || ""}
                    onChange={(e) => setEditing({ ...editing, liveUrl: e.target.value })}
                  />
                </Field>
              </div>
              <div className="sm:col-span-2">
                <MediaPickerField
                  label="Optional Case Study Video (MP4)"
                  folder="portfolio"
                  value={editing.videoUrl || ""}
                  onChange={(url) => setEditing({ ...editing, videoUrl: url || null })}
                />
              </div>
              <div className="sm:col-span-2">
                <Field label="Client Testimonial Quote">
                  <textarea
                    rows={2}
                    className={textareaCls}
                    value={editing.testimonialQuote}
                    onChange={(e) => setEditing({ ...editing, testimonialQuote: e.target.value })}
                  />
                </Field>
              </div>
              <Field label="Testimonial Author">
                <input
                  className={inputCls}
                  value={editing.testimonialAuthor}
                  onChange={(e) => setEditing({ ...editing, testimonialAuthor: e.target.value })}
                />
              </Field>
              <Field label="Author Role">
                <input
                  className={inputCls}
                  value={editing.testimonialRole}
                  onChange={(e) => setEditing({ ...editing, testimonialRole: e.target.value })}
                />
              </Field>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-ns-accent px-5 text-xs font-semibold text-black hover:bg-white"
              >
                <Save className="h-3.5 w-3.5" /> Save Project
              </button>
            </div>
          </form>
        </AdminCard>
      ) : (
        <AdminCard
          title="Portfolio Case Studies"
          actions={
            <button
              type="button"
              onClick={() => setEditing(emptyProject(categories[0]?.id || ""))}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-ns-accent px-3.5 text-xs font-semibold text-black hover:bg-white"
            >
              <Plus className="h-3.5 w-3.5" /> Add Project
            </button>
          }
        >
          <div className="space-y-2">
            {projects.map((p, idx) => (
              <div
                key={p.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-3 text-xs"
              >
                <div className="flex items-center gap-3">
                  {p.images[0] ? (
                    <img
                      src={p.images[0]}
                      alt=""
                      className="h-10 w-14 rounded-lg border border-zinc-800 object-cover"
                    />
                  ) : (
                    <div className="flex h-10 w-14 items-center justify-center rounded-lg border border-zinc-800 bg-black text-[10px] font-mono text-zinc-500">
                      WEB
                    </div>
                  )}
                  <div>
                    <div className="flex items-center gap-2 font-semibold text-white">
                      <span>{p.title}</span>
                      {p.isFeatured && <Star className="h-3.5 w-3.5 fill-ns-accent text-ns-accent" />}
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] ${
                          p.status === "published"
                            ? "bg-ns-accent/15 text-ns-accent"
                            : "bg-amber-500/15 text-amber-300"
                        }`}
                      >
                        {p.status}
                      </span>
                    </div>
                    <div className="text-[11px] text-zinc-500">
                      {p.clientName} · {p.categoryName}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleMove(idx, -1)}
                    className="rounded-lg border border-zinc-800 p-1.5 text-zinc-400 hover:text-white"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMove(idx, 1)}
                    className="rounded-lg border border-zinc-800 p-1.5 text-zinc-400 hover:text-white"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditing(p)}
                    className="h-8 rounded-lg border border-zinc-700 px-3 font-medium text-white hover:border-ns-accent"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(p)}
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
        title="Delete Case Study"
        message={`Permanently delete "${deleteTarget?.title}"?`}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
      <ConfirmDialog
        open={Boolean(deleteCatTarget)}
        title="Delete Portfolio Category"
        message={`Permanently delete portfolio category "${deleteCatTarget?.name}"?`}
        onConfirm={confirmDeleteCat}
        onCancel={() => setDeleteCatTarget(null)}
      />
    </div>
  );
}
