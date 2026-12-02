"use client";

import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Image as ImageIcon,
  Loader2,
  Upload,
  X,
} from "lucide-react";
import type { MediaAsset } from "@/types/cms";

export interface ToastMessage {
  id: number;
  type: "success" | "error";
  text: string;
}

export function ToastBanner({
  toast,
  onDismiss,
}: {
  toast: ToastMessage | null;
  onDismiss: () => void;
}) {
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(onDismiss, 4200);
    return () => clearTimeout(t);
  }, [toast, onDismiss]);

  if (!toast) return null;

  return (
    <div
      role="status"
      className={`fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-xl border px-4 py-3 text-xs font-medium shadow-2xl ${
        toast.type === "success"
          ? "border-ns-accent/50 bg-[#0E160B] text-ns-accent"
          : "border-red-500/50 bg-[#1B0C0C] text-red-300"
      }`}
    >
      {toast.type === "success" ? (
        <CheckCircle2 className="h-4 w-4 shrink-0" />
      ) : (
        <AlertTriangle className="h-4 w-4 shrink-0" />
      )}
      <span>{toast.text}</span>
      <button type="button" onClick={onDismiss} className="ml-2 opacity-70 hover:opacity-100">
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = "Delete",
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-2xl">
        <div className="flex items-center gap-3 text-red-400">
          <AlertTriangle className="h-5 w-5" />
          <h3 className="text-base font-semibold text-white">{title}</h3>
        </div>
        <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">{message}</p>
        <div className="mt-6 flex justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="h-9 rounded-lg border border-zinc-800 px-4 text-xs font-medium text-zinc-300 hover:bg-zinc-900"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="h-9 rounded-lg bg-red-500 px-4 text-xs font-semibold text-white hover:bg-red-600"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export function AdminCard({
  title,
  description,
  actions,
  children,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-zinc-800/90 bg-zinc-950/90 p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-4 border-b border-zinc-800/80 pb-4">
        <div>
          <h2 className="text-base font-semibold text-white">{title}</h2>
          {description && (
            <p className="mt-1 text-xs text-zinc-400">{description}</p>
          )}
        </div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>
      {children}
    </div>
  );
}

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-medium text-zinc-300">{label}</label>
      {children}
      {hint && <p className="text-[11px] text-zinc-500">{hint}</p>}
    </div>
  );
}

export const inputCls =
  "h-10 w-full rounded-lg border border-zinc-800 bg-zinc-900/90 px-3 text-xs text-white placeholder:text-zinc-500 focus:border-ns-accent focus:outline-none";

export const textareaCls =
  "w-full rounded-lg border border-zinc-800 bg-zinc-900/90 p-3 text-xs text-white placeholder:text-zinc-500 focus:border-ns-accent focus:outline-none";

export function PublishBar({
  hasDraftChanges,
  saving,
  previewHref,
  onSaveDraft,
  onPublish,
}: {
  hasDraftChanges: boolean;
  saving: boolean;
  previewHref: string;
  onSaveDraft: () => void;
  onPublish: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-900/70 px-4 py-3">
      <div className="flex items-center gap-2.5 text-xs">
        <span
          className={`h-2 w-2 rounded-full ${
            hasDraftChanges ? "bg-amber-400" : "bg-ns-accent"
          }`}
        />
        <span className="text-zinc-300">
          {hasDraftChanges
            ? "Unpublished draft changes saved"
            : "Live site is up to date"}
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <a
          href={`${previewHref}?preview=1`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-700 px-3 text-xs font-medium text-zinc-200 hover:bg-zinc-800"
        >
          <span>Preview</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
        <button
          type="button"
          disabled={saving}
          onClick={onSaveDraft}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800 px-3.5 text-xs font-medium text-white hover:bg-zinc-700 disabled:opacity-50"
        >
          Save Draft
        </button>
        <button
          type="button"
          disabled={saving}
          onClick={onPublish}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-ns-accent px-4 text-xs font-semibold text-ns-accent-ink hover:bg-white hover:text-black disabled:opacity-50"
        >
          {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
          <span>Save & Publish Live</span>
        </button>
      </div>
    </div>
  );
}

export function MediaPickerField({
  label,
  value,
  onChange,
  folder = "general",
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder?: string;
}) {
  const [open, setOpen] = useState(false);
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [uploading, setUploading] = useState(false);

  async function loadAssets() {
    const res = await fetch("/api/admin/media");
    if (res.ok) {
      const data = await res.json();
      setAssets(data.assets || []);
    }
  }

  async function handleQuickUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const fd = new FormData();
    fd.append("file", file);
    fd.append("folder", folder);
    const res = await fetch("/api/admin/media", { method: "POST", body: fd });
    setUploading(false);
    if (res.ok) {
      const data = await res.json();
      if (data.asset?.url) {
        onChange(data.asset.url);
        loadAssets();
      }
    }
  }

  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-medium text-zinc-300">{label}</label>
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/uploads/... or https://..."
          className={inputCls}
        />
        <button
          type="button"
          onClick={() => {
            setOpen(true);
            loadAssets();
          }}
          className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3 text-xs font-medium text-zinc-200 hover:border-ns-accent"
        >
          <ImageIcon className="h-3.5 w-3.5 text-ns-accent" />
          <span>Library</span>
        </button>
        <label className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3 text-xs font-medium text-zinc-200 hover:border-ns-accent">
          <Upload className="h-3.5 w-3.5 text-ns-accent" />
          <span>{uploading ? "..." : "Upload"}</span>
          <input
            type="file"
            accept="image/*,video/mp4,video/webm"
            className="hidden"
            onChange={handleQuickUpload}
          />
        </label>
      </div>

      {value && (
        <div className="mt-2 flex items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-900/50 p-2">
          {value.endsWith(".mp4") || value.endsWith(".webm") ? (
            <video src={value} className="h-12 w-16 rounded object-cover" />
          ) : (
            <img
              src={value}
              alt=""
              className="h-12 w-16 rounded bg-[var(--ns-bg)] object-cover"
            />
          )}
          <span className="truncate text-[11px] text-zinc-400">{value}</span>
        </div>
      )}

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="max-h-[80vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white">
                Select from Media Library
              </h3>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1 text-zinc-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {assets.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => {
                    onChange(a.url);
                    setOpen(false);
                  }}
                  className="group overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 p-2 text-left hover:border-ns-accent"
                >
                  <div className="aspect-video overflow-hidden rounded-lg bg-[var(--ns-bg)]">
                    {a.mimeType.startsWith("video/") ? (
                      <video src={a.url} className="h-full w-full object-cover" />
                    ) : (
                      <img
                        src={a.url}
                        alt={a.altText}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                  <div className="mt-2 truncate text-[11px] font-medium text-zinc-300">
                    {a.fileName}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
