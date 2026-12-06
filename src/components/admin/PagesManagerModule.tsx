"use client";

import React, { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import type { AboutPageData, ContactPageData, HomepageData } from "@/types/cms";
import { DEFAULT_ABOUT_PAGE, DEFAULT_HOMEPAGE } from "@/lib/default-seed";
import {
  AdminCard,
  Field,
  MediaPickerField,
  PublishBar,
  inputCls,
  textareaCls,
} from "@/components/admin/AdminPrimitives";

export function PagesManagerModule({
  pageSlug,
  notify,
}: {
  pageSlug: "home" | "about" | "contact";
  notify: (type: "success" | "error", text: string) => void;
}) {
  const [home, setHome] = useState<HomepageData | null>(null);
  const [about, setAbout] = useState<AboutPageData | null>(null);
  const [contact, setContact] = useState<ContactPageData | null>(null);
  const [hasDraft, setHasDraft] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function load() {
      const res = await fetch(`/api/admin/pages/${pageSlug}`);
      if (res.ok) {
        const d = await res.json();
        setHasDraft(Boolean(d.hasUnpublishedChanges));
        if (pageSlug === "home") setHome(d.data);
        else if (pageSlug === "about") setAbout(d.data);
        else setContact(d.data);
      }
    }
    load();
  }, [pageSlug]);

  async function save(publishNow: boolean) {
    setSaving(true);
    const payload = pageSlug === "home" ? home : pageSlug === "about" ? about : contact;
    const res = await fetch(`/api/admin/pages/${pageSlug}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: payload, publishNow }),
    });
    setSaving(false);
    if (res.ok) {
      const d = await res.json();
      setHasDraft(Boolean(d.hasUnpublishedChanges));
      notify("success", publishNow ? `/${pageSlug === "home" ? "" : pageSlug} published live!` : "Draft saved.");
    } else {
      notify("error", "Failed to save changes.");
    }
  }

  if (pageSlug === "home") {
    if (!home) return <div className="h-64 animate-pulse rounded-2xl bg-zinc-900/50" />;

    return (
      <div className="space-y-6">
        <PublishBar
          hasDraftChanges={hasDraft}
          saving={saving}
          previewHref="/"
          onSaveDraft={() => save(false)}
          onPublish={() => save(true)}
        />

        {/* Hero Section */}
        <AdminCard title="1. Cosmic Hero Section">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Hero Badge">
              <input
                className={inputCls}
                value={home.hero.badge}
                onChange={(e) => setHome({ ...home, hero: { ...home.hero, badge: e.target.value } })}
              />
            </Field>
            <Field label="Primary CTA Label & Link">
              <div className="grid grid-cols-2 gap-2">
                <input
                  className={inputCls}
                  value={home.hero.ctaLabel}
                  onChange={(e) => setHome({ ...home, hero: { ...home.hero, ctaLabel: e.target.value } })}
                />
                <input
                  className={inputCls}
                  value={home.hero.ctaHref}
                  onChange={(e) => setHome({ ...home, hero: { ...home.hero, ctaHref: e.target.value } })}
                />
              </div>
            </Field>
            <Field label="Headline (White)">
              <input
                className={inputCls}
                value={home.hero.headline}
                onChange={(e) => setHome({ ...home, hero: { ...home.hero, headline: e.target.value } })}
              />
            </Field>
            <Field label="Headline Accent (Editorial Lime)">
              <input
                className={inputCls}
                value={home.hero.headlineAccent}
                onChange={(e) => setHome({ ...home, hero: { ...home.hero, headlineAccent: e.target.value } })}
              />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Hero Subheadline">
                <textarea
                  rows={2}
                  className={textareaCls}
                  value={home.hero.subheadline}
                  onChange={(e) => setHome({ ...home, hero: { ...home.hero, subheadline: e.target.value } })}
                />
              </Field>
            </div>
            <MediaPickerField
              label="Optional Background Image"
              value={home.hero.backgroundImageUrl}
              onChange={(url) => setHome({ ...home, hero: { ...home.hero, backgroundImageUrl: url } })}
            />
            <MediaPickerField
              label="Optional Background Video (MP4)"
              value={home.hero.backgroundVideoUrl}
              onChange={(url) => setHome({ ...home, hero: { ...home.hero, backgroundVideoUrl: url } })}
            />
          </div>
        </AdminCard>

        {/* Trusted Brands Logo Marquee */}
        <AdminCard
          title="1A. Trusted Brands Logo Strip (Hero Marquee)"
          actions={
            <button
              type="button"
              onClick={() => {
                const current = home.trustedBrands || DEFAULT_HOMEPAGE.trustedBrands || [];
                setHome({
                  ...home,
                  trustedBrands: [
                    ...current,
                    { id: `tb-${Date.now()}`, name: "New Brand", logoUrl: "" },
                  ],
                });
              }}
              className="inline-flex h-8 items-center gap-1 rounded-lg bg-zinc-800 px-3 text-xs text-white hover:bg-ns-accent hover:text-black"
            >
              <Plus className="h-3.5 w-3.5" /> Add Brand
            </button>
          }
        >
          <div className="space-y-4">
            <Field label="Strip Label">
              <input
                className={inputCls}
                value={home.trustedBrandsLabel ?? DEFAULT_HOMEPAGE.trustedBrandsLabel ?? "Trusted by ambitious brands"}
                onChange={(e) => setHome({ ...home, trustedBrandsLabel: e.target.value })}
              />
            </Field>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {(home.trustedBrands || DEFAULT_HOMEPAGE.trustedBrands || []).map((brand, idx) => (
                <div
                  key={brand.id || idx}
                  className="space-y-2.5 rounded-xl border border-zinc-800 bg-zinc-900/40 p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <input
                      className={`${inputCls} h-9`}
                      placeholder="Brand name"
                      value={brand.name}
                      onChange={(e) => {
                        const list = [...(home.trustedBrands || DEFAULT_HOMEPAGE.trustedBrands || [])];
                        list[idx] = { ...brand, name: e.target.value };
                        setHome({ ...home, trustedBrands: list });
                      }}
                    />
                    <button
                      type="button"
                      aria-label={`Remove ${brand.name}`}
                      onClick={() => {
                        const list = (home.trustedBrands || DEFAULT_HOMEPAGE.trustedBrands || []).filter(
                          (_, i) => i !== idx
                        );
                        setHome({ ...home, trustedBrands: list });
                      }}
                      className="rounded-lg border border-zinc-800 p-2 text-zinc-400 hover:border-red-500/40 hover:text-red-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <MediaPickerField
                    label="Brand Logo Image (PNG/SVG/WebP)"
                    value={brand.logoUrl || ""}
                    onChange={(url) => {
                      const list = [...(home.trustedBrands || DEFAULT_HOMEPAGE.trustedBrands || [])];
                      list[idx] = { ...brand, logoUrl: url };
                      setHome({ ...home, trustedBrands: list });
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </AdminCard>

        {/* Ticker Strip & Reality Check ("Your brand isn't failing. It's stuck.") */}
        <AdminCard title="1B. Ticker Strip &amp; Reality Check Section">
          <div className="space-y-4">
            <Field label="Ticker Phrases (comma-separated)">
              <input
                className={inputCls}
                value={(home.tickerItems || DEFAULT_HOMEPAGE.tickerItems || []).join(", ")}
                onChange={(e) =>
                  setHome({
                    ...home,
                    tickerItems: e.target.value
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean),
                  })
                }
              />
            </Field>

            {(() => {
              const stuck = home.stuckSection || DEFAULT_HOMEPAGE.stuckSection!;
              const patchStuck = (patch: Partial<NonNullable<HomepageData["stuckSection"]>>) =>
                setHome({ ...home, stuckSection: { ...stuck, ...patch } });
              return (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="Eyebrow">
                    <input
                      className={inputCls}
                      value={stuck.eyebrow}
                      onChange={(e) => patchStuck({ eyebrow: e.target.value })}
                    />
                  </Field>
                  <Field label="Headline">
                    <input
                      className={inputCls}
                      value={stuck.headline}
                      onChange={(e) => patchStuck({ headline: e.target.value })}
                    />
                  </Field>
                  <Field label="Headline Accent (Crimson)">
                    <input
                      className={inputCls}
                      value={stuck.headlineAccent}
                      onChange={(e) => patchStuck({ headlineAccent: e.target.value })}
                    />
                  </Field>
                  <Field label="Execution Loop Card Title">
                    <input
                      className={inputCls}
                      value={stuck.rightCardTitle}
                      onChange={(e) => patchStuck({ rightCardTitle: e.target.value })}
                    />
                  </Field>
                  <div className="sm:col-span-2">
                    <Field label="Problem Body">
                      <textarea
                        rows={2}
                        className={textareaCls}
                        value={stuck.problemBody}
                        onChange={(e) => patchStuck({ problemBody: e.target.value })}
                      />
                    </Field>
                  </div>
                  <div className="sm:col-span-2">
                    <Field label="NextStep Solution Body">
                      <textarea
                        rows={2}
                        className={textareaCls}
                        value={stuck.solutionBody}
                        onChange={(e) => patchStuck({ solutionBody: e.target.value })}
                      />
                    </Field>
                  </div>
                </div>
              );
            })()}
          </div>
        </AdminCard>

        {/* 3D Services Mosaic */}
        <AdminCard
          title="2. 3D Services Mosaic"
          actions={
            <button
              type="button"
              onClick={() =>
                setHome({
                  ...home,
                  servicesMosaic: {
                    ...home.servicesMosaic,
                    tiles: [...home.servicesMosaic.tiles, { title: "New Capability", category: "Web & AI" }],
                  },
                })
              }
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-zinc-700 px-3 text-xs text-white hover:border-ns-accent"
            >
              <Plus className="h-3.5 w-3.5" /> Add Tile
            </button>
          }
        >
          <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Overlay Heading">
              <input
                className={inputCls}
                value={home.servicesMosaic.title}
                onChange={(e) =>
                  setHome({ ...home, servicesMosaic: { ...home.servicesMosaic, title: e.target.value } })
                }
              />
            </Field>
            <Field label="Overlay Subtitle">
              <input
                className={inputCls}
                value={home.servicesMosaic.subtitle}
                onChange={(e) =>
                  setHome({ ...home, servicesMosaic: { ...home.servicesMosaic, subtitle: e.target.value } })
                }
              />
            </Field>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {home.servicesMosaic.tiles.map((tile, idx) => (
              <div key={idx} className="space-y-1.5 rounded-xl border border-zinc-800 bg-zinc-900/40 p-2.5">
                <div className="flex items-center justify-between gap-1">
                  <input
                    className={`${inputCls} h-8`}
                    value={tile.title}
                    onChange={(e) => {
                      const next = [...home.servicesMosaic.tiles];
                      next[idx] = { ...tile, title: e.target.value };
                      setHome({ ...home, servicesMosaic: { ...home.servicesMosaic, tiles: next } });
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const next = home.servicesMosaic.tiles.filter((_, i) => i !== idx);
                      setHome({ ...home, servicesMosaic: { ...home.servicesMosaic, tiles: next } });
                    }}
                    className="p-1.5 text-zinc-500 hover:text-red-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <input
                  className={`${inputCls} h-7 text-[11px] text-zinc-400`}
                  value={tile.category}
                  onChange={(e) => {
                    const next = [...home.servicesMosaic.tiles];
                    next[idx] = { ...tile, category: e.target.value };
                    setHome({ ...home, servicesMosaic: { ...home.servicesMosaic, tiles: next } });
                  }}
                />
              </div>
            ))}
          </div>
        </AdminCard>

        {/* Launch-Day Timeline */}
        <AdminCard
          title="3. Launch-Day Scroll Timeline"
          actions={
            <button
              type="button"
              onClick={() =>
                setHome({
                  ...home,
                  launchTimeline: {
                    ...home.launchTimeline,
                    milestones: [
                      ...home.launchTimeline.milestones,
                      {
                        id: `tl-${Date.now()}`,
                        title: "New milestone",
                        caption: "Milestone detail",
                        position: home.launchTimeline.milestones.length % 2 === 0 ? "top" : "bottom",
                        highlight: false,
                      },
                    ],
                  },
                })
              }
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-zinc-700 px-3 text-xs text-white hover:border-ns-accent"
            >
              <Plus className="h-3.5 w-3.5" /> Add Milestone
            </button>
          }
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Badge">
              <input
                className={inputCls}
                value={home.launchTimeline.badge}
                onChange={(e) =>
                  setHome({ ...home, launchTimeline: { ...home.launchTimeline, badge: e.target.value } })
                }
              />
            </Field>
            <Field label="Headline">
              <input
                className={inputCls}
                value={home.launchTimeline.headline}
                onChange={(e) =>
                  setHome({ ...home, launchTimeline: { ...home.launchTimeline, headline: e.target.value } })
                }
              />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Description">
                <textarea
                  rows={2}
                  className={textareaCls}
                  value={home.launchTimeline.description}
                  onChange={(e) =>
                    setHome({ ...home, launchTimeline: { ...home.launchTimeline, description: e.target.value } })
                  }
                />
              </Field>
            </div>
            <Field label="CTA Label">
              <input
                className={inputCls}
                value={home.launchTimeline.ctaLabel ?? "Find Your Next Step Packages"}
                onChange={(e) =>
                  setHome({ ...home, launchTimeline: { ...home.launchTimeline, ctaLabel: e.target.value } })
                }
              />
            </Field>
            <Field label="CTA Link">
              <input
                className={inputCls}
                value={home.launchTimeline.ctaHref ?? "/services"}
                onChange={(e) =>
                  setHome({ ...home, launchTimeline: { ...home.launchTimeline, ctaHref: e.target.value } })
                }
              />
            </Field>
          </div>

          <div className="mt-4 space-y-2">
            {home.launchTimeline.milestones.map((m, idx) => (
              <div key={m.id} className="grid grid-cols-1 gap-2 rounded-xl border border-zinc-800 p-3 sm:grid-cols-12">
                <input
                  className={`${inputCls} sm:col-span-4`}
                  placeholder="Title"
                  value={m.title}
                  onChange={(e) => {
                    const next = [...home.launchTimeline.milestones];
                    next[idx] = { ...m, title: e.target.value };
                    setHome({ ...home, launchTimeline: { ...home.launchTimeline, milestones: next } });
                  }}
                />
                <input
                  className={`${inputCls} sm:col-span-5`}
                  placeholder="Caption"
                  value={m.caption}
                  onChange={(e) => {
                    const next = [...home.launchTimeline.milestones];
                    next[idx] = { ...m, caption: e.target.value };
                    setHome({ ...home, launchTimeline: { ...home.launchTimeline, milestones: next } });
                  }}
                />
                <select
                  className={`${inputCls} sm:col-span-1`}
                  value={m.position}
                  onChange={(e) => {
                    const next = [...home.launchTimeline.milestones];
                    next[idx] = { ...m, position: e.target.value as "top" | "bottom" };
                    setHome({ ...home, launchTimeline: { ...home.launchTimeline, milestones: next } });
                  }}
                >
                  <option value="top">Top</option>
                  <option value="bottom">Bottom</option>
                </select>
                <label className="flex items-center justify-center gap-1 text-[11px] text-zinc-300 sm:col-span-1">
                  <input
                    type="checkbox"
                    checked={Boolean(m.highlight)}
                    onChange={(e) => {
                      const next = [...home.launchTimeline.milestones];
                      next[idx] = { ...m, highlight: e.target.checked };
                      setHome({ ...home, launchTimeline: { ...home.launchTimeline, milestones: next } });
                    }}
                    className="accent-ns-accent"
                  />
                  Accent
                </label>
                <button
                  type="button"
                  onClick={() => {
                    const next = home.launchTimeline.milestones.filter((_, i) => i !== idx);
                    setHome({ ...home, launchTimeline: { ...home.launchTimeline, milestones: next } });
                  }}
                  className="flex items-center justify-center rounded-lg border border-zinc-800 text-zinc-400 hover:text-red-400 sm:col-span-1"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </AdminCard>

        {/* Pricing Section Copy */}
        <AdminCard title="4. Pricing Section Copy">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Pricing Section Headline">
              <input
                className={inputCls}
                value={home.pricingSection.headline}
                onChange={(e) =>
                  setHome({ ...home, pricingSection: { ...home.pricingSection, headline: e.target.value } })
                }
              />
            </Field>
            <Field label="Pricing Section Description">
              <input
                className={inputCls}
                value={home.pricingSection.description}
                onChange={(e) =>
                  setHome({ ...home, pricingSection: { ...home.pricingSection, description: e.target.value } })
                }
              />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Pricing Bundle Tab Notice">
                <input
                  className={inputCls}
                  value={home.pricingSection.bundleNotice}
                  onChange={(e) =>
                    setHome({ ...home, pricingSection: { ...home.pricingSection, bundleNotice: e.target.value } })
                  }
                />
              </Field>
            </div>
          </div>
        </AdminCard>

        {/* C.O.R.E. Section */}
        <AdminCard title="5. C.O.R.E. Methodology Grid">
          <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Eyebrow">
              <input
                className={inputCls}
                value={home.coreSection.eyebrow}
                onChange={(e) => setHome({ ...home, coreSection: { ...home.coreSection, eyebrow: e.target.value } })}
              />
            </Field>
            <Field label="Headline">
              <input
                className={inputCls}
                value={home.coreSection.headline}
                onChange={(e) => setHome({ ...home, coreSection: { ...home.coreSection, headline: e.target.value } })}
              />
            </Field>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {home.coreSection.pillars.map((p, idx) => (
              <div key={p.letter} className="space-y-2 rounded-xl border border-zinc-800 p-4">
                <div className="grid grid-cols-3 gap-2">
                  <input
                    className={inputCls}
                    value={p.letter}
                    onChange={(e) => {
                      const next = [...home.coreSection.pillars];
                      next[idx] = { ...p, letter: e.target.value };
                      setHome({ ...home, coreSection: { ...home.coreSection, pillars: next } });
                    }}
                  />
                  <input
                    className={`${inputCls} col-span-2`}
                    value={p.title}
                    onChange={(e) => {
                      const next = [...home.coreSection.pillars];
                      next[idx] = { ...p, title: e.target.value };
                      setHome({ ...home, coreSection: { ...home.coreSection, pillars: next } });
                    }}
                  />
                </div>
                <textarea
                  rows={2}
                  className={textareaCls}
                  value={p.description}
                  onChange={(e) => {
                    const next = [...home.coreSection.pillars];
                    next[idx] = { ...p, description: e.target.value };
                    setHome({ ...home, coreSection: { ...home.coreSection, pillars: next } });
                  }}
                />
              </div>
            ))}
          </div>
        </AdminCard>

        {/* Bottom CTA */}
        <AdminCard title="6. Bottom CTA Section">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Bottom CTA Headline">
              <input
                className={inputCls}
                value={home.bottomCta.headline}
                onChange={(e) =>
                  setHome({ ...home, bottomCta: { ...home.bottomCta, headline: e.target.value } })
                }
              />
            </Field>
            <Field label="Bottom CTA Subheadline">
              <input
                className={inputCls}
                value={home.bottomCta.subheadline}
                onChange={(e) =>
                  setHome({ ...home, bottomCta: { ...home.bottomCta, subheadline: e.target.value } })
                }
              />
            </Field>
            <Field label="Bottom CTA Button Label">
              <input
                className={inputCls}
                value={home.bottomCta.ctaLabel}
                onChange={(e) =>
                  setHome({ ...home, bottomCta: { ...home.bottomCta, ctaLabel: e.target.value } })
                }
              />
            </Field>
            <Field label="Bottom CTA Button Link">
              <input
                className={inputCls}
                value={home.bottomCta.ctaHref}
                onChange={(e) =>
                  setHome({ ...home, bottomCta: { ...home.bottomCta, ctaHref: e.target.value } })
                }
              />
            </Field>
          </div>
        </AdminCard>
      </div>
    );
  }

  // Contact & FAQ Manager
  if (pageSlug === "contact") {
    if (!contact) return <div className="h-64 animate-pulse rounded-2xl bg-zinc-900/50" />;
    return (
      <div className="space-y-6">
        <PublishBar
          hasDraftChanges={hasDraft}
          saving={saving}
          previewHref="/contact"
          onSaveDraft={() => save(false)}
          onPublish={() => save(true)}
        />

        <AdminCard title="1. Contact Hero Card & Form Copy">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Headline Prefix">
              <input
                className={inputCls}
                value={contact.hero.headline}
                onChange={(e) => setContact({ ...contact, hero: { ...contact.hero, headline: e.target.value } })}
              />
            </Field>
            <Field label="Headline Accent Word">
              <input
                className={inputCls}
                value={contact.hero.headlineAccent}
                onChange={(e) => setContact({ ...contact, hero: { ...contact.hero, headlineAccent: e.target.value } })}
              />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Hero Subtitle">
                <textarea
                  rows={2}
                  className={textareaCls}
                  value={contact.hero.subtitle}
                  onChange={(e) => setContact({ ...contact, hero: { ...contact.hero, subtitle: e.target.value } })}
                />
              </Field>
            </div>
            <Field label="Submit Button Label">
              <input
                className={inputCls}
                value={contact.hero.submitLabel}
                onChange={(e) => setContact({ ...contact, hero: { ...contact.hero, submitLabel: e.target.value } })}
              />
            </Field>
            <Field label="Phone Prefix">
              <input
                className={inputCls}
                value={contact.hero.phonePrefix}
                onChange={(e) => setContact({ ...contact, hero: { ...contact.hero, phonePrefix: e.target.value } })}
              />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Privacy / SLA Note">
                <input
                  className={inputCls}
                  value={contact.hero.privacyNote}
                  onChange={(e) => setContact({ ...contact, hero: { ...contact.hero, privacyNote: e.target.value } })}
                />
              </Field>
            </div>
          </div>
        </AdminCard>

        <AdminCard title="2. What Happens Next (3-Step Flow)">
          <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Field label="Badge">
              <input
                className={inputCls}
                value={contact.stepsSection.badge}
                onChange={(e) =>
                  setContact({ ...contact, stepsSection: { ...contact.stepsSection, badge: e.target.value } })
                }
              />
            </Field>
            <Field label="Headline Line 1">
              <input
                className={inputCls}
                value={contact.stepsSection.headline}
                onChange={(e) =>
                  setContact({ ...contact, stepsSection: { ...contact.stepsSection, headline: e.target.value } })
                }
              />
            </Field>
            <Field label="Headline Accent Line 2">
              <input
                className={inputCls}
                value={contact.stepsSection.headlineAccent}
                onChange={(e) =>
                  setContact({
                    ...contact,
                    stepsSection: { ...contact.stepsSection, headlineAccent: e.target.value },
                  })
                }
              />
            </Field>
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {contact.stepsSection.steps.map((st, idx) => (
              <div key={idx} className="space-y-2 rounded-xl border border-zinc-800 p-3">
                <input
                  className={inputCls}
                  value={st.step}
                  onChange={(e) => {
                    const next = [...contact.stepsSection.steps];
                    next[idx] = { ...st, step: e.target.value };
                    setContact({ ...contact, stepsSection: { ...contact.stepsSection, steps: next } });
                  }}
                />
                <input
                  className={inputCls}
                  value={st.title}
                  onChange={(e) => {
                    const next = [...contact.stepsSection.steps];
                    next[idx] = { ...st, title: e.target.value };
                    setContact({ ...contact, stepsSection: { ...contact.stepsSection, steps: next } });
                  }}
                />
                <textarea
                  rows={2}
                  className={textareaCls}
                  value={st.description}
                  onChange={(e) => {
                    const next = [...contact.stepsSection.steps];
                    next[idx] = { ...st, description: e.target.value };
                    setContact({ ...contact, stepsSection: { ...contact.stepsSection, steps: next } });
                  }}
                />
              </div>
            ))}
          </div>
        </AdminCard>

        <AdminCard
          title="3. Contact FAQ Accordion (/contact#faq)"
          actions={
            <button
              type="button"
              onClick={() =>
                setContact({
                  ...contact,
                  faqSection: {
                    ...contact.faqSection,
                    items: [
                      ...contact.faqSection.items,
                      {
                        number: String(contact.faqSection.items.length + 1).padStart(2, "0"),
                        question: "New question?",
                        answer: "Detailed answer...",
                      },
                    ],
                  },
                })
              }
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-zinc-700 px-3 text-xs text-white hover:border-ns-accent"
            >
              <Plus className="h-3.5 w-3.5" /> Add FAQ
            </button>
          }
        >
          <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Field label="FAQ Badge">
              <input
                className={inputCls}
                value={contact.faqSection.badge}
                onChange={(e) =>
                  setContact({ ...contact, faqSection: { ...contact.faqSection, badge: e.target.value } })
                }
              />
            </Field>
            <Field label="FAQ Headline">
              <input
                className={inputCls}
                value={contact.faqSection.headline}
                onChange={(e) =>
                  setContact({ ...contact, faqSection: { ...contact.faqSection, headline: e.target.value } })
                }
              />
            </Field>
            <Field label="FAQ Accent Word">
              <input
                className={inputCls}
                value={contact.faqSection.headlineAccent}
                onChange={(e) =>
                  setContact({ ...contact, faqSection: { ...contact.faqSection, headlineAccent: e.target.value } })
                }
              />
            </Field>
          </div>
          <div className="space-y-3">
            {contact.faqSection.items.map((item, idx) => (
              <div key={idx} className="space-y-2 rounded-xl border border-zinc-800 p-3">
                <div className="flex items-center gap-2">
                  <input
                    className={`${inputCls} w-16`}
                    value={item.number}
                    onChange={(e) => {
                      const next = [...contact.faqSection.items];
                      next[idx] = { ...item, number: e.target.value };
                      setContact({ ...contact, faqSection: { ...contact.faqSection, items: next } });
                    }}
                  />
                  <input
                    className={inputCls}
                    value={item.question}
                    onChange={(e) => {
                      const next = [...contact.faqSection.items];
                      next[idx] = { ...item, question: e.target.value };
                      setContact({ ...contact, faqSection: { ...contact.faqSection, items: next } });
                    }}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setContact({
                        ...contact,
                        faqSection: {
                          ...contact.faqSection,
                          items: contact.faqSection.items.filter((_, i) => i !== idx),
                        },
                      })
                    }
                    className="p-2 text-zinc-400 hover:text-red-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <textarea
                  rows={2}
                  className={textareaCls}
                  value={item.answer}
                  onChange={(e) => {
                    const next = [...contact.faqSection.items];
                    next[idx] = { ...item, answer: e.target.value };
                    setContact({ ...contact, faqSection: { ...contact.faqSection, items: next } });
                  }}
                />
              </div>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4 border-t border-zinc-800 pt-4 sm:grid-cols-3">
            <Field label="Bottom Prompt">
              <input
                className={inputCls}
                value={contact.faqSection.bottomPrompt}
                onChange={(e) =>
                  setContact({ ...contact, faqSection: { ...contact.faqSection, bottomPrompt: e.target.value } })
                }
              />
            </Field>
            <Field label="Bottom CTA Label">
              <input
                className={inputCls}
                value={contact.faqSection.bottomCtaLabel}
                onChange={(e) =>
                  setContact({ ...contact, faqSection: { ...contact.faqSection, bottomCtaLabel: e.target.value } })
                }
              />
            </Field>
            <Field label="Bottom CTA Link">
              <input
                className={inputCls}
                value={contact.faqSection.bottomCtaHref}
                onChange={(e) =>
                  setContact({ ...contact, faqSection: { ...contact.faqSection, bottomCtaHref: e.target.value } })
                }
              />
            </Field>
          </div>
        </AdminCard>
      </div>
    );
  }

  // About Manager
  if (!about) return <div className="h-64 animate-pulse rounded-2xl bg-zinc-900/50" />;

  return (
    <div className="space-y-6">
      <PublishBar
        hasDraftChanges={hasDraft}
        saving={saving}
        previewHref="/about"
        onSaveDraft={() => save(false)}
        onPublish={() => save(true)}
      />

      <AdminCard title="About Hero & Statistics">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Kinetic Wordmark">
            <input
              className={inputCls}
              value={about.hero.wordmark}
              onChange={(e) => setAbout({ ...about, hero: { ...about.hero, wordmark: e.target.value } })}
            />
          </Field>
          <Field label="Hero Card Title">
            <input
              className={inputCls}
              value={about.hero.cardTitle}
              onChange={(e) => setAbout({ ...about, hero: { ...about.hero, cardTitle: e.target.value } })}
            />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Hero Card Subtitle">
              <textarea
                rows={2}
                className={textareaCls}
                value={about.hero.cardSubtitle}
                onChange={(e) => setAbout({ ...about, hero: { ...about.hero, cardSubtitle: e.target.value } })}
              />
            </Field>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {about.stats.map((st, idx) => (
            <div key={idx} className="space-y-1.5 rounded-xl border border-zinc-800 p-3">
              <input
                className={inputCls}
                value={st.value}
                onChange={(e) => {
                  const next = [...about.stats];
                  next[idx] = { ...st, value: e.target.value };
                  setAbout({ ...about, stats: next });
                }}
              />
              <input
                className={`${inputCls} text-zinc-400`}
                value={st.label}
                onChange={(e) => {
                  const next = [...about.stats];
                  next[idx] = { ...st, label: e.target.value };
                  setAbout({ ...about, stats: next });
                }}
              />
            </div>
          ))}
        </div>
      </AdminCard>

      <AdminCard title="The Next Step Chronicle &amp; Pillars">
        {(() => {
          const chronicle = about.chronicle || DEFAULT_ABOUT_PAGE.chronicle!;
          const corePillars = about.corePillars || DEFAULT_ABOUT_PAGE.corePillars!;
          const rulebook = about.rulebook || DEFAULT_ABOUT_PAGE.rulebook!;
          return (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Chronicle Eyebrow">
                  <input
                    className={inputCls}
                    value={chronicle.eyebrow}
                    onChange={(e) =>
                      setAbout({ ...about, chronicle: { ...chronicle, eyebrow: e.target.value } })
                    }
                  />
                </Field>
                <Field label="Chronicle Closing Line">
                  <input
                    className={inputCls}
                    value={chronicle.closing}
                    onChange={(e) =>
                      setAbout({ ...about, chronicle: { ...chronicle, closing: e.target.value } })
                    }
                  />
                </Field>
                <div className="sm:col-span-2">
                  <Field label="Chronicle Lead Highlight">
                    <textarea
                      rows={2}
                      className={textareaCls}
                      value={chronicle.lead}
                      onChange={(e) =>
                        setAbout({ ...about, chronicle: { ...chronicle, lead: e.target.value } })
                      }
                    />
                  </Field>
                </div>
                <div className="sm:col-span-2">
                  <Field label="Chronicle Paragraphs (separate by blank line)">
                    <textarea
                      rows={5}
                      className={textareaCls}
                      value={chronicle.paragraphs.join("\n\n")}
                      onChange={(e) =>
                        setAbout({
                          ...about,
                          chronicle: {
                            ...chronicle,
                            paragraphs: e.target.value
                              .split(/\n\n+/)
                              .map((p) => p.trim())
                              .filter(Boolean),
                          },
                        })
                      }
                    />
                  </Field>
                </div>
              </div>

              <div className="border-t border-zinc-800 pt-4 space-y-3">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Field label="Core Pillars Eyebrow">
                    <input
                      className={inputCls}
                      value={corePillars.eyebrow}
                      onChange={(e) =>
                        setAbout({ ...about, corePillars: { ...corePillars, eyebrow: e.target.value } })
                      }
                    />
                  </Field>
                  <Field label="Core Pillars Headline">
                    <input
                      className={inputCls}
                      value={corePillars.headline}
                      onChange={(e) =>
                        setAbout({ ...about, corePillars: { ...corePillars, headline: e.target.value } })
                      }
                    />
                  </Field>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {corePillars.items.map((pil, idx) => (
                    <div key={idx} className="space-y-2 rounded-xl border border-zinc-800 p-3">
                      <input
                        className={inputCls}
                        value={pil.title}
                        onChange={(e) => {
                          const items = [...corePillars.items];
                          items[idx] = { ...pil, title: e.target.value };
                          setAbout({ ...about, corePillars: { ...corePillars, items } });
                        }}
                      />
                      <textarea
                        rows={3}
                        className={textareaCls}
                        value={pil.description}
                        onChange={(e) => {
                          const items = [...corePillars.items];
                          items[idx] = { ...pil, description: e.target.value };
                          setAbout({ ...about, corePillars: { ...corePillars, items } });
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-zinc-800 pt-4 space-y-3">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Field label="Rulebook Eyebrow">
                    <input
                      className={inputCls}
                      value={rulebook.eyebrow}
                      onChange={(e) =>
                        setAbout({ ...about, rulebook: { ...rulebook, eyebrow: e.target.value } })
                      }
                    />
                  </Field>
                  <Field label="Rulebook Headline">
                    <input
                      className={inputCls}
                      value={rulebook.headline}
                      onChange={(e) =>
                        setAbout({ ...about, rulebook: { ...rulebook, headline: e.target.value } })
                      }
                    />
                  </Field>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {rulebook.rules.map((r, idx) => (
                    <div key={idx} className="space-y-2 rounded-xl border border-zinc-800 p-3">
                      <input
                        className={inputCls}
                        value={r.title}
                        onChange={(e) => {
                          const rules = [...rulebook.rules];
                          rules[idx] = { ...r, title: e.target.value };
                          setAbout({ ...about, rulebook: { ...rulebook, rules } });
                        }}
                      />
                      <textarea
                        rows={3}
                        className={textareaCls}
                        value={r.description}
                        onChange={(e) => {
                          const rules = [...rulebook.rules];
                          rules[idx] = { ...r, description: e.target.value };
                          setAbout({ ...about, rulebook: { ...rulebook, rules } });
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })()}
      </AdminCard>

      <AdminCard
        title="Story Chapters & Milestones"
        actions={
          <button
            type="button"
            onClick={() =>
              setAbout({
                ...about,
                chapters: [
                  ...about.chapters,
                  {
                    chapter: `Chapter 0${about.chapters.length + 1}`,
                    title: "New Chapter",
                    description: "Chapter narrative...",
                    metric: "100%",
                    metricCaption: "Verified Impact",
                  },
                ],
              })
            }
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-zinc-700 px-3 text-xs text-white hover:border-ns-accent"
          >
            <Plus className="h-3.5 w-3.5" /> Add Chapter
          </button>
        }
      >
        <div className="mb-4">
          <Field label="Story Section Heading">
            <input
              className={inputCls}
              value={about.storyHeading}
              onChange={(e) => setAbout({ ...about, storyHeading: e.target.value })}
            />
          </Field>
        </div>

        <div className="space-y-4">
          {about.chapters.map((ch, idx) => (
            <div key={idx} className="grid grid-cols-1 gap-3 rounded-xl border border-zinc-800 p-4 sm:grid-cols-4">
              <input
                className={inputCls}
                placeholder="Chapter"
                value={ch.chapter}
                onChange={(e) => {
                  const next = [...about.chapters];
                  next[idx] = { ...ch, chapter: e.target.value };
                  setAbout({ ...about, chapters: next });
                }}
              />
              <input
                className={inputCls}
                placeholder="Title"
                value={ch.title}
                onChange={(e) => {
                  const next = [...about.chapters];
                  next[idx] = { ...ch, title: e.target.value };
                  setAbout({ ...about, chapters: next });
                }}
              />
              <input
                className={inputCls}
                placeholder="Metric"
                value={ch.metric}
                onChange={(e) => {
                  const next = [...about.chapters];
                  next[idx] = { ...ch, metric: e.target.value };
                  setAbout({ ...about, chapters: next });
                }}
              />
              <div className="flex gap-2">
                <input
                  className={inputCls}
                  placeholder="Metric Caption"
                  value={ch.metricCaption}
                  onChange={(e) => {
                    const next = [...about.chapters];
                    next[idx] = { ...ch, metricCaption: e.target.value };
                    setAbout({ ...about, chapters: next });
                  }}
                />
                <button
                  type="button"
                  onClick={() => setAbout({ ...about, chapters: about.chapters.filter((_, i) => i !== idx) })}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 text-zinc-400 hover:text-red-400"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <textarea
                rows={2}
                className={`${textareaCls} sm:col-span-4`}
                value={ch.description}
                onChange={(e) => {
                  const next = [...about.chapters];
                  next[idx] = { ...ch, description: e.target.value };
                  setAbout({ ...about, chapters: next });
                }}
              />
            </div>
          ))}

          <div className="space-y-3 border-t border-zinc-800 pt-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-zinc-300">Agency Milestones</span>
              <button
                type="button"
                onClick={() =>
                  setAbout({
                    ...about,
                    milestones: [
                      ...about.milestones,
                      { year: "2026", title: "Milestone", subtitle: "Impact", description: "Description..." },
                    ],
                  })
                }
                className="inline-flex h-8 items-center gap-1 rounded-lg border border-zinc-700 px-2.5 text-xs text-white hover:border-ns-accent"
              >
                <Plus className="h-3.5 w-3.5" /> Add Milestone
              </button>
            </div>
            {about.milestones.map((ms, idx) => (
              <div key={idx} className="grid grid-cols-1 gap-2 rounded-xl border border-zinc-800 p-3 sm:grid-cols-12">
                <input
                  className={`${inputCls} sm:col-span-2`}
                  placeholder="Year"
                  value={ms.year}
                  onChange={(e) => {
                    const next = [...about.milestones];
                    next[idx] = { ...ms, year: e.target.value };
                    setAbout({ ...about, milestones: next });
                  }}
                />
                <input
                  className={`${inputCls} sm:col-span-3`}
                  placeholder="Title"
                  value={ms.title}
                  onChange={(e) => {
                    const next = [...about.milestones];
                    next[idx] = { ...ms, title: e.target.value };
                    setAbout({ ...about, milestones: next });
                  }}
                />
                <input
                  className={`${inputCls} sm:col-span-3`}
                  placeholder="Subtitle"
                  value={ms.subtitle}
                  onChange={(e) => {
                    const next = [...about.milestones];
                    next[idx] = { ...ms, subtitle: e.target.value };
                    setAbout({ ...about, milestones: next });
                  }}
                />
                <input
                  className={`${inputCls} sm:col-span-3`}
                  placeholder="Description"
                  value={ms.description}
                  onChange={(e) => {
                    const next = [...about.milestones];
                    next[idx] = { ...ms, description: e.target.value };
                    setAbout({ ...about, milestones: next });
                  }}
                />
                <button
                  type="button"
                  onClick={() => setAbout({ ...about, milestones: about.milestones.filter((_, i) => i !== idx) })}
                  className="flex items-center justify-center rounded-lg border border-zinc-800 text-zinc-400 hover:text-red-400 sm:col-span-1"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </AdminCard>

      <AdminCard title="Unified vs Fragmented Comparison">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Comparison Headline">
            <input
              className={inputCls}
              value={about.comparison.headline}
              onChange={(e) => setAbout({ ...about, comparison: { ...about.comparison, headline: e.target.value } })}
            />
          </Field>
          <Field label="Fragmented Center Note">
            <input
              className={inputCls}
              value={about.comparison.fragmentedCenterNote}
              onChange={(e) =>
                setAbout({ ...about, comparison: { ...about.comparison, fragmentedCenterNote: e.target.value } })
              }
            />
          </Field>
          <Field label="Left Tab Label">
            <input
              className={inputCls}
              value={about.comparison.leftTab}
              onChange={(e) => setAbout({ ...about, comparison: { ...about.comparison, leftTab: e.target.value } })}
            />
          </Field>
          <Field label="Right Tab Label">
            <input
              className={inputCls}
              value={about.comparison.rightTab}
              onChange={(e) => setAbout({ ...about, comparison: { ...about.comparison, rightTab: e.target.value } })}
            />
          </Field>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <span className="text-xs font-medium text-zinc-300">Fragmented Agency Problems</span>
            {about.comparison.fragmentedAgencies.map((item, idx) => (
              <div key={idx} className="grid grid-cols-2 gap-2">
                <input
                  className={inputCls}
                  value={item.name}
                  onChange={(e) => {
                    const next = [...about.comparison.fragmentedAgencies];
                    next[idx] = { ...item, name: e.target.value };
                    setAbout({ ...about, comparison: { ...about.comparison, fragmentedAgencies: next } });
                  }}
                />
                <input
                  className={inputCls}
                  value={item.problem}
                  onChange={(e) => {
                    const next = [...about.comparison.fragmentedAgencies];
                    next[idx] = { ...item, problem: e.target.value };
                    setAbout({ ...about, comparison: { ...about.comparison, fragmentedAgencies: next } });
                  }}
                />
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <span className="text-xs font-medium text-zinc-300">NextStep Unified Points</span>
            {about.comparison.unifiedPoints.map((pt, idx) => (
              <div key={idx} className="grid grid-cols-2 gap-2">
                <input
                  className={inputCls}
                  value={pt.title}
                  onChange={(e) => {
                    const next = [...about.comparison.unifiedPoints];
                    next[idx] = { ...pt, title: e.target.value };
                    setAbout({ ...about, comparison: { ...about.comparison, unifiedPoints: next } });
                  }}
                />
                <input
                  className={inputCls}
                  value={pt.detail}
                  onChange={(e) => {
                    const next = [...about.comparison.unifiedPoints];
                    next[idx] = { ...pt, detail: e.target.value };
                    setAbout({ ...about, comparison: { ...about.comparison, unifiedPoints: next } });
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </AdminCard>

      <AdminCard title="Commitments, Impact Bento, Founder Quote & Bottom CTA">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Commitments Eyebrow">
            <input
              className={inputCls}
              value={about.commitments.eyebrow}
              onChange={(e) => setAbout({ ...about, commitments: { ...about.commitments, eyebrow: e.target.value } })}
            />
          </Field>
          <Field label="Commitments Headline">
            <input
              className={inputCls}
              value={about.commitments.headline}
              onChange={(e) => setAbout({ ...about, commitments: { ...about.commitments, headline: e.target.value } })}
            />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Commitment Channels (comma-separated)">
              <input
                className={inputCls}
                value={about.commitments.channels.join(", ")}
                onChange={(e) =>
                  setAbout({
                    ...about,
                    commitments: {
                      ...about.commitments,
                      channels: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                    },
                  })
                }
              />
            </Field>
          </div>
          {about.commitments.items.map((item, idx) => (
            <div key={idx} className="space-y-1.5 rounded-xl border border-zinc-800 p-3">
              <input
                className={inputCls}
                value={item.title}
                onChange={(e) => {
                  const next = [...about.commitments.items];
                  next[idx] = { ...item, title: e.target.value };
                  setAbout({ ...about, commitments: { ...about.commitments, items: next } });
                }}
              />
              <textarea
                rows={2}
                className={textareaCls}
                value={item.description}
                onChange={(e) => {
                  const next = [...about.commitments.items];
                  next[idx] = { ...item, description: e.target.value };
                  setAbout({ ...about, commitments: { ...about.commitments, items: next } });
                }}
              />
            </div>
          ))}

          <Field label="Impact Bento Headline">
            <input
              className={inputCls}
              value={about.impactBento.headline}
              onChange={(e) => setAbout({ ...about, impactBento: { ...about.impactBento, headline: e.target.value } })}
            />
          </Field>
          <Field label="Impact Bento Subheadline">
            <input
              className={inputCls}
              value={about.impactBento.subheadline}
              onChange={(e) =>
                setAbout({ ...about, impactBento: { ...about.impactBento, subheadline: e.target.value } })
              }
            />
          </Field>
          <div className="grid grid-cols-1 gap-3 sm:col-span-2 sm:grid-cols-3">
            {about.impactBento.cards.map((c, idx) => (
              <div key={idx} className="space-y-1.5 rounded-xl border border-zinc-800 p-3">
                <input
                  className={inputCls}
                  value={c.number}
                  onChange={(e) => {
                    const next = [...about.impactBento.cards];
                    next[idx] = { ...c, number: e.target.value };
                    setAbout({ ...about, impactBento: { ...about.impactBento, cards: next } });
                  }}
                />
                <input
                  className={inputCls}
                  value={c.title}
                  onChange={(e) => {
                    const next = [...about.impactBento.cards];
                    next[idx] = { ...c, title: e.target.value };
                    setAbout({ ...about, impactBento: { ...about.impactBento, cards: next } });
                  }}
                />
                <textarea
                  rows={2}
                  className={textareaCls}
                  value={c.description}
                  onChange={(e) => {
                    const next = [...about.impactBento.cards];
                    next[idx] = { ...c, description: e.target.value };
                    setAbout({ ...about, impactBento: { ...about.impactBento, cards: next } });
                  }}
                />
              </div>
            ))}
          </div>

          <Field label="Founder Statement Eyebrow">
            <input
              className={inputCls}
              value={about.founderStatement.eyebrow}
              onChange={(e) =>
                setAbout({ ...about, founderStatement: { ...about.founderStatement, eyebrow: e.target.value } })
              }
            />
          </Field>
          <Field label="Founder Attribution">
            <input
              className={inputCls}
              value={about.founderStatement.attribution}
              onChange={(e) =>
                setAbout({ ...about, founderStatement: { ...about.founderStatement, attribution: e.target.value } })
              }
            />
          </Field>
          <Field label="Founder Statement">
            <textarea
              rows={2}
              className={textareaCls}
              value={about.founderStatement.quote}
              onChange={(e) =>
                setAbout({
                  ...about,
                  founderStatement: { ...about.founderStatement, quote: e.target.value },
                })
              }
            />
          </Field>
          <Field label="Highlighted Closing Phrase">
            <input
              className={inputCls}
              value={about.founderStatement.highlightPhrase}
              onChange={(e) =>
                setAbout({
                  ...about,
                  founderStatement: { ...about.founderStatement, highlightPhrase: e.target.value },
                })
              }
            />
          </Field>

          <Field label="About Bottom CTA Headline">
            <input
              className={inputCls}
              value={about.bottomCta.headline}
              onChange={(e) => setAbout({ ...about, bottomCta: { ...about.bottomCta, headline: e.target.value } })}
            />
          </Field>
          <Field label="About Bottom CTA Subheadline">
            <input
              className={inputCls}
              value={about.bottomCta.subheadline}
              onChange={(e) => setAbout({ ...about, bottomCta: { ...about.bottomCta, subheadline: e.target.value } })}
            />
          </Field>
          <Field label="About Bottom CTA Label">
            <input
              className={inputCls}
              value={about.bottomCta.ctaLabel}
              onChange={(e) => setAbout({ ...about, bottomCta: { ...about.bottomCta, ctaLabel: e.target.value } })}
            />
          </Field>
          <Field label="About Bottom CTA Link">
            <input
              className={inputCls}
              value={about.bottomCta.ctaHref}
              onChange={(e) => setAbout({ ...about, bottomCta: { ...about.bottomCta, ctaHref: e.target.value } })}
            />
          </Field>
        </div>
      </AdminCard>
    </div>
  );
}
