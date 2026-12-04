"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Link2,
  Minus,
  Plus,
  Share2,
} from "lucide-react";
import type { BlogPost, ServiceItem } from "@/types/cms";
import type { TocHeading } from "@/lib/markdown";
import { NS_EASE } from "@/components/motion/MotionPrimitives";
import { SectionAtmosphere } from "@/components/cosmic/SectionAtmosphere";
import { CosmicCtaSection } from "@/components/home/CosmicCtaSection";

function formatDate(iso: string | null) {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return "";
  }
}

export function BlogPostExperience({
  post,
  articleHtml,
  headings,
  canonicalUrl,
  relatedServices,
}: {
  post: BlogPost;
  articleHtml: string;
  headings: TocHeading[];
  canonicalUrl: string;
  relatedServices: ServiceItem[];
}) {
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  function copyLink() {
    navigator.clipboard?.writeText(canonicalUrl).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    });
  }

  const encodedUrl = encodeURIComponent(canonicalUrl);
  const encodedTitle = encodeURIComponent(post.title);

  return (
    <div className="bg-[var(--ns-bg)]">
      {/* Article Header */}
      <article className="relative overflow-hidden px-4 pt-32 pb-20 sm:px-8 lg:pt-36">
        <SectionAtmosphere texture="carbon" glow="top-right" horizonTop={false} intensity="subtle" />
        <div className="relative z-10 mx-auto max-w-[1180px]">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 font-mono-tabular text-xs text-[#9CA3AF] transition hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All articles</span>
            </Link>

            <span className="border border-ns-accent/45 bg-ns-accent/15 px-3 py-1 font-mono-tabular text-[11px] font-semibold uppercase tracking-wider text-ns-accent-soft">
              {post.category}
            </span>
          </div>

          <header className="max-w-[78ch]">
            <h1 className="text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
              {post.title}
            </h1>

            {post.excerpt && (
              <p className="mt-5 text-base leading-relaxed text-[#B5BAC2] sm:text-lg">
                {post.excerpt}
              </p>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-white/10 py-4 text-xs text-[#A3A7AD]">
              <div>
                <span className="font-semibold text-white">{post.authorName}</span>
                {post.authorRole && (
                  <span className="text-[#8B919A]"> · {post.authorRole}</span>
                )}
              </div>
              {post.publishedAt && (
                <time dateTime={post.publishedAt}>
                  Published {formatDate(post.publishedAt)}
                </time>
              )}
              <span className="inline-flex items-center gap-1.5 font-mono-tabular">
                <Clock className="h-3.5 w-3.5 text-ns-accent-soft" />
                {post.readingTimeMinutes} min read
              </span>
            </div>
          </header>

          {post.coverImageUrl && (
            <div className="mt-10 overflow-hidden border border-white/12 bg-black">
              <img
                src={post.coverImageUrl}
                alt={post.coverImageAlt || post.title}
                fetchPriority="high"
                className="max-h-[540px] w-full object-cover"
              />
            </div>
          )}

          {/* Main 12-Col Reading + Table of Contents Split */}
          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Reading Column */}
            <div className="lg:col-span-8">
              <div
                className="ns-article-prose"
                dangerouslySetInnerHTML={{ __html: articleHtml }}
              />

              {/* Tags */}
              {post.tags.length > 0 && (
                <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-white/10 pt-6">
                  <span className="font-mono-tabular text-[11px] uppercase tracking-wider text-[#9CA3AF]">
                    Topics:
                  </span>
                  {post.tags.map((t) => (
                    <span
                      key={t}
                      className="border border-white/12 bg-white/[0.03] px-3 py-1 text-xs text-[#D4D6DA]"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              )}

              {/* Article FAQ Accordion */}
              {post.faqs?.length > 0 && (
                <section className="mt-14 border-t border-white/12 pt-10">
                  <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.18em] text-ns-accent-soft">
                    Frequently Asked Questions
                  </span>
                  <div className="mt-4 divide-y divide-white/10 border-y border-white/10">
                    {post.faqs.map((faq, idx) => {
                      const open = openFaq === idx;
                      return (
                        <div key={faq.question + idx} className="bg-black/40">
                          <button
                            type="button"
                            aria-expanded={open}
                            onClick={() => setOpenFaq(open ? null : idx)}
                            className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left text-sm font-semibold text-white"
                          >
                            <span>{faq.question}</span>
                            {open ? (
                              <Minus className="h-4 w-4 shrink-0 text-ns-accent-soft" />
                            ) : (
                              <Plus className="h-4 w-4 shrink-0 text-[#9CA3AF]" />
                            )}
                          </button>
                          <AnimatePresence initial={false}>
                            {open && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.25, ease: NS_EASE }}
                                className="overflow-hidden"
                              >
                                <p className="px-4 pb-5 text-xs leading-relaxed text-[#B5BAC2] sm:text-sm">
                                  {faq.answer}
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Off-Page Social Share Bar */}
              <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border border-white/12 bg-[#08090C] p-5">
                <span className="flex items-center gap-2 text-xs font-semibold text-white">
                  <Share2 className="h-4 w-4 text-ns-accent-soft" />
                  <span>Share this article</span>
                </span>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <a
                    href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-white/15 bg-black px-3 py-1.5 text-[#E4E7EC] hover:border-ns-accent hover:text-white"
                  >
                    WhatsApp
                  </a>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-white/15 bg-black px-3 py-1.5 text-[#E4E7EC] hover:border-ns-accent hover:text-white"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-white/15 bg-black px-3 py-1.5 text-[#E4E7EC] hover:border-ns-accent hover:text-white"
                  >
                    X / Twitter
                  </a>
                  <button
                    type="button"
                    onClick={copyLink}
                    className="inline-flex items-center gap-1.5 border border-ns-accent/50 bg-ns-accent/15 px-3 py-1.5 font-semibold text-ns-accent-soft hover:bg-ns-accent hover:text-ns-accent-ink"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Link2 className="h-3.5 w-3.5" />
                        <span>Copy link</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Right Sticky Sidebar: TOC + Internal SEO Service Links */}
            <aside className="space-y-6 lg:col-span-4">
              {headings.length > 0 && (
                <div className="border border-white/12 bg-[#07080B] p-6 lg:sticky lg:top-28">
                  <div className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.18em] text-ns-accent-soft">
                    In This Guide
                  </div>
                  <nav aria-label="Table of contents" className="mt-4 space-y-2.5">
                    {headings.map((h) => (
                      <a
                        key={h.id}
                        href={`#${h.id}`}
                        className={`block text-xs leading-snug text-[#B5BAC2] transition hover:text-white ${
                          h.level === 3 ? "pl-3.5 text-[11px] text-[#8B919A]" : "font-medium"
                        }`}
                      >
                        {h.text}
                      </a>
                    ))}
                  </nav>

                  {relatedServices.length > 0 && (
                    <div className="mt-8 border-t border-white/10 pt-6">
                      <div className="font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9CA3AF]">
                        Related Services
                      </div>
                      <div className="mt-3 space-y-2">
                        {relatedServices.slice(0, 4).map((svc) => (
                          <Link
                            key={svc.id}
                            href={`/services/${svc.slug}`}
                            className="flex items-center justify-between border border-white/[0.08] bg-black/70 px-3 py-2.5 text-xs text-[#E4E7EC] transition hover:border-ns-accent hover:text-white"
                          >
                            <span className="truncate">{svc.title}</span>
                            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-ns-accent-soft" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {headings.length === 0 && relatedServices.length > 0 && (
                <div className="border border-white/12 bg-[#07080B] p-6">
                  <div className="font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9CA3AF]">
                    Explore Services
                  </div>
                  <div className="mt-3 space-y-2">
                    {relatedServices.slice(0, 4).map((svc) => (
                      <Link
                        key={svc.id}
                        href={`/services/${svc.slug}`}
                        className="flex items-center justify-between border border-white/[0.08] bg-black/70 px-3 py-2.5 text-xs text-[#E4E7EC] transition hover:border-ns-accent hover:text-white"
                      >
                        <span className="truncate">{svc.title}</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-ns-accent-soft" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </article>

      <CosmicCtaSection
        headline="Want our team to build this for your business?"
        subheadline="Talk directly with NextStep Bengaluru about your website, search rankings, or growth plan."
        ctaLabel="Let's talk"
        ctaHref="/contact"
      />
    </div>
  );
}
