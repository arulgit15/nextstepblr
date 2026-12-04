"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Rss, Search } from "lucide-react";
import type { BlogPost } from "@/types/cms";
import { SignalGridBackdrop } from "@/components/cosmic/SignalGridBackdrop";
import { SectionAtmosphere } from "@/components/cosmic/SectionAtmosphere";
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
      <section className="relative overflow-hidden border-b border-white/10 bg-[var(--ns-bg)] px-4 pt-32 pb-16 sm:px-8 lg:pt-36">
        <SignalGridBackdrop variant="grid" />

        <div className="relative z-10 mx-auto max-w-[1360px]">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-2 font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.2em] text-ns-accent-soft">
                <BookOpen className="h-3.5 w-3.5" />
                <span>NextStep Journal</span>
              </span>
              <h1 className="mt-4 text-4xl font-semibold leading-[1.03] tracking-[-0.035em] text-white sm:text-6xl lg:text-7xl">
                Practical guides for{" "}
                <span className="font-editorial font-normal italic text-ns-accent">
                  websites, search &amp; growth
                </span>
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm leading-relaxed text-[#B5BAC2] sm:text-base">
                Plain-English guides written by our Bengaluru studio covering website performance, Google SEO, branding, and online lead systems.
              </p>
              <a
                href="/blog/rss.xml"
                className="mt-5 inline-flex items-center gap-2 border border-white/15 bg-white/[0.03] px-4 py-2 font-mono-tabular text-xs font-medium text-[#D4D6DA] transition hover:border-ns-accent hover:text-white"
              >
                <Rss className="h-3.5 w-3.5 text-ns-accent-soft" />
                <span>RSS Feed</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Posts Catalog */}
      <section className="relative overflow-hidden px-4 py-16 sm:px-8 sm:py-24">
        <SectionAtmosphere texture="dots" glow="center" horizonTop intensity="subtle" />
        <div className="relative z-10 mx-auto max-w-[1360px]">
          {posts.length === 0 ? (
            <div className="ns-dot-matrix border border-white/12 bg-[#07080B] p-10 text-center sm:p-16">
              <BookOpen className="mx-auto h-8 w-8 text-ns-accent-soft" />
              <h2 className="mt-4 text-2xl font-semibold text-white">
                Articles are managed directly from Admin CMS
              </h2>
              <p className="mx-auto mt-2.5 max-w-[54ch] text-sm text-[#B5BAC2]">
                New guides and SEO articles published in the Admin Blog Manager will appear here automatically. Meanwhile, explore our live client launches or book a call.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link
                  href="/work"
                  className="inline-flex h-11 items-center gap-2 bg-ns-accent px-6 text-xs font-semibold uppercase tracking-[0.08em] text-ns-accent-ink transition hover:bg-white hover:text-black"
                >
                  <span>View client work</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex h-11 items-center border border-white/15 bg-black px-6 text-xs font-semibold text-white transition hover:border-ns-accent"
                >
                  Contact studio
                </Link>
              </div>
            </div>
          ) : (
            <>
              {/* Filter & Search Bar */}
              <div className="mb-10 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-center">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedCategory("all")}
                    className={`h-9 border px-4 text-xs font-semibold transition ${
                      selectedCategory === "all"
                        ? "border-ns-accent bg-ns-accent text-ns-accent-ink"
                        : "border-white/12 bg-black text-[#B5BAC2] hover:text-white"
                    }`}
                  >
                    All articles
                  </button>
                  {categories.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setSelectedCategory(c)}
                      className={`h-9 border px-4 text-xs font-semibold transition ${
                        selectedCategory === c
                          ? "border-ns-accent bg-ns-accent text-ns-accent-ink"
                          : "border-white/12 bg-black text-[#B5BAC2] hover:text-white"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2 border border-white/12 bg-black px-3.5">
                  <Search className="h-3.5 w-3.5 text-[#8B919A]" />
                  <input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search articles..."
                    aria-label="Search blog articles"
                    className="h-9 w-full bg-transparent text-xs text-white placeholder:text-[#787E87] focus:outline-none md:w-56"
                  />
                </div>
              </div>

              {featured && (
                <Reveal className="mb-12">
                  <TiltSpotlightCard accentGlow className="ns-panel-accent overflow-hidden">
                    <Link
                      href={`/blog/${featured.slug}`}
                      className="group grid grid-cols-1 lg:grid-cols-12"
                    >
                      {featured.coverImageUrl && (
                        <div className="overflow-hidden border-b border-white/10 bg-black lg:col-span-6 lg:border-r lg:border-b-0">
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
                            <span className="border border-ns-accent/50 bg-ns-accent/15 px-2.5 py-0.5 text-ns-accent-soft">
                              {featured.category}
                            </span>
                            {featured.publishedAt && (
                              <time dateTime={featured.publishedAt} className="text-[#9CA3AF]">
                                {formatDate(featured.publishedAt)}
                              </time>
                            )}
                            <span className="inline-flex items-center gap-1 text-[#9CA3AF]">
                              <Clock className="h-3 w-3" />
                              {featured.readingTimeMinutes} min read
                            </span>
                          </div>
                          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-white transition group-hover:text-ns-accent-soft sm:text-4xl">
                            {featured.title}
                          </h2>
                          {featured.excerpt && (
                            <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-[#B5BAC2]">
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
                      className="flex flex-col border border-white/10 bg-[#08090C] transition hover:border-ns-accent/60"
                    >
                      <Link
                        href={`/blog/${post.slug}`}
                        className="group flex flex-1 flex-col justify-between"
                      >
                        <div>
                          {post.coverImageUrl && (
                            <div className="overflow-hidden border-b border-white/10 bg-black">
                              <img
                                src={post.coverImageUrl}
                                alt={post.coverImageAlt || post.title}
                                className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105"
                              />
                            </div>
                          )}
                          <div className="p-6">
                            <div className="flex flex-wrap items-center gap-2.5 font-mono-tabular text-[10px]">
                              <span className="text-ns-accent-soft uppercase tracking-wider">
                                {post.category}
                              </span>
                              <span className="text-[#8B919A]">·</span>
                              <span className="text-[#9CA3AF]">
                                {post.readingTimeMinutes} min read
                              </span>
                            </div>
                            <h3 className="mt-3 text-lg font-semibold leading-snug text-white group-hover:text-ns-accent-soft">
                              {post.title}
                            </h3>
                            {post.excerpt && (
                              <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#A3A7AD]">
                                {post.excerpt}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center justify-between border-t border-white/[0.08] px-6 py-4 text-[11px] text-[#9CA3AF]">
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
