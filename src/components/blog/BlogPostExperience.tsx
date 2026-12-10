"use client";

import React, { useEffect, useState } from "react";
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
  const [activeHeading, setActiveHeading] = useState<string>(
    headings[0]?.id || ""
  );

  useEffect(() => {
    if (headings.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHeading(entry.target.id);
          }
        }
      },
      { rootMargin: "-112px 0px -65% 0px", threshold: 0.01 }
    );
    for (const h of headings) {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [headings]);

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
      {/* Article Header — overflow-x-clip keeps lg:sticky TOC working */}
      <article className="relative overflow-x-clip px-4 pt-24 pb-16 sm:px-8 lg:pt-28">
        <SectionAtmosphere texture="carbon" glow="top-right" horizonTop={false} intensity="subtle" />
        <div className="relative z-10 mx-auto max-w-[1180px]">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 font-mono-tabular text-xs text-[var(--ns-text-muted)] transition hover:text-[var(--ns-text-primary)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All articles</span>
            </Link>

            <span className="border border-ns-accent/35 bg-ns-accent/12 px-3 py-1 font-mono-tabular text-[11px] font-semibold uppercase tracking-wider text-ns-accent-soft">
              {post.category}
            </span>
          </div>

          <header className="max-w-[78ch]">
            <h1 className="text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--ns-text-primary)] sm:text-5xl lg:text-6xl">
              {post.title}
            </h1>

            {post.excerpt && (
              <p className="mt-5 text-base leading-relaxed text-[var(--ns-text-secondary)] sm:text-lg">
                {post.excerpt}
              </p>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-[var(--ns-border)] py-4 text-xs text-[var(--ns-text-muted)]">
              <div>
                <span className="font-semibold text-[var(--ns-text-primary)]">{post.authorName}</span>
                {post.authorRole && (
                  <span className="text-[var(--ns-text-muted)]"> · {post.authorRole}</span>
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
            <div className="mt-10 overflow-hidden rounded-2xl border border-[var(--ns-border)] bg-[#090A0E]">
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
                <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-[var(--ns-border)] pt-6">
                  <span className="font-mono-tabular text-[11px] uppercase tracking-wider text-[var(--ns-text-muted)]">
                    Topics:
                  </span>
                  {post.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-[var(--ns-border)] bg-[var(--ns-surface)] px-3 py-1 text-xs text-[var(--ns-text-secondary)]"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              )}

              {/* Article FAQ Accordion */}
              {post.faqs?.length > 0 && (
                <section className="mt-14 border-t border-[var(--ns-border)] pt-10">
                  <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.18em] text-ns-accent-soft">
                    Frequently Asked Questions
                  </span>
                  <div className="mt-4 divide-y divide-[var(--ns-border)] border-y border-[var(--ns-border)]">
                    {post.faqs.map((faq, idx) => {
                      const open = openFaq === idx;
                      return (
                        <div key={faq.question + idx} className={open ? "bg-[var(--ns-surface-elevated)]" : "bg-[var(--ns-surface)]"}>
                          <button
                            type="button"
                            aria-expanded={open}
                            onClick={() => setOpenFaq(open ? null : idx)}
                            className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left text-sm font-semibold text-[var(--ns-text-primary)]"
                          >
                            <span>{faq.question}</span>
                            {open ? (
                              <Minus className="h-4 w-4 shrink-0 text-ns-accent-soft" />
                            ) : (
                              <Plus className="h-4 w-4 shrink-0 text-[var(--ns-text-muted)]" />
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
                                <p className="px-4 pb-5 text-xs leading-relaxed text-[var(--ns-text-secondary)] sm:text-sm">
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
              <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--ns-border)] bg-[var(--ns-surface)] p-5">
                <span className="flex items-center gap-2 text-xs font-semibold text-[var(--ns-text-primary)]">
                  <Share2 className="h-4 w-4 text-ns-accent-soft" />
                  <span>Share this article</span>
                </span>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <a
                    href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded border border-[var(--ns-border-strong)] bg-[var(--ns-bg-alt)] px-3 py-1.5 text-[var(--ns-text-primary)] hover:border-ns-accent"
                  >
                    WhatsApp
                  </a>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded border border-[var(--ns-border-strong)] bg-[var(--ns-bg-alt)] px-3 py-1.5 text-[var(--ns-text-primary)] hover:border-ns-accent"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded border border-[var(--ns-border-strong)] bg-[var(--ns-bg-alt)] px-3 py-1.5 text-[var(--ns-text-primary)] hover:border-ns-accent"
                  >
                    X / Twitter
                  </a>
                  <button
                    type="button"
                    onClick={copyLink}
                    className="inline-flex items-center gap-1.5 rounded border border-ns-accent/45 bg-ns-accent/15 px-3 py-1.5 font-semibold text-ns-accent-soft hover:bg-ns-accent hover:text-ns-accent-ink"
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
            <aside className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto space-y-6">
              {headings.length > 0 && (
                <div className="rounded-xl border border-[var(--ns-border)] bg-[var(--ns-surface)] p-6">
                  <div className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.18em] text-ns-accent-soft">
                    In This Guide
                  </div>
                  <nav aria-label="Table of contents" className="mt-4 space-y-2">
                    {headings.map((h) => {
                      const isActive = activeHeading === h.id;
                      return (
                        <a
                          key={h.id}
                          href={`#${h.id}`}
                          onClick={() => setActiveHeading(h.id)}
                          className={`block border-l-2 py-0.5 text-xs leading-snug transition ${
                            isActive
                              ? "border-ns-accent pl-2.5 font-semibold text-ns-accent-soft"
                              : h.level === 3
                              ? "border-transparent pl-4 text-[11px] text-[var(--ns-text-muted)] hover:text-ns-accent-soft"
                              : "border-transparent pl-2 font-medium text-[var(--ns-text-secondary)] hover:text-ns-accent-soft"
                          }`}
                        >
                          {h.text}
                        </a>
                      );
                    })}
                  </nav>

                  {relatedServices.length > 0 && (
                    <div className="mt-7 border-t border-[var(--ns-border)] pt-5">
                      <div className="font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--ns-text-muted)]">
                        Related Services
                      </div>
                      <div className="mt-3 space-y-2">
                        {relatedServices.slice(0, 4).map((svc) => (
                          <Link
                            key={svc.id}
                            href={`/services/${svc.slug}`}
                            className="flex items-center justify-between rounded-lg border border-[var(--ns-border)] bg-[var(--ns-bg-alt)] px-3 py-2.5 text-xs font-medium text-[var(--ns-text-primary)] transition hover:border-ns-accent"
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
                <div className="rounded-xl border border-[var(--ns-border)] bg-[var(--ns-surface)] p-6">
                  <div className="font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--ns-text-muted)]">
                    Explore Services
                  </div>
                  <div className="mt-3 space-y-2">
                    {relatedServices.slice(0, 4).map((svc) => (
                      <Link
                        key={svc.id}
                        href={`/services/${svc.slug}`}
                        className="flex items-center justify-between rounded-lg border border-[var(--ns-border)] bg-[var(--ns-bg-alt)] px-3 py-2.5 text-xs font-medium text-[var(--ns-text-primary)] transition hover:border-ns-accent"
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
