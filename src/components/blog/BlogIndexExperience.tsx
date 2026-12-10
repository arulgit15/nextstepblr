"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Rss, Search } from "lucide-react";
import type { BlogPost } from "@/types/cms";
import { SignalGridBackdrop } from "@/components/cosmic/SignalGridBackdrop";
import { SectionAtmosphere } from "@/components/cosmic/SectionAtmosphere";
import { NotchedSceneFrame } from "@/components/cosmic/CatalogueDecorators";
import { TiltSpotlightCard } from "@/components/motion/TiltSpotlightCard";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { CosmicCtaSection } from "@/components/home/CosmicCtaSection";

function formatDate(iso: string | null) {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return "";
  }
}

export function BlogIndexExperience({ posts }: { posts: BlogPost[] }) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = useMemo(
    () => Array.from(new Set(posts.map((p) => p.category).filter(Boolean))),
    [posts]
  );

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((p) => {
      const catOk = selectedCategory === "all" || p.category === selectedCategory;
      const qOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return catOk && qOk;
    });
  }, [posts, selectedCategory, searchQuery]);

  const featured =
    filtered.find((p) => p.isFeatured) || filtered[0] || null;
  const remaining = featured
    ? filtered.filter((p) => p.id !== featured.id)
    : [];

  return (
    <div className="bg-[var(--ns-bg)]">
      {/* Editorial Blog Hero */}
      <section className="relative overflow-hidden border-b border-[var(--ns-border)] bg-[var(--ns-bg)] px-4 pt-24 pb-10 sm:px-8 lg:pt-28 lg:pb-12">
        <SignalGridBackdrop variant="grid" perspectiveFloor cornerHatch />

        <div className="relative z-10 mx-auto max-w-[1360px]">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.2em] text-ns-accent-soft">
                <BookOpen className="h-3.5 w-3.5" />
                <span>NextStep Journal</span>
              </span>
              <h1 className="mt-4 text-4xl font-semibold leading-[1.03] tracking-[-0.035em] text-[var(--ns-text-primary)] sm:text-6xl lg:text-[4.25rem]">
                Practical guides for{" "}
                <span className="font-editorial font-normal italic text-ns-accent-soft">
                  websites, search &amp; growth
                </span>
              </h1>
              <p className="mt-5 max-w-[58ch] text-sm leading-relaxed text-[var(--ns-text-secondary)] sm:text-base">
                Plain-English guides written by our Bengaluru studio covering website performance, Google SEO, branding, and online lead systems.
              </p>
              <a
                href="/blog/rss.xml"
                className="mt-6 inline-flex items-center gap-2 rounded-lg border border-[var(--ns-border-strong)] bg-[var(--ns-surface)] px-4 py-2 font-mono-tabular text-xs font-medium text-[var(--ns-text-primary)] transition hover:border-ns-accent hover:text-ns-accent-soft"
              >
                <Rss className="h-3.5 w-3.5 text-ns-accent-soft" />
                <span>RSS Feed</span>
              </a>
            </div>
            <div className="lg:col-span-5">
              <NotchedSceneFrame
                src="/images/catalogue/scene-content-night.webp"
                alt="Editorial writer researching and drafting conversion articles under studio glow"
                eyebrow="NextStep Journal"
                title="SEO & Conversion Playbooks"
                aspectClass="aspect-[16/11]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Posts Catalog */}
      <section className="relative overflow-hidden px-4 py-16 sm:px-8 sm:py-24">
        <SectionAtmosphere texture="dots" glow="center" horizonTop intensity="subtle" />
        <div className="relative z-10 mx-auto max-w-[1360px]">
          {posts.length === 0 ? (
            <div className="ns-dot-matrix rounded-2xl border border-[var(--ns-border)] bg-[var(--ns-surface)] p-10 text-center sm:p-16">
              <BookOpen className="mx-auto h-8 w-8 text-ns-accent-soft" />
              <h2 className="mt-4 text-2xl font-semibold text-[var(--ns-text-primary)]">
                Articles are managed directly from Admin CMS
              </h2>
              <p className="mx-auto mt-2.5 max-w-[54ch] text-sm text-[var(--ns-text-secondary)]">
                New guides and SEO articles published in the Admin Blog Manager will appear here automatically. Meanwhile, explore our live client launches or book a call.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link
                  href="/work"
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-ns-accent px-6 text-xs font-semibold uppercase tracking-[0.08em] text-ns-accent-ink transition hover:bg-white hover:text-[#090A0E]"
                >
                  <span>View client work</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex h-11 items-center rounded-lg border border-[var(--ns-border-strong)] bg-[var(--ns-surface-elevated)] px-6 text-xs font-semibold text-[var(--ns-text-primary)] transition hover:border-ns-accent"
                >
                  Contact studio
                </Link>
              </div>
            </div>
          ) : (
            <>
              {/* Filter & Search Bar */}
              <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[var(--ns-border)] pb-6 md:flex-row md:items-center">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedCategory("all")}
                    className={`h-9 rounded-lg border px-4 text-xs font-semibold transition ${
                      selectedCategory === "all"
                        ? "border-ns-accent bg-ns-accent text-ns-accent-ink"
                        : "border-[var(--ns-border)] bg-[var(--ns-surface)] text-[var(--ns-text-secondary)] hover:border-ns-accent/55 hover:text-[var(--ns-text-primary)]"
                    }`}
                  >
                    All articles
                  </button>
                  {categories.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setSelectedCategory(c)}
                      className={`h-9 rounded-lg border px-4 text-xs font-semibold transition ${
                        selectedCategory === c
                          ? "border-ns-accent bg-ns-accent text-ns-accent-ink"
                          : "border-[var(--ns-border)] bg-[var(--ns-surface)] text-[var(--ns-text-secondary)] hover:border-ns-accent/55 hover:text-[var(--ns-text-primary)]"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2 rounded-lg border border-[var(--ns-border-strong)] bg-[var(--ns-surface)] px-3.5">
                  <Search className="h-3.5 w-3.5 text-[var(--ns-text-muted)]" />
                  <input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search articles..."
                    aria-label="Search blog articles"
                    className="h-9 w-full bg-transparent text-xs text-[var(--ns-text-primary)] placeholder:text-[var(--ns-text-dim)] focus:outline-none md:w-56"
                  />
                </div>
              </div>

              {featured && (
                <Reveal className="mb-12">
                  <TiltSpotlightCard accentGlow className="ns-panel-accent overflow-hidden rounded-2xl">
                    <Link
                      href={`/blog/${featured.slug}`}
                      className="group grid grid-cols-1 lg:grid-cols-12"
                    >
                      {featured.coverImageUrl && (
                        <div className="overflow-hidden border-b border-[var(--ns-border)] bg-[#090A0E] lg:col-span-6 lg:border-r lg:border-b-0">
                          <img
                            src={featured.coverImageUrl}
                            alt={featured.coverImageAlt || featured.title}
                            className="aspect-[16/10] h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                          />
                        </div>
                      )}
                      <div
                        className={`flex flex-col justify-between p-7 sm:p-10 ${
                          featured.coverImageUrl ? "lg:col-span-6" : "lg:col-span-12"
                        }`}
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-3 font-mono-tabular text-[11px]">
                            <span className="border border-ns-accent/40 bg-ns-accent/15 px-2.5 py-0.5 font-semibold text-ns-accent-soft">
                              {featured.category}
                            </span>
                            {featured.publishedAt && (
                              <time dateTime={featured.publishedAt} className="text-[var(--ns-text-muted)]">
                                {formatDate(featured.publishedAt)}
                              </time>
                            )}
                            <span className="inline-flex items-center gap-1 text-[var(--ns-text-muted)]">
                              <Clock className="h-3 w-3" />
                              {featured.readingTimeMinutes} min read
                            </span>
                          </div>
                          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-[var(--ns-text-primary)] transition group-hover:text-ns-accent-soft sm:text-4xl">
                            {featured.title}
                          </h2>
                          {featured.excerpt && (
                            <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-[var(--ns-text-secondary)]">
                              {featured.excerpt}
                            </p>
                          )}
                        </div>
                        <div className="mt-6 inline-flex items-center gap-2 font-mono-tabular text-xs font-semibold text-ns-accent-soft">
                          <span>Read article</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        </div>
                      </div>
                    </Link>
                  </TiltSpotlightCard>
                </Reveal>
              )}

              {remaining.length > 0 && (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {remaining.map((post) => (
                    <TiltSpotlightCard
                      key={post.id}
                      className="flex flex-col rounded-xl border border-[var(--ns-border)] bg-[var(--ns-surface)] transition hover:border-ns-accent"
                    >
                      <Link
                        href={`/blog/${post.slug}`}
                        className="group flex flex-1 flex-col justify-between"
                      >
                        <div>
                          {post.coverImageUrl && (
                            <div className="overflow-hidden border-b border-[var(--ns-border)] bg-[#090A0E]">
                              <img
                                src={post.coverImageUrl}
                                alt={post.coverImageAlt || post.title}
                                className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105"
                              />
                            </div>
                          )}
                          <div className="p-6">
                            <div className="flex flex-wrap items-center gap-2.5 font-mono-tabular text-[10px]">
                              <span className="font-semibold text-ns-accent-soft uppercase tracking-wider">
                                {post.category}
                              </span>
                              <span className="text-[var(--ns-text-muted)]">·</span>
                              <span className="text-[var(--ns-text-muted)]">
                                {post.readingTimeMinutes} min read
                              </span>
                            </div>
                            <h3 className="mt-3 text-lg font-semibold leading-snug text-[var(--ns-text-primary)] group-hover:text-ns-accent-soft">
                              {post.title}
                            </h3>
                            {post.excerpt && (
                              <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[var(--ns-text-secondary)]">
                                {post.excerpt}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center justify-between border-t border-[var(--ns-border)] px-6 py-4 text-[11px] text-[var(--ns-text-muted)]">
                          <span>{formatDate(post.publishedAt || post.createdAt)}</span>
                          <span className="inline-flex items-center gap-1 font-semibold text-ns-accent-soft">
                            Read <ArrowRight className="h-3 w-3" />
                          </span>
                        </div>
                      </Link>
                    </TiltSpotlightCard>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <CosmicCtaSection
        headline="Have a project or question in mind?"
        subheadline="Talk directly with our Bengaluru team about your website, SEO, or growth campaigns."
        ctaLabel="Get in touch"
        ctaHref="/contact"
      />
    </div>
  );
}
