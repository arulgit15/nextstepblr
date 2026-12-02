"use client";

import React, { useEffect, useState } from "react";
import { Copy, Pencil, Plus, RefreshCw, Save, Search, Trash2, Upload } from "lucide-react";
import type { IndustryItem, LocationItem, MediaAsset, SeoEntry } from "@/types/cms";
import { formatBytes, slugify } from "@/lib/utils";
import {
  AdminCard,
  ConfirmDialog,
  Field,
  inputCls,
  textareaCls,
} from "@/components/admin/AdminPrimitives";

type MediaAssetWithUsage = MediaAsset & { usedBy?: string[] };

export function MediaAndSeoModule({
  mode,
  notify,
}: {
  mode: "media" | "seo";
  notify: (type: "success" | "error", text: string) => void;
}) {
  // Media state
  const [assets, setAssets] = useState<MediaAssetWithUsage[]>([]);
  const [folderFilter, setFolderFilter] = useState("all");
  const [mediaSearch, setMediaSearch] = useState("");
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [editAsset, setEditAsset] = useState<MediaAssetWithUsage | null>(null);
  const [delAsset, setDelAsset] = useState<MediaAssetWithUsage | null>(null);

  // SEO state
  const [seoEntries, setSeoEntries] = useState<SeoEntry[]>([]);
  const [industries, setIndustries] = useState<IndustryItem[]>([]);
  const [locations, setLocations] = useState<LocationItem[]>([]);
  const [editSeo, setEditSeo] = useState<SeoEntry | null>(null);
  const [delSeo, setDelSeo] = useState<SeoEntry | null>(null);
  const [newIndName, setNewIndName] = useState("");
  const [editIndustry, setEditIndustry] = useState<IndustryItem | null>(null);
  const [delIndustry, setDelIndustry] = useState<IndustryItem | null>(null);
  const [newLocCity, setNewLocCity] = useState("");
  const [editLocation, setEditLocation] = useState<LocationItem | null>(null);
  const [delLocation, setDelLocation] = useState<LocationItem | null>(null);

  async function loadMedia() {
    const res = await fetch(`/api/admin/media?folder=${folderFilter}`);
    if (res.ok) setAssets((await res.json()).assets || []);
  }

  async function loadSeo() {
    const res = await fetch("/api/admin/seo");
    if (res.ok) {
      const d = await res.json();
      setSeoEntries(d.seoEntries || []);
      setIndustries(d.industries || []);
      setLocations(d.locations || []);
    }
  }

  useEffect(() => {
    if (mode === "media") loadMedia();
    else loadSeo();
  }, [mode, folderFilter]);

  async function uploadFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    setUploading(true);
    for (const file of Array.from(files)) {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", folderFilter === "all" ? "general" : folderFilter);
      const res = await fetch("/api/admin/media", { method: "POST", body: fd });
      if (!res.ok) {
        const d = await res.json();
        notify("error", d.error || `Failed uploading ${file.name}`);
      }
    }
    setUploading(false);
    notify("success", "Media uploaded to library!");
    loadMedia();
  }

  async function replaceAsset(asset: MediaAssetWithUsage, files: FileList | null) {
    if (!files || files.length === 0) return;
    setUploading(true);
    const fd = new FormData();
    fd.append("file", files[0]);
    fd.append("folder", asset.folder);
    fd.append("altText", asset.altText || "");
    fd.append("replaceId", asset.id);
    const res = await fetch("/api/admin/media", { method: "POST", body: fd });
    setUploading(false);
    if (res.ok) {
      notify("success", `Replaced "${asset.fileName}".`);
      loadMedia();
    } else {
      const d = await res.json().catch(() => ({}));
      notify("error", d.error || "Failed to replace file.");
    }
  }

  async function saveAssetMeta(e: React.FormEvent) {
    e.preventDefault();
    if (!editAsset) return;
    const res = await fetch("/api/admin/media", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: editAsset.id,
        altText: editAsset.altText,
        folder: editAsset.folder,
      }),
    });
    if (res.ok) {
      notify("success", "Media metadata updated.");
      setEditAsset(null);
      loadMedia();
    } else {
      notify("error", "Could not update media metadata.");
    }
  }

  async function saveSeo(e: React.FormEvent) {
    e.preventDefault();
    if (!editSeo) return;
    const res = await fetch("/api/admin/seo", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: editSeo }),
    });
    if (res.ok) {
      notify("success", `SEO updated for ${editSeo.path}`);
      setEditSeo(null);
      loadSeo();
    }
  }

  if (mode === "media") {
    const filtered = assets.filter((a) =>
      a.fileName.toLowerCase().includes(mediaSearch.toLowerCase()) ||
      a.altText.toLowerCase().includes(mediaSearch.toLowerCase())
    );

    return (
      <div className="space-y-6">
        <AdminCard
          title="Media Library"
          description="Drag and drop PNG, JPG, WebP, SVG, or MP4/WebM files. Click any URL to copy and reuse across pages."
        >
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              uploadFiles(e.dataTransfer.files);
            }}
            className={`mb-6 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center transition ${
              dragOver
                ? "border-ns-accent bg-ns-accent/10"
                : "border-zinc-800 bg-zinc-900/30"
            }`}
          >
            <Upload className="h-7 w-7 text-ns-accent" />
            <p className="mt-3 text-sm font-medium text-white">
              {uploading ? "Uploading files..." : "Drag & drop images or videos here"}
            </p>
            <p className="mt-1 text-xs text-zinc-500">Up to 25 MB per file</p>
            <label className="mt-4 inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg bg-ns-accent px-4 text-xs font-semibold text-black hover:bg-white">
              <span>Browse computer</span>
              <input
                type="file"
                multiple
                accept="image/*,video/mp4,video/webm"
                className="hidden"
                onChange={(e) => uploadFiles(e.target.files)}
              />
            </label>
          </div>

          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {["all", "general", "brand", "portfolio", "team", "services"].map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFolderFilter(f)}
                  className={`h-8 rounded-lg px-3 text-xs capitalize ${
                    folderFilter === f
                      ? "bg-ns-accent font-semibold text-black"
                      : "border border-zinc-800 bg-zinc-900 text-zinc-400"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
            <div className="relative w-64">
              <Search className="absolute top-2.5 left-3 h-4 w-4 text-zinc-500" />
              <input
                className={`${inputCls} h-9 pl-9`}
                placeholder="Search media..."
                value={mediaSearch}
                onChange={(e) => setMediaSearch(e.target.value)}
              />
            </div>
          </div>

          {editAsset && (
            <form
              onSubmit={saveAssetMeta}
              className="mb-5 grid grid-cols-1 gap-3 rounded-xl border border-ns-accent/30 bg-zinc-900/60 p-4 sm:grid-cols-3"
            >
              <Field label={`Alt Text (${editAsset.fileName})`}>
                <input
                  className={inputCls}
                  placeholder="Describe this asset..."
                  value={editAsset.altText}
                  onChange={(e) => setEditAsset({ ...editAsset, altText: e.target.value })}
                />
              </Field>
              <Field label="Folder">
                <select
                  className={inputCls}
                  value={editAsset.folder}
                  onChange={(e) => setEditAsset({ ...editAsset, folder: e.target.value })}
                >
                  {["general", "brand", "portfolio", "team", "services"].map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </Field>
              <div className="flex items-end gap-2">
                <button
                  type="submit"
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-ns-accent px-4 text-xs font-semibold text-black hover:bg-white"
                >
                  <Save className="h-3.5 w-3.5" /> Save Meta
                </button>
                <button
                  type="button"
                  onClick={() => setEditAsset(null)}
                  className="h-10 rounded-lg border border-zinc-700 px-3 text-xs text-zinc-300"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((a) => (
              <div
                key={a.id}
                className="flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-900/40 p-3 text-xs"
              >
                <div>
                  <div className="aspect-video overflow-hidden rounded-lg bg-[var(--ns-bg)]">
                    {a.mimeType.startsWith("video/") ? (
                      <video src={a.url} controls className="h-full w-full object-cover" />
                    ) : (
                      <img src={a.url} alt={a.altText} className="h-full w-full object-cover" />
                    )}
                  </div>
                  <div className="mt-2 truncate font-semibold text-white">{a.fileName}</div>
                  <div className="text-[10px] text-zinc-500">
                    {a.folder} · {formatBytes(a.sizeBytes)}
                  </div>
                  {a.usedBy && a.usedBy.length > 0 && (
                    <div className="mt-1 truncate text-[10px] text-ns-accent" title={a.usedBy.join(", ")}>
                      In use: {a.usedBy.join(", ")}
                    </div>
                  )}
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-zinc-800 pt-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(a.url);
                      notify("success", "Media URL copied!");
                    }}
                    className="inline-flex items-center gap-1 text-[11px] text-ns-accent hover:underline"
                  >
                    <Copy className="h-3 w-3" /> Copy
                  </button>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      title="Edit alt text & folder"
                      onClick={() => setEditAsset(a)}
                      className="text-zinc-400 hover:text-ns-accent"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <label
                      title="Replace file"
                      className="cursor-pointer text-zinc-400 hover:text-ns-accent"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      <input
                        type="file"
                        accept="image/*,video/mp4,video/webm"
                        className="hidden"
                        onChange={(e) => replaceAsset(a, e.target.files)}
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => setDelAsset(a)}
                      className="text-zinc-500 hover:text-red-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </AdminCard>

        <ConfirmDialog
          open={Boolean(delAsset)}
          title="Delete Media File"
          message={
            delAsset?.usedBy && delAsset.usedBy.length > 0
              ? `"${delAsset.fileName}" is currently used by: ${delAsset.usedBy.join(", ")}. Deleting it will break those visuals. Continue?`
              : `Delete "${delAsset?.fileName}"? Any section currently referencing this URL will lose its image.`
          }
          onConfirm={async () => {
            if (!delAsset) return;
            await fetch(`/api/admin/media?id=${delAsset.id}`, { method: "DELETE" });
            setDelAsset(null);
            notify("success", "File deleted.");
            loadMedia();
          }}
          onCancel={() => setDelAsset(null)}
        />
      </div>
    );
  }

  // SEO Manager Mode
  return (
    <div className="space-y-6">
      {editSeo ? (
        <AdminCard
          title={`SEO Metadata: ${editSeo.path}`}
          actions={
            <button
              type="button"
              onClick={() => setEditSeo(null)}
              className="h-9 rounded-lg border border-zinc-700 px-3 text-xs text-zinc-300"
            >
              Back
            </button>
          }
        >
          <form onSubmit={saveSeo} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Route Path">
                <input
                  required
                  className={inputCls}
                  value={editSeo.path}
                  onChange={(e) => setEditSeo({ ...editSeo, path: e.target.value })}
                />
              </Field>
              <Field label="Robots Directive">
                <select
                  className={inputCls}
                  value={editSeo.robots}
                  onChange={(e) => setEditSeo({ ...editSeo, robots: e.target.value })}
                >
                  <option value="index, follow">index, follow</option>
                  <option value="noindex, nofollow">noindex, nofollow</option>
                </select>
              </Field>
              <div className="sm:col-span-2">
                <Field label="Meta Title">
                  <input
                    required
                    className={inputCls}
                    value={editSeo.title}
                    onChange={(e) => setEditSeo({ ...editSeo, title: e.target.value })}
                  />
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Field label="Meta Description">
                  <textarea
                    rows={2}
                    className={textareaCls}
                    value={editSeo.description}
                    onChange={(e) => setEditSeo({ ...editSeo, description: e.target.value })}
                  />
                </Field>
              </div>
              <Field label="OG Image URL">
                <input
                  className={inputCls}
                  value={editSeo.ogImage || ""}
                  onChange={(e) => setEditSeo({ ...editSeo, ogImage: e.target.value })}
                />
              </Field>
              <Field label="Canonical URL">
                <input
                  className={inputCls}
                  value={editSeo.canonicalUrl || ""}
                  onChange={(e) => setEditSeo({ ...editSeo, canonicalUrl: e.target.value })}
                />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Structured Data (JSON-LD)">
                  <textarea
                    rows={4}
                    className={`${textareaCls} font-mono`}
                    value={editSeo.structuredData}
                    onChange={(e) => setEditSeo({ ...editSeo, structuredData: e.target.value })}
                  />
                </Field>
              </div>
            </div>
            <button
              type="submit"
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-ns-accent px-5 text-xs font-semibold text-black hover:bg-white"
            >
              <Save className="h-3.5 w-3.5" /> Save SEO Entry
            </button>
          </form>
        </AdminCard>
      ) : (
        <AdminCard
          title="Page SEO & Metadata"
          description="Control meta titles, descriptions, OG images, canonical URLs, and JSON-LD schema for every route."
          actions={
            <button
              type="button"
              onClick={() =>
                setEditSeo({
                  path: "/new-route",
                  title: "",
                  description: "",
                  ogImage: "/images/og-nextstep.svg",
                  canonicalUrl: "",
                  robots: "index, follow",
                  structuredData: "",
                  updatedAt: new Date().toISOString(),
                })
              }
              className="inline-flex h-9 items-center gap-1 rounded-lg bg-ns-accent px-3.5 text-xs font-semibold text-black"
            >
              <Plus className="h-3.5 w-3.5" /> Add Route SEO
            </button>
          }
        >
          <div className="space-y-2">
            {seoEntries.map((s) => (
              <div
                key={s.path}
                className="flex items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-3 text-xs"
              >
                <div>
                  <div className="font-mono font-semibold text-ns-accent">{s.path}</div>
                  <div className="mt-0.5 text-white">{s.title}</div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditSeo(s)}
                    className="h-8 rounded-lg border border-zinc-700 px-3 text-white hover:border-ns-accent"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    aria-label={`Delete SEO ${s.path}`}
                    onClick={() => setDelSeo(s)}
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

      {/* Programmatic Industries & Locations Directory */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <AdminCard title="Programmatic Industry Pages (/industries/[slug])">
          {editIndustry && (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const res = await fetch("/api/admin/seo", {
                  method: "PUT",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    kind: "industry",
                    data: { ...editIndustry, slug: slugify(editIndustry.slug || editIndustry.name) },
                  }),
                });
                if (res.ok) {
                  setEditIndustry(null);
                  notify("success", "Industry page updated.");
                  loadSeo();
                } else notify("error", "Failed to save industry.");
              }}
              className="mb-4 space-y-2.5 rounded-xl border border-ns-accent/30 bg-zinc-900/50 p-3"
            >
              <div className="grid grid-cols-2 gap-2">
                <input
                  required
                  className={inputCls}
                  placeholder="Industry Name"
                  value={editIndustry.name}
                  onChange={(e) => setEditIndustry({ ...editIndustry, name: e.target.value })}
                />
                <input
                  required
                  className={inputCls}
                  placeholder="slug"
                  value={editIndustry.slug}
                  onChange={(e) => setEditIndustry({ ...editIndustry, slug: slugify(e.target.value) })}
                />
              </div>
              <input
                className={inputCls}
                placeholder="Headline"
                value={editIndustry.headline}
                onChange={(e) => setEditIndustry({ ...editIndustry, headline: e.target.value })}
              />
              <textarea
                rows={2}
                className={textareaCls}
                placeholder="Description"
                value={editIndustry.description}
                onChange={(e) => setEditIndustry({ ...editIndustry, description: e.target.value })}
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  className={inputCls}
                  placeholder="Challenges (comma-separated)"
                  value={editIndustry.challenges.join(", ")}
                  onChange={(e) =>
                    setEditIndustry({
                      ...editIndustry,
                      challenges: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                    })
                  }
                />
                <input
                  className={inputCls}
                  placeholder="Solutions (comma-separated)"
                  value={editIndustry.solutions.join(", ")}
                  onChange={(e) =>
                    setEditIndustry({
                      ...editIndustry,
                      solutions: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                    })
                  }
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  className={inputCls}
                  placeholder="SEO Title"
                  value={editIndustry.seoTitle}
                  onChange={(e) => setEditIndustry({ ...editIndustry, seoTitle: e.target.value })}
                />
                <select
                  className={inputCls}
                  value={editIndustry.status}
                  onChange={(e) =>
                    setEditIndustry({ ...editIndustry, status: e.target.value as "published" | "draft" })
                  }
                >
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
              <div className="flex gap-2">
                <button type="submit" className="h-8 rounded-lg bg-ns-accent px-3 text-xs font-semibold text-black">
                  Save Industry
                </button>
                <button type="button" onClick={() => setEditIndustry(null)} className="h-8 rounded-lg border border-zinc-700 px-3 text-xs text-zinc-300">
                  Cancel
                </button>
              </div>
            </form>
          )}
          <div className="mb-4 space-y-2">
            {industries.map((ind) => (
              <div
                key={ind.id}
                className="flex items-center justify-between gap-2 rounded-lg border border-zinc-800 bg-zinc-900/40 px-3 py-2 text-xs"
              >
                <div className="min-w-0">
                  <div className="truncate font-medium text-white">{ind.name}</div>
                  <div className="font-mono text-[10px] text-zinc-500">
                    /industries/{ind.slug} · {ind.status}
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setEditIndustry(ind)}
                    className="rounded border border-zinc-700 px-2 py-1 text-[11px] text-white hover:border-ns-accent"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    aria-label={`Delete industry ${ind.name}`}
                    onClick={() => setDelIndustry(ind)}
                    className="rounded border border-zinc-800 p-1 text-zinc-400 hover:text-red-400"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!newIndName.trim()) return;
              await fetch("/api/admin/seo", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  kind: "industry",
                  data: {
                    slug: slugify(newIndName),
                    name: newIndName.trim(),
                    headline: `Growth engineering for ${newIndName.trim()}`,
                    description: `Tailored brand, web, SEO, and acquisition systems built for ${newIndName.trim()}.`,
                    challenges: ["Fragmented vendor coordination"],
                    solutions: ["Unified NextStep growth system"],
                    seoTitle: `${newIndName.trim()} Marketing Agency | NextStep`,
                    seoDescription: `Full-stack growth for ${newIndName.trim()}.`,
                    status: "published",
                    sortOrder: industries.length + 1,
                  },
                }),
              });
              setNewIndName("");
              notify("success", "Industry page published.");
              loadSeo();
            }}
            className="flex gap-2"
          >
            <input
              className={inputCls}
              placeholder="Add industry (e.g. FinTech)..."
              value={newIndName}
              onChange={(e) => setNewIndName(e.target.value)}
            />
            <button
              type="submit"
              className="h-10 shrink-0 rounded-lg bg-white px-3 text-xs font-semibold text-black hover:bg-ns-accent"
            >
              Add
            </button>
          </form>
        </AdminCard>

        <AdminCard title="Programmatic Location Pages (/locations/[slug])">
          {editLocation && (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const res = await fetch("/api/admin/seo", {
                  method: "PUT",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    kind: "location",
                    data: { ...editLocation, slug: slugify(editLocation.slug || editLocation.city) },
                  }),
                });
                if (res.ok) {
                  setEditLocation(null);
                  notify("success", "Location page updated.");
                  loadSeo();
                } else notify("error", "Failed to save location.");
              }}
              className="mb-4 space-y-2.5 rounded-xl border border-ns-accent/30 bg-zinc-900/50 p-3"
            >
              <div className="grid grid-cols-3 gap-2">
                <input
                  required
                  className={inputCls}
                  placeholder="City"
                  value={editLocation.city}
                  onChange={(e) => setEditLocation({ ...editLocation, city: e.target.value })}
                />
                <input
                  required
                  className={inputCls}
                  placeholder="slug"
                  value={editLocation.slug}
                  onChange={(e) => setEditLocation({ ...editLocation, slug: slugify(e.target.value) })}
                />
                <input
                  className={inputCls}
                  placeholder="Region (e.g. India)"
                  value={editLocation.regionGroup}
                  onChange={(e) => setEditLocation({ ...editLocation, regionGroup: e.target.value })}
                />
              </div>
              <input
                className={inputCls}
                placeholder="Headline"
                value={editLocation.headline}
                onChange={(e) => setEditLocation({ ...editLocation, headline: e.target.value })}
              />
              <textarea
                rows={2}
                className={textareaCls}
                placeholder="Description"
                value={editLocation.description}
                onChange={(e) => setEditLocation({ ...editLocation, description: e.target.value })}
              />
              <input
                className={inputCls}
                placeholder="Highlights (comma-separated)"
                value={editLocation.highlights.join(", ")}
                onChange={(e) =>
                  setEditLocation({
                    ...editLocation,
                    highlights: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                  })
                }
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  className={inputCls}
                  placeholder="SEO Title"
                  value={editLocation.seoTitle}
                  onChange={(e) => setEditLocation({ ...editLocation, seoTitle: e.target.value })}
                />
                <select
                  className={inputCls}
                  value={editLocation.status}
                  onChange={(e) =>
                    setEditLocation({ ...editLocation, status: e.target.value as "published" | "draft" })
                  }
                >
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
              <div className="flex gap-2">
                <button type="submit" className="h-8 rounded-lg bg-ns-accent px-3 text-xs font-semibold text-black">
                  Save Location
                </button>
                <button type="button" onClick={() => setEditLocation(null)} className="h-8 rounded-lg border border-zinc-700 px-3 text-xs text-zinc-300">
                  Cancel
                </button>
              </div>
            </form>
          )}
          <div className="mb-4 space-y-2">
            {locations.map((loc) => (
              <div
                key={loc.id}
                className="flex items-center justify-between gap-2 rounded-lg border border-zinc-800 bg-zinc-900/40 px-3 py-2 text-xs"
              >
                <div className="min-w-0">
                  <div className="truncate font-medium text-white">{loc.city}</div>
                  <div className="font-mono text-[10px] text-zinc-500">
                    /locations/{loc.slug} · {loc.status}
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setEditLocation(loc)}
                    className="rounded border border-zinc-700 px-2 py-1 text-[11px] text-white hover:border-ns-accent"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    aria-label={`Delete location ${loc.city}`}
                    onClick={() => setDelLocation(loc)}
                    className="rounded border border-zinc-800 p-1 text-zinc-400 hover:text-red-400"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!newLocCity.trim()) return;
              await fetch("/api/admin/seo", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  kind: "location",
                  data: {
                    slug: slugify(newLocCity),
                    city: newLocCity.trim(),
                    regionGroup: "Global",
                    headline: `Digital Growth Studio for ${newLocCity.trim()}`,
                    description: `NextStep partners with ambitious brands in ${newLocCity.trim()} across brand, web, SEO, and paid media.`,
                    highlights: ["Dedicated strategy pod", "Technical SEO", "Conversion engineering"],
                    seoTitle: `Digital Agency in ${newLocCity.trim()} | NextStep`,
                    seoDescription: `Brand & performance marketing in ${newLocCity.trim()}.`,
                    status: "published",
                    sortOrder: locations.length + 1,
                  },
                }),
              });
              setNewLocCity("");
              notify("success", "Location page published.");
              loadSeo();
            }}
            className="flex gap-2"
          >
            <input
              className={inputCls}
              placeholder="Add city (e.g. Pune)..."
              value={newLocCity}
              onChange={(e) => setNewLocCity(e.target.value)}
            />
            <button
              type="submit"
              className="h-10 shrink-0 rounded-lg bg-white px-3 text-xs font-semibold text-black hover:bg-ns-accent"
            >
              Add
            </button>
          </form>
        </AdminCard>
      </div>

      <ConfirmDialog
        open={Boolean(delSeo)}
        title="Delete SEO Override"
        message={`Delete SEO entry for "${delSeo?.path}"?`}
        onConfirm={async () => {
          if (!delSeo) return;
          await fetch(`/api/admin/seo?id=${encodeURIComponent(delSeo.path)}`, { method: "DELETE" });
          setDelSeo(null);
          notify("success", "SEO override deleted.");
          loadSeo();
        }}
        onCancel={() => setDelSeo(null)}
      />
      <ConfirmDialog
        open={Boolean(delIndustry)}
        title="Delete Industry Page"
        message={`Permanently delete industry "${delIndustry?.name}"?`}
        onConfirm={async () => {
          if (!delIndustry) return;
          await fetch(`/api/admin/seo?id=${delIndustry.id}&kind=industry`, { method: "DELETE" });
          setDelIndustry(null);
          notify("success", "Industry deleted.");
          loadSeo();
        }}
        onCancel={() => setDelIndustry(null)}
      />
      <ConfirmDialog
        open={Boolean(delLocation)}
        title="Delete Location Page"
        message={`Permanently delete location "${delLocation?.city}"?`}
        onConfirm={async () => {
          if (!delLocation) return;
          await fetch(`/api/admin/seo?id=${delLocation.id}&kind=location`, { method: "DELETE" });
          setDelLocation(null);
          notify("success", "Location deleted.");
          loadSeo();
        }}
        onCancel={() => setDelLocation(null)}
      />
    </div>
  );
}
