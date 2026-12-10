"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArchiveRestore, Check, KeyRound, Plus, Save, Shield, Trash2, UserPlus } from "lucide-react";
import type { AdminRole, AdminUser, CmsBackup, LegalPageData, SiteConfigData } from "@/types/cms";
import { BRAND_THEME_PRESETS, getContrastInk, hexToRgbTuple, isDarkSurface, normalizeHex } from "@/lib/color-utils";
import {
  EDITORIAL_FONT_OPTIONS,
  PRIMARY_FONT_OPTIONS,
  resolveEditorialFontVar,
  resolvePrimaryFontVar,
} from "@/lib/font-catalog";
import {
  AdminCard,
  ConfirmDialog,
  Field,
  MediaPickerField,
  PublishBar,
  inputCls,
  textareaCls,
} from "@/components/admin/AdminPrimitives";

export function BrandAndSettingsModule({
  mode,
  currentUserRole,
  notify,
}: {
  mode: "brand" | "settings";
  currentUserRole: AdminRole;
  notify: (type: "success" | "error", text: string) => void;
}) {
  const router = useRouter();
  const [config, setConfig] = useState<SiteConfigData | null>(null);
  const [hasDraft, setHasDraft] = useState(false);
  const [saving, setSaving] = useState(false);

  // Backups & Users (for settings mode)
  const [backups, setBackups] = useState<CmsBackup[]>([]);
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [legalSlug, setLegalSlug] = useState<"privacy-policy" | "terms" | "refund-policy">("privacy-policy");
  const [legalPage, setLegalPage] = useState<LegalPageData | null>(null);
  const [newUser, setNewUser] = useState({ email: "", fullName: "", password: "", role: "editor" as AdminRole });
  const [restoreTarget, setRestoreTarget] = useState<CmsBackup | null>(null);
  const [pwForm, setPwForm] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });
  const [resetPasswords, setResetPasswords] = useState<Record<string, string>>({});

  async function loadConfig() {
    const res = await fetch("/api/admin/site-config");
    if (res.ok) {
      const data = await res.json();
      setConfig(data.draft);
      setHasDraft(Boolean(data.hasUnpublishedChanges));
    }
  }

  async function loadExtras() {
    const [bRes, uRes] = await Promise.all([
      fetch("/api/admin/backups"),
      fetch("/api/admin/users"),
    ]);
    if (bRes.ok) setBackups((await bRes.json()).backups || []);
    if (uRes.ok) setUsers((await uRes.json()).users || []);
  }

  async function loadLegal(slug: string) {
    const res = await fetch(`/api/admin/pages/${slug}`);
    if (res.ok) {
      const data = await res.json();
      setLegalPage(data.data);
    }
  }

  useEffect(() => {
    loadConfig();
    if (mode === "settings") {
      loadExtras();
      loadLegal(legalSlug);
    }
  }, [mode, legalSlug]);

  async function saveConfig(publishNow: boolean) {
    if (!config) return;
    setSaving(true);
    const res = await fetch("/api/admin/site-config", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: config, publishNow }),
    });
    setSaving(false);
    if (res.ok) {
      const d = await res.json();
      setHasDraft(Boolean(d.hasUnpublishedChanges));
      if (publishNow) {
        const accent = normalizeHex(config.brand.accentColor, "#BD1622");
        const bg = normalizeHex(config.brand.backgroundColor, "#000000");
        document.documentElement.dataset.theme = isDarkSurface(bg) ? "dark" : "light";
        document.documentElement.style.setProperty("--ns-accent", accent);
        document.documentElement.style.setProperty("--ns-accent-rgb", hexToRgbTuple(accent));
        document.documentElement.style.setProperty("--ns-accent-ink", getContrastInk(accent));
        document.documentElement.style.setProperty("--ns-bg", bg);
        document.documentElement.style.setProperty(
          "--ns-font-primary",
          resolvePrimaryFontVar(config.brand.fontPrimary)
        );
        document.documentElement.style.setProperty(
          "--ns-font-editorial",
          resolveEditorialFontVar(config.brand.fontEditorial)
        );
        router.refresh();
      }
      notify("success", publishNow ? "Brand & site settings published live!" : "Draft saved.");
    } else {
      notify("error", "Failed to save settings.");
    }
  }

  async function saveLegal() {
    if (!legalPage) return;
    const res = await fetch(`/api/admin/pages/${legalSlug}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: legalPage, publishNow: true }),
    });
    if (res.ok) notify("success", "Legal page saved and published.");
    else notify("error", "Unable to save legal page.");
  }

  async function handleCreateBackup() {
    const res = await fetch("/api/admin/backups", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ label: `Snapshot ${new Date().toLocaleString()}` }),
    });
    if (res.ok) {
      notify("success", "Backup snapshot created.");
      loadExtras();
    } else {
      notify("error", "Could not create backup.");
    }
  }

  async function handleRestoreBackup() {
    if (!restoreTarget) return;
    const res = await fetch("/api/admin/backups", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "restore", backupId: restoreTarget.id }),
    });
    setRestoreTarget(null);
    if (res.ok) {
      notify("success", "Website restored from backup snapshot!");
      loadConfig();
    } else {
      notify("error", "Restore failed.");
    }
  }

  async function handleCreateUser(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newUser),
    });
    if (res.ok) {
      notify("success", "Admin user created.");
      setNewUser({ email: "", fullName: "", password: "", role: "editor" });
      loadExtras();
    } else {
      const d = await res.json();
      notify("error", d.error || "Failed to add user.");
    }
  }

  async function handleChangePassword(e: React.FormEvent) {
    e.preventDefault();
    if (pwForm.newPassword.length < 6) {
      notify("error", "New password must be at least 6 characters.");
      return;
    }
    if (pwForm.newPassword !== pwForm.confirmPassword) {
      notify("error", "New password and confirmation do not match.");
      return;
    }
    const res = await fetch("/api/auth/change-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        currentPassword: pwForm.currentPassword,
        newPassword: pwForm.newPassword,
      }),
    });
    const d = await res.json().catch(() => ({}));
    if (res.ok) {
      notify("success", "Your password has been updated.");
      setPwForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } else {
      notify("error", d.error || "Could not update password.");
    }
  }

  async function handleUpdateUser(id: string, payload: { role?: AdminRole; isActive?: boolean; resetPassword?: string }) {
    const res = await fetch("/api/admin/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...payload }),
    });
    const d = await res.json().catch(() => ({}));
    if (res.ok) {
      notify("success", payload.resetPassword ? "User password reset." : "User updated.");
      if (payload.resetPassword) {
        setResetPasswords((prev) => ({ ...prev, [id]: "" }));
      }
      loadExtras();
    } else {
      notify("error", d.error || "Failed to update user.");
    }
  }

  if (!config) {
    return <div className="h-64 animate-pulse rounded-2xl bg-zinc-900/50" />;
  }

  if (mode === "brand") {
    return (
      <div className="space-y-6">
        <PublishBar
          hasDraftChanges={hasDraft}
          saving={saving}
          previewHref="/"
          onSaveDraft={() => saveConfig(false)}
          onPublish={() => saveConfig(true)}
        />

        <AdminCard
          title="Prebuilt Website Design Themes"
          description="Switch your entire public website theme — planetary horizon, SVG cables, buttons, and highlights — in one click, or customize any color below."
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {BRAND_THEME_PRESETS.map((preset) => {
              const isSelected =
                normalizeHex(config.brand.accentColor) ===
                  normalizeHex(preset.accentColor) &&
                normalizeHex(config.brand.backgroundColor) ===
                  normalizeHex(preset.backgroundColor);
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() =>
                    setConfig({
                      ...config,
                      brand: {
                        ...config.brand,
                        accentColor: preset.accentColor,
                        backgroundColor: preset.backgroundColor,
                        fontPrimary: preset.fontPrimary,
                        fontEditorial: preset.fontEditorial,
                      },
                    })
                  }
                  className={`group relative rounded-2xl border p-4 text-left transition ${
                    isSelected
                      ? "border-white bg-zinc-900/90 shadow-lg"
                      : "border-zinc-800 bg-zinc-900/40 hover:border-zinc-600"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-5 w-5 rounded-full border border-white/20"
                        style={{
                          backgroundColor: preset.accentColor,
                          boxShadow: `0 0 14px ${preset.accentColor}66`,
                        }}
                      />
                      <span
                        className="h-5 w-5 rounded-full border border-white/20"
                        style={{ backgroundColor: preset.backgroundColor }}
                      />
                    </div>
                    {isSelected && (
                      <span
                        className="flex h-5 w-5 items-center justify-center rounded-full"
                        style={{
                          backgroundColor: preset.accentColor,
                          color: getContrastInk(preset.accentColor),
                        }}
                      >
                        <Check className="h-3 w-3" />
                      </span>
                    )}
                  </div>
                  <div className="mt-3 text-xs font-semibold text-white">
                    {preset.name}
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-zinc-400">
                    {preset.subtitle}
                  </p>
                  <div className="mt-2.5 font-mono text-[10px] text-zinc-500">
                    {preset.accentColor} · {preset.backgroundColor}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Live Theme Swatch Preview */}
          {(() => {
            const previewBg = normalizeHex(config.brand.backgroundColor, "#FFFFFF");
            const isLight = getContrastInk(previewBg) === "#000000";
            return (
          <div
            className="relative mt-5 overflow-hidden rounded-2xl border border-zinc-800 p-6 text-center"
            style={{ backgroundColor: previewBg }}
          >
            <div
              className="pointer-events-none absolute -bottom-16 left-1/2 h-32 w-3/4 -translate-x-1/2 rounded-[100%]"
              style={{
                background: `radial-gradient(ellipse at 50% 0%, rgba(${hexToRgbTuple(
                  config.brand.accentColor
                )}, 0.45) 0%, transparent 70%)`,
                filter: "blur(18px)",
              }}
            />
            <span
              className={`relative z-10 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] ${
                isLight
                  ? "border-black/15 bg-black/5 text-zinc-800"
                  : "border-white/10 bg-white/5 text-zinc-200"
              }`}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: normalizeHex(config.brand.accentColor) }}
              />
              Live Theme Preview ({normalizeHex(config.brand.accentColor)})
            </span>
            <h3
              className={`relative z-10 mt-3 text-lg font-semibold ${
                isLight ? "text-zinc-950" : "text-white"
              }`}
              style={{ fontFamily: `${resolvePrimaryFontVar(config.brand.fontPrimary)}, sans-serif` }}
            >
              {config.brand.agencyName}{" "}
              <span
                className="italic font-normal"
                style={{
                  color: normalizeHex(config.brand.accentColor),
                  fontFamily: `${resolveEditorialFontVar(config.brand.fontEditorial)}, Georgia, serif`,
                }}
              >
                Growth Studio
              </span>
            </h3>
            <p
              className={`relative z-10 mt-1 text-[11px] ${
                isLight ? "text-zinc-600" : "text-zinc-400"
              }`}
              style={{ fontFamily: `${resolvePrimaryFontVar(config.brand.fontPrimary)}, sans-serif` }}
            >
              {config.brand.fontPrimary} + {config.brand.fontEditorial}
            </p>
            <div className="relative z-10 mt-4 flex justify-center gap-2">
              <span
                className="rounded-full px-4 py-1.5 text-xs font-semibold"
                style={{
                  backgroundColor: normalizeHex(config.brand.accentColor),
                  color: getContrastInk(config.brand.accentColor),
                }}
              >
                Primary CTA
              </span>
              <span
                className={`rounded-full border px-4 py-1.5 text-xs font-medium ${
                  isLight ? "text-zinc-900" : "text-white"
                }`}
                style={{ borderColor: `${normalizeHex(config.brand.accentColor)}66` }}
              >
                Glass Pill
              </span>
            </div>
          </div>
            );
          })()}
        </AdminCard>

        <AdminCard title="Brand Identity & Visual Tokens" description="Update your agency name, logo, tagline, and fine-tune custom brand colors.">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Agency Name">
              <input
                className={inputCls}
                value={config.brand.agencyName}
                onChange={(e) => setConfig({ ...config, brand: { ...config.brand, agencyName: e.target.value } })}
              />
            </Field>
            <Field label="Brand Tagline">
              <input
                className={inputCls}
                value={config.brand.tagline}
                onChange={(e) => setConfig({ ...config, brand: { ...config.brand, tagline: e.target.value } })}
              />
            </Field>
            <div className="sm:col-span-2">
              <MediaPickerField
                label="Brand Logo"
                folder="brand"
                value={config.brand.logoUrl}
                onChange={(url) => setConfig({ ...config, brand: { ...config.brand, logoUrl: url } })}
              />
            </div>
            <Field label="Custom Accent Color">
              <div className="flex gap-2">
                <input
                  type="color"
                  value={normalizeHex(config.brand.accentColor)}
                  onChange={(e) => setConfig({ ...config, brand: { ...config.brand, accentColor: e.target.value } })}
                  className="h-10 w-14 rounded-lg border border-zinc-800 bg-zinc-900 p-1"
                />
                <input
                  className={inputCls}
                  value={config.brand.accentColor}
                  onChange={(e) => setConfig({ ...config, brand: { ...config.brand, accentColor: e.target.value } })}
                />
              </div>
            </Field>
            <Field label="Canvas Background Color">
              <div className="flex gap-2">
                <input
                  type="color"
                  value={normalizeHex(config.brand.backgroundColor, "#000000")}
                  onChange={(e) => setConfig({ ...config, brand: { ...config.brand, backgroundColor: e.target.value } })}
                  className="h-10 w-14 rounded-lg border border-zinc-800 bg-zinc-900 p-1"
                />
                <input
                  className={inputCls}
                  value={config.brand.backgroundColor}
                  onChange={(e) => setConfig({ ...config, brand: { ...config.brand, backgroundColor: e.target.value } })}
                />
              </div>
            </Field>
            <Field label="Primary Text Font (Headings & Body)">
              <select
                className={inputCls}
                value={config.brand.fontPrimary}
                onChange={(e) => setConfig({ ...config, brand: { ...config.brand, fontPrimary: e.target.value } })}
              >
                {PRIMARY_FONT_OPTIONS.map((f) => (
                  <option key={f.name} value={f.name}>
                    {f.label} — {f.vibe}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Editorial Accent Font (Italic Serif Highlights)">
              <select
                className={inputCls}
                value={config.brand.fontEditorial}
                onChange={(e) => setConfig({ ...config, brand: { ...config.brand, fontEditorial: e.target.value } })}
              >
                {EDITORIAL_FONT_OPTIONS.map((f) => (
                  <option key={f.name} value={f.name}>
                    {f.label} — {f.vibe}
                  </option>
                ))}
              </select>
            </Field>
          </div>
        </AdminCard>

        <AdminCard title="Contact Information & Social Links">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Contact Email">
              <input
                className={inputCls}
                value={config.contact.email}
                onChange={(e) => setConfig({ ...config, contact: { ...config.contact, email: e.target.value } })}
              />
            </Field>
            <Field label="Phone / WhatsApp">
              <input
                className={inputCls}
                value={config.contact.phone}
                onChange={(e) => setConfig({ ...config, contact: { ...config.contact, phone: e.target.value } })}
              />
            </Field>
            <Field label="Studio Address">
              <input
                className={inputCls}
                value={config.contact.address}
                onChange={(e) => setConfig({ ...config, contact: { ...config.contact, address: e.target.value } })}
              />
            </Field>
            <Field label="Reply SLA Text">
              <input
                className={inputCls}
                value={config.contact.replySlaText}
                onChange={(e) => setConfig({ ...config, contact: { ...config.contact, replySlaText: e.target.value } })}
              />
            </Field>
          </div>

          <div className="mt-6 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-zinc-300">Social Media Links</span>
              <button
                type="button"
                onClick={() =>
                  setConfig({
                    ...config,
                    footer: {
                      ...config.footer,
                      socialLinks: [...config.footer.socialLinks, { platform: "Instagram", url: "https://" }],
                    },
                  })
                }
                className="inline-flex h-8 items-center gap-1 rounded-lg border border-zinc-700 px-2.5 text-xs text-zinc-200 hover:border-ns-accent"
              >
                <Plus className="h-3.5 w-3.5" /> Add social
              </button>
            </div>
            {config.footer.socialLinks.map((soc, idx) => (
              <div key={idx} className="grid grid-cols-12 gap-2">
                <input
                  className={`${inputCls} col-span-4`}
                  placeholder="Platform"
                  value={soc.platform}
                  onChange={(e) => {
                    const next = [...config.footer.socialLinks];
                    next[idx] = { ...soc, platform: e.target.value };
                    setConfig({ ...config, footer: { ...config.footer, socialLinks: next } });
                  }}
                />
                <input
                  className={`${inputCls} col-span-7`}
                  placeholder="https://..."
                  value={soc.url}
                  onChange={(e) => {
                    const next = [...config.footer.socialLinks];
                    next[idx] = { ...soc, url: e.target.value };
                    setConfig({ ...config, footer: { ...config.footer, socialLinks: next } });
                  }}
                />
                <button
                  type="button"
                  onClick={() => {
                    const next = config.footer.socialLinks.filter((_, i) => i !== idx);
                    setConfig({ ...config, footer: { ...config.footer, socialLinks: next } });
                  }}
                  className="col-span-1 flex items-center justify-center rounded-lg border border-zinc-800 text-zinc-400 hover:text-red-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </AdminCard>

        <AdminCard title="Navigation, Mega-Menu, Footer & Default SEO">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Navbar Primary CTA Label">
              <input
                className={inputCls}
                value={config.navigation.ctaLabel}
                onChange={(e) => setConfig({ ...config, navigation: { ...config.navigation, ctaLabel: e.target.value } })}
              />
            </Field>
            <Field label="Navbar Primary CTA Link">
              <input
                className={inputCls}
                value={config.navigation.ctaHref}
                onChange={(e) => setConfig({ ...config, navigation: { ...config.navigation, ctaHref: e.target.value } })}
              />
            </Field>
            <Field label="Login Button Label">
              <input
                className={inputCls}
                value={config.navigation.loginLabel}
                onChange={(e) => setConfig({ ...config, navigation: { ...config.navigation, loginLabel: e.target.value } })}
              />
            </Field>
            <Field label="Mega Menu Title">
              <input
                className={inputCls}
                value={config.navigation.megaMenuTitle}
                onChange={(e) => setConfig({ ...config, navigation: { ...config.navigation, megaMenuTitle: e.target.value } })}
              />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Mega Menu Subtitle">
                <input
                  className={inputCls}
                  value={config.navigation.megaMenuSubtitle}
                  onChange={(e) => setConfig({ ...config, navigation: { ...config.navigation, megaMenuSubtitle: e.target.value } })}
                />
              </Field>
            </div>
            <Field label="Footer Newsletter Heading">
              <input
                className={inputCls}
                value={config.footer.newsletterTitle}
                onChange={(e) => setConfig({ ...config, footer: { ...config.footer, newsletterTitle: e.target.value } })}
              />
            </Field>
            <Field label="Footer Watermark & Copyright">
              <div className="grid grid-cols-2 gap-2">
                <input
                  className={inputCls}
                  value={config.footer.watermarkText}
                  onChange={(e) => setConfig({ ...config, footer: { ...config.footer, watermarkText: e.target.value } })}
                />
                <input
                  className={inputCls}
                  value={config.footer.copyrightText}
                  onChange={(e) => setConfig({ ...config, footer: { ...config.footer, copyrightText: e.target.value } })}
                />
              </div>
            </Field>
          </div>

          <div className="mt-6 space-y-2 border-t border-zinc-800 pt-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-zinc-300">Top Navigation Menu Links</span>
              <button
                type="button"
                onClick={() =>
                  setConfig({
                    ...config,
                    navigation: {
                      ...config.navigation,
                      items: [...config.navigation.items, { label: "New Link", href: "/services" }],
                    },
                  })
                }
                className="inline-flex h-8 items-center gap-1 rounded-lg border border-zinc-700 px-2.5 text-xs text-zinc-200 hover:border-ns-accent"
              >
                <Plus className="h-3.5 w-3.5" /> Add link
              </button>
            </div>
            {config.navigation.items.map((nav, idx) => (
              <div key={idx} className="grid grid-cols-12 gap-2">
                <input
                  className={`${inputCls} col-span-5`}
                  placeholder="Label"
                  value={nav.label}
                  onChange={(e) => {
                    const next = [...config.navigation.items];
                    next[idx] = { ...nav, label: e.target.value };
                    setConfig({ ...config, navigation: { ...config.navigation, items: next } });
                  }}
                />
                <input
                  className={`${inputCls} col-span-6`}
                  placeholder="/path"
                  value={nav.href}
                  onChange={(e) => {
                    const next = [...config.navigation.items];
                    next[idx] = { ...nav, href: e.target.value };
                    setConfig({ ...config, navigation: { ...config.navigation, items: next } });
                  }}
                />
                <button
                  type="button"
                  onClick={() => {
                    const next = config.navigation.items.filter((_, i) => i !== idx);
                    setConfig({ ...config, navigation: { ...config.navigation, items: next } });
                  }}
                  className="col-span-1 flex items-center justify-center rounded-lg border border-zinc-800 text-zinc-400 hover:text-red-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 border-t border-zinc-800 pt-5 sm:grid-cols-2">
            <Field label="Default SEO Title Suffix">
              <input
                className={inputCls}
                value={config.seoDefaults.siteTitleSuffix}
                onChange={(e) => setConfig({ ...config, seoDefaults: { ...config.seoDefaults, siteTitleSuffix: e.target.value } })}
              />
            </Field>
            <MediaPickerField
              label="Default Social / OG Image"
              value={config.seoDefaults.defaultOgImage}
              onChange={(val) => setConfig({ ...config, seoDefaults: { ...config.seoDefaults, defaultOgImage: val } })}
            />
            <div className="sm:col-span-2">
              <Field label="Default Meta Description">
                <textarea
                  rows={2}
                  className={textareaCls}
                  value={config.seoDefaults.defaultDescription}
                  onChange={(e) => setConfig({ ...config, seoDefaults: { ...config.seoDefaults, defaultDescription: e.target.value } })}
                />
              </Field>
            </div>
          </div>
        </AdminCard>
      </div>
    );
  }

  // Mode: Website Settings, Popup, Announcement, Maintenance, Legal, Backups, Users
  return (
    <div className="space-y-6">
      <PublishBar
        hasDraftChanges={hasDraft}
        saving={saving}
        previewHref="/"
        onSaveDraft={() => saveConfig(false)}
        onPublish={() => saveConfig(true)}
      />

      <AdminCard title="Lead-Capture Popup Modal" description="Enable, disable, or customize the lead popup modal shown to visitors.">
        <div className="mb-4 flex items-center gap-3">
          <input
            id="modal-enabled"
            type="checkbox"
            checked={config.leadModal.enabled}
            onChange={(e) => setConfig({ ...config, leadModal: { ...config.leadModal, enabled: e.target.checked } })}
            className="h-4 w-4 accent-ns-accent"
          />
          <label htmlFor="modal-enabled" className="text-xs font-medium text-white">
            Auto-open lead capture modal for first-time visitors
          </label>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Modal Heading">
            <input
              className={inputCls}
              value={config.leadModal.heading}
              onChange={(e) => setConfig({ ...config, leadModal: { ...config.leadModal, heading: e.target.value } })}
            />
          </Field>
          <Field label="Auto-open delay (milliseconds)">
            <input
              type="number"
              className={inputCls}
              value={config.leadModal.autoOpenDelayMs}
              onChange={(e) =>
                setConfig({
                  ...config,
                  leadModal: { ...config.leadModal, autoOpenDelayMs: Number(e.target.value) || 6500 },
                })
              }
            />
          </Field>
          <Field label="Badge Text">
            <input
              className={inputCls}
              value={config.leadModal.badgeText}
              onChange={(e) => setConfig({ ...config, leadModal: { ...config.leadModal, badgeText: e.target.value } })}
            />
          </Field>
          <Field label="Submit Button Label">
            <input
              className={inputCls}
              value={config.leadModal.submitLabel}
              onChange={(e) => setConfig({ ...config, leadModal: { ...config.leadModal, submitLabel: e.target.value } })}
            />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Modal Subheading">
              <textarea
                rows={2}
                className={textareaCls}
                value={config.leadModal.subheading}
                onChange={(e) => setConfig({ ...config, leadModal: { ...config.leadModal, subheading: e.target.value } })}
              />
            </Field>
          </div>
        </div>
      </AdminCard>

      <AdminCard title="Announcement Banner, Maintenance Mode & Analytics">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="space-y-3 rounded-xl border border-zinc-800 p-4">
            <label className="flex items-center gap-2.5 text-xs font-semibold text-white">
              <input
                type="checkbox"
                checked={config.announcementBar.enabled}
                onChange={(e) =>
                  setConfig({ ...config, announcementBar: { ...config.announcementBar, enabled: e.target.checked } })
                }
                className="h-4 w-4 accent-ns-accent"
              />
              Show top Announcement Bar
            </label>
            <input
              className={inputCls}
              placeholder="Announcement message"
              value={config.announcementBar.text}
              onChange={(e) => setConfig({ ...config, announcementBar: { ...config.announcementBar, text: e.target.value } })}
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                className={inputCls}
                placeholder="CTA label"
                value={config.announcementBar.ctaLabel}
                onChange={(e) =>
                  setConfig({ ...config, announcementBar: { ...config.announcementBar, ctaLabel: e.target.value } })
                }
              />
              <input
                className={inputCls}
                placeholder="/contact"
                value={config.announcementBar.ctaHref}
                onChange={(e) =>
                  setConfig({ ...config, announcementBar: { ...config.announcementBar, ctaHref: e.target.value } })
                }
              />
            </div>
          </div>

          <div className="space-y-3 rounded-xl border border-zinc-800 p-4">
            <label className="flex items-center gap-2.5 text-xs font-semibold text-amber-300">
              <input
                type="checkbox"
                checked={config.maintenanceMode.enabled}
                onChange={(e) =>
                  setConfig({ ...config, maintenanceMode: { ...config.maintenanceMode, enabled: e.target.checked } })
                }
                className="h-4 w-4 accent-amber-400"
              />
              Enable Maintenance Mode (public site pauses)
            </label>
            <input
              className={inputCls}
              value={config.maintenanceMode.title}
              onChange={(e) =>
                setConfig({ ...config, maintenanceMode: { ...config.maintenanceMode, title: e.target.value } })
              }
            />
            <input
              className={inputCls}
              value={config.maintenanceMode.message}
              onChange={(e) =>
                setConfig({ ...config, maintenanceMode: { ...config.maintenanceMode, message: e.target.value } })
              }
            />
          </div>

          <Field label="Google Analytics Measurement ID (Optional)">
            <input
              className={inputCls}
              placeholder="G-XXXXXXXXXX"
              value={config.seoDefaults.googleAnalyticsId}
              onChange={(e) =>
                setConfig({ ...config, seoDefaults: { ...config.seoDefaults, googleAnalyticsId: e.target.value } })
              }
            />
          </Field>
          <Field label="Meta Pixel ID (Optional)">
            <input
              className={inputCls}
              placeholder="1234567890"
              value={config.seoDefaults.metaPixelId}
              onChange={(e) =>
                setConfig({ ...config, seoDefaults: { ...config.seoDefaults, metaPixelId: e.target.value } })
              }
            />
          </Field>
        </div>
      </AdminCard>

      {/* Legal Pages Editor */}
      <AdminCard
        title="Legal & Policy Pages"
        actions={
          <div className="flex gap-1.5">
            {(["privacy-policy", "terms", "refund-policy"] as const).map((slug) => (
              <button
                key={slug}
                type="button"
                onClick={() => setLegalSlug(slug)}
                className={`h-8 rounded-lg px-3 text-xs font-medium ${
                  legalSlug === slug ? "bg-ns-accent text-black" : "bg-zinc-900 text-zinc-400"
                }`}
              >
                {slug}
              </button>
            ))}
          </div>
        }
      >
        {legalPage && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Page Title">
                <input
                  className={inputCls}
                  value={legalPage.title}
                  onChange={(e) => setLegalPage({ ...legalPage, title: e.target.value })}
                />
              </Field>
              <Field label="Last Updated">
                <input
                  className={inputCls}
                  value={legalPage.lastUpdated}
                  onChange={(e) => setLegalPage({ ...legalPage, lastUpdated: e.target.value })}
                />
              </Field>
            </div>
            {legalPage.sections.map((sec, idx) => (
              <div key={idx} className="space-y-2 rounded-xl border border-zinc-800 p-4">
                <input
                  className={inputCls}
                  value={sec.heading}
                  onChange={(e) => {
                    const next = [...legalPage.sections];
                    next[idx] = { ...sec, heading: e.target.value };
                    setLegalPage({ ...legalPage, sections: next });
                  }}
                />
                <textarea
                  rows={2}
                  className={textareaCls}
                  value={sec.body}
                  onChange={(e) => {
                    const next = [...legalPage.sections];
                    next[idx] = { ...sec, body: e.target.value };
                    setLegalPage({ ...legalPage, sections: next });
                  }}
                />
              </div>
            ))}
            <button
              type="button"
              onClick={saveLegal}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-ns-accent px-4 text-xs font-semibold text-black hover:bg-white"
            >
              <Save className="h-3.5 w-3.5" /> Save Legal Page
            </button>
          </div>
        )}
      </AdminCard>

      {/* Backup & Recovery */}
      <AdminCard
        title="Backup & Recovery Snapshots"
        description="Save full snapshots of your website content and restore instantly if needed."
        actions={
          <button
            type="button"
            onClick={handleCreateBackup}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-white px-3.5 text-xs font-semibold text-black hover:bg-ns-accent"
          >
            <Plus className="h-3.5 w-3.5" /> Create Backup Now
          </button>
        }
      >
        {backups.length === 0 ? (
          <p className="text-xs text-zinc-500">No backups created yet. Click &ldquo;Create Backup Now&rdquo; to save a restore point.</p>
        ) : (
          <div className="space-y-2">
            {backups.map((b) => (
              <div
                key={b.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-900/50 px-4 py-3 text-xs"
              >
                <div>
                  <div className="font-semibold text-white">{b.label}</div>
                  <div className="text-[11px] text-zinc-500">
                    By {b.createdBy} · {new Date(b.createdAt).toLocaleString()}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setRestoreTarget(b)}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-zinc-700 px-3 text-xs text-zinc-200 hover:border-ns-accent"
                >
                  <ArchiveRestore className="h-3.5 w-3.5 text-ns-accent" />
                  <span>Restore</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </AdminCard>

      {/* Own Account Security */}
      <AdminCard
        title="Account Security — Change Password"
        description="Update your own NextStep CMS login password."
      >
        <form onSubmit={handleChangePassword} className="grid grid-cols-1 gap-3 sm:grid-cols-4">
          <input
            required
            type="password"
            placeholder="Current password"
            className={inputCls}
            value={pwForm.currentPassword}
            onChange={(e) => setPwForm({ ...pwForm, currentPassword: e.target.value })}
          />
          <input
            required
            type="password"
            placeholder="New password (6+ chars)"
            className={inputCls}
            value={pwForm.newPassword}
            onChange={(e) => setPwForm({ ...pwForm, newPassword: e.target.value })}
          />
          <input
            required
            type="password"
            placeholder="Confirm new password"
            className={inputCls}
            value={pwForm.confirmPassword}
            onChange={(e) => setPwForm({ ...pwForm, confirmPassword: e.target.value })}
          />
          <button
            type="submit"
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3 text-xs font-semibold text-white hover:border-ns-accent"
          >
            <KeyRound className="h-3.5 w-3.5 text-ns-accent" /> Update Password
          </button>
        </form>
      </AdminCard>

      {/* RBAC Admin Users */}
      {currentUserRole === "super_admin" && (
        <AdminCard
          title="Admin Team & Role Permissions"
          description="Control who can log into the NextStep CMS, update roles, toggle status, or reset passwords."
        >
          <div className="mb-6 space-y-2">
            {users.map((u) => (
              <div
                key={u.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-3 text-xs"
              >
                <div className="flex items-center gap-2.5">
                  <Shield className="h-4 w-4 text-ns-accent" />
                  <div>
                    <div className="font-semibold text-white">
                      {u.fullName}{" "}
                      {!u.isActive && <span className="ml-1 text-[10px] text-amber-400">(Suspended)</span>}
                    </div>
                    <div className="text-[11px] text-zinc-400">{u.email}</div>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    aria-label={`Role for ${u.email}`}
                    className="h-8 rounded-lg border border-zinc-800 bg-zinc-950 px-2 text-[11px] text-ns-accent"
                    value={u.role}
                    onChange={(e) => handleUpdateUser(u.id, { role: e.target.value as AdminRole })}
                  >
                    <option value="viewer">Viewer</option>
                    <option value="editor">Editor</option>
                    <option value="admin">Admin</option>
                    <option value="super_admin">Super Admin</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => handleUpdateUser(u.id, { isActive: !u.isActive })}
                    className="h-8 rounded-lg border border-zinc-800 px-2.5 text-[11px] text-zinc-300 hover:border-zinc-600"
                  >
                    {u.isActive ? "Suspend" : "Activate"}
                  </button>
                  <div className="flex items-center gap-1">
                    <input
                      type="password"
                      placeholder="New pass (6+)"
                      className="h-8 w-28 rounded-lg border border-zinc-800 bg-zinc-950 px-2 text-[11px] text-white"
                      value={resetPasswords[u.id] || ""}
                      onChange={(e) => setResetPasswords((prev) => ({ ...prev, [u.id]: e.target.value }))}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const pw = (resetPasswords[u.id] || "").trim();
                        if (pw.length < 6) {
                          notify("error", "Reset password must be at least 6 characters.");
                          return;
                        }
                        handleUpdateUser(u.id, { resetPassword: pw });
                      }}
                      className="h-8 rounded-lg border border-zinc-700 px-2.5 text-[11px] text-zinc-200 hover:border-ns-accent"
                    >
                      Reset Pass
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleCreateUser} className="grid grid-cols-1 gap-3 border-t border-zinc-800 pt-4 sm:grid-cols-5">
            <input
              required
              placeholder="Full name"
              className={inputCls}
              value={newUser.fullName}
              onChange={(e) => setNewUser({ ...newUser, fullName: e.target.value })}
            />
            <input
              required
              type="email"
              placeholder="Email"
              className={inputCls}
              value={newUser.email}
              onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
            />
            <input
              required
              type="password"
              placeholder="Password (6+ chars)"
              className={inputCls}
              value={newUser.password}
              onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
            />
            <select
              className={inputCls}
              value={newUser.role}
              onChange={(e) => setNewUser({ ...newUser, role: e.target.value as AdminRole })}
            >
              <option value="editor">Editor</option>
              <option value="admin">Admin</option>
              <option value="viewer">Viewer</option>
              <option value="super_admin">Super Admin</option>
            </select>
            <button
              type="submit"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-ns-accent px-3 text-xs font-semibold text-black hover:bg-white"
            >
              <UserPlus className="h-3.5 w-3.5" /> Add User
            </button>
          </form>
        </AdminCard>
      )}

      <ConfirmDialog
        open={Boolean(restoreTarget)}
        title="Restore Snapshot"
        confirmLabel="Restore Snapshot"
        message={`Restore website content to "${restoreTarget?.label}"? Current unpublished edits will be replaced.`}
        onConfirm={handleRestoreBackup}
        onCancel={() => setRestoreTarget(null)}
      />
    </div>
  );
}
