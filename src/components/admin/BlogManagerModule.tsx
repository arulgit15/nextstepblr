"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  CircleAlert,
  ExternalLink,
  Loader2,
  Pencil,
  Plus,
  Search,
  Star,
  Trash2,
} from "lucide-react";
import type { BlogPost, FaqItem } from "@/types/cms";
import {
  AdminCard,
  ConfirmDialog,
  Field,
  MediaPickerField,
  inputCls,
  textareaCls,
} from "@/components/admin/AdminPrimitives";

function toSlug(s: string) {
  return s
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function emptyPost(): Omit<
  BlogPost,
  "id" | "createdAt" | "updatedAt" | "readingTimeMinutes"
> & { id?: string } {
  return {
    slug: "",
    title: "",
    excerpt: "",
    contentMarkdown: "",
    coverImageUrl: null,
    coverImageAlt: "",
    category: "Guides",
    tags: [],
    authorName: "NextStep Team",
    authorRole: "Digital Studio",
    focusKeyword: "",
    seoTitle: "",
    seoDescription: "",
    canonicalUrl: "",
    ogImage: null,
    faqs: [],
    isFeatured: false,
    status: "draft",
    publishedAt: null,
  };
}

export function BlogManagerModule({
  notify,
}: {
  notify: (t: "success" | "error", m: string) => void;
}) {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<ReturnType<typeof emptyPost> | null>(
    null
  );
  const [slugTouched, setSlugTouched] = useState(false);
  const [tagsInput, setTagsInput] = useState("");
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<BlogPost | null>(null);
  const [filterText, setFilterText] = useState("");

  async function load() {
    setLoading(true);
    const res = await fetch("/api/admin/blog");
    if (res.ok) {
      const d = await res.json();
      setPosts(d.posts || []);
    }
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  function startEdit(p: BlogPost) {
    setEditing({ ...p });
    setTagsInput((p.tags || []).join(", "));
    setSlugTouched(true);
  }

  function startNew() {
    setEditing(emptyPost());
    setTagsInput("");
    setSlugTouched(false);
  }

  async function savePost(publishStatus?: "draft" | "published") {
    if (!editing) return;
    if (!editing.title.trim()) {
      notify("error", "Article title is required.");
      return;
    }
    setSaving(true);
    const parsedTags = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const payload = {
      ...editing,
      slug: editing.slug.trim() || toSlug(editing.title),
      tags: parsedTags,
      status: publishStatus || editing.status,
    };

    const res = await fetch("/api/admin/blog", {
      method: editing.id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: payload }),
    });
    const d = await res.json();
    if (res.ok) {
      notify(
        "success",
        payload.status === "published"
          ? "Article saved & published live!"
          : "Draft article saved."
      );
      setEditing(null);
      await load();
    } else {
      notify("error", d.error || "Could not save blog article.");
    }
    setSaving(false);
  }

  async function handleDelete(post: BlogPost) {
    const res = await fetch(`/api/admin/blog?id=${post.id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      notify("success", "Article deleted.");
      await load();
    } else {
      const d = await res.json().catch(() => ({}));
      notify("error", d.error || "Could not delete article.");
    }
    setConfirmDelete(null);
  }

  const seoChecks = useMemo(() => {
    if (!editing) return [];
    const titleToCheck = (editing.seoTitle || editing.title).trim();
    const descToCheck = (editing.seoDescription || editing.excerpt).trim();
    const body = editing.contentMarkdown || "";
    const words = body.trim().split(/\s+/).filter(Boolean).length;
    const kw = editing.focusKeyword.trim().toLowerCase();
    const hasH2 = /^##\s+/m.test(body);
    const hasInternalLink = /\]\(\/(services|work|about|contact|team|blog)/i.test(
      body
    );

    return [
      {
        label: `SEO Title length (${titleToCheck.length}/60 chars)`,
        ok: titleToCheck.length >= 30 && titleToCheck.length <= 65,
      },
      {
        label: `Meta Description length (${descToCheck.length}/160 chars)`,
        ok: descToCheck.length >= 90 && descToCheck.length <= 165,
      },
      {
        label: kw
          ? `Focus keyword "${editing.focusKeyword}" in title/slug`
          : "Add a focus keyword for targeted SEO",
        ok: Boolean(
          kw &&
            (titleToCheck.toLowerCase().includes(kw) ||
              (editing.slug || "").toLowerCase().includes(toSlug(kw)))
        ),
      },
      {
        label: `Structured H2 sections (## Heading)`,
        ok: hasH2,
      },
      {
        label: `Content depth (${words} words · target 300+)`,
        ok: words >= 300,
      },
      {
        label: "Cover image + descriptive alt text",
        ok: Boolean(editing.coverImageUrl && editing.coverImageAlt.trim()),
      },
      {
        label: "Internal link to /services, /work, or /contact",
        ok: hasInternalLink,
      },
    ];
  }, [editing]);

  const filteredPosts = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    if (!q) return posts;
    return posts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q)
    );
  }, [posts, filterText]);

  if (loading) {
    return (
      <div className="flex h-60 items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-ns-accent" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {!editing ? (
        <AdminCard
          title="Blog Articles & SEO Manager"
          description="Publish guides, local/industry posts, and client stories with built-in On-Page SEO checks, FAQ schema, and automatic sitemap & RSS updates."
          actions={
            <button
              type="button"
              onClick={startNew}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-ns-accent px-3.5 text-xs font-semibold text-ns-accent-ink hover:bg-white hover:text-black"
            >
              <Plus className="h-3.5 w-3.5" /> New Article
            </button>
          }
        >
          <div className="mb-4 flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/60 px-3">
            <Search className="h-3.5 w-3.5 text-zinc-500" />
            <input
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder="Search articles by title, slug, or category..."
              className="h-9 w-full bg-transparent text-xs text-white placeholder:text-zinc-500 focus:outline-none"
            />
          </div>

          {filteredPosts.length === 0 ? (
            <div className="rounded-xl border border-dashed border-zinc-800 bg-zinc-950/60 p-8 text-center">
              <p className="text-sm font-medium text-white">No blog articles yet</p>
              <p className="mt-1 text-xs text-zinc-400">
                Click &ldquo;New Article&rdquo; to write your first SEO-ready post. Only published articles appear on `/blog`, `sitemap.xml`, and `/blog/rss.xml`.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {filteredPosts.map((p) => (
                <div
                  key={p.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-3 text-xs"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {p.coverImageUrl ? (
                      <img
                        src={p.coverImageUrl}
                        alt=""
                        className="h-11 w-16 shrink-0 rounded-lg border border-zinc-800 object-cover"
                      />
                    ) : (
                      <div className="flex h-11 w-16 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-black font-mono text-[10px] text-zinc-500">
                        BLOG
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 font-semibold text-white">
                        <span className="truncate">{p.title}</span>
                        {p.isFeatured && (
                          <Star className="h-3.5 w-3.5 shrink-0 fill-ns-accent text-ns-accent" />
                        )}
                        <span
                          className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] ${
                            p.status === "published"
                              ? "bg-ns-accent/15 text-ns-accent"
                              : "bg-amber-500/15 text-amber-300"
                          }`}
                        >
                          {p.status}
                        </span>
                      </div>
                      <div className="mt-0.5 truncate text-[11px] text-zinc-400">
                        /blog/{p.slug} · {p.category} · {p.readingTimeMinutes} min read
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={`/blog/${p.slug}?preview=1`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-8 items-center gap-1 rounded-lg border border-zinc-800 px-2.5 text-zinc-300 hover:bg-zinc-800"
                    >
                      <span>Preview</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                    <button
                      type="button"
                      onClick={() => startEdit(p)}
                      className="inline-flex h-8 items-center gap-1 rounded-lg border border-zinc-700 px-2.5 text-zinc-200 hover:bg-zinc-800"
                    >
                      <Pencil className="h-3 w-3" /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(p)}
                      className="inline-flex h-8 items-center rounded-lg border border-red-500/30 px-2 text-red-400 hover:bg-red-500/10"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </AdminCard>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <AdminCard
              title={editing.id ? `Edit: ${editing.title}` : "Write New Article"}
              actions={
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="rounded-lg border border-zinc-700 px-3 py-1.5 text-xs text-zinc-300 hover:bg-zinc-800"
                >
                  Back to Articles
                </button>
              }
            >
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="Headline (H1)">
                    <input
                      value={editing.title}
                      onChange={(e) => {
                        const title = e.target.value;
                        setEditing({
                          ...editing,
                          title,
                          slug: slugTouched ? editing.slug : toSlug(title),
                        });
                      }}
                      placeholder="e.g., Technical SEO Checklist for Indian E-Commerce Websites"
                      className={inputCls}
                    />
                  </Field>
                  <Field label="URL Slug">
                    <input
                      value={editing.slug}
                      onChange={(e) => {
                        setSlugTouched(true);
                        setEditing({ ...editing, slug: toSlug(e.target.value) });
                      }}
                      placeholder="technical-seo-checklist"
                      className={inputCls}
                    />
                  </Field>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <Field label="Category">
                    <input
                      value={editing.category}
                      onChange={(e) =>
                        setEditing({ ...editing, category: e.target.value })
                      }
                      placeholder="SEO & Search"
                      className={inputCls}
                    />
                  </Field>
                  <Field label="Author Name">
                    <input
                      value={editing.authorName}
                      onChange={(e) =>
                        setEditing({ ...editing, authorName: e.target.value })
                      }
                      className={inputCls}
                    />
                  </Field>
                  <Field label="Author Role">
                    <input
                      value={editing.authorRole}
                      onChange={(e) =>
                        setEditing({ ...editing, authorRole: e.target.value })
                      }
                      className={inputCls}
                    />
                  </Field>
                </div>

                <Field
                  label="Summary / Excerpt"
                  hint="Shown on the /blog index card and article lead paragraph."
                >
                  <textarea
                    rows={2}
                    value={editing.excerpt}
                    onChange={(e) =>
                      setEditing({ ...editing, excerpt: e.target.value })
                    }
                    className={textareaCls}
                  />
                </Field>

                <Field
                  label="Article Content (Markdown)"
                  hint="Use ## Heading for H2 sections (auto-builds Table of Contents), ### Heading for H3, - for bullet lists, **bold**, and [Link text](/services/seo) for internal links."
                >
                  <textarea
                    rows={14}
                    value={editing.contentMarkdown}
                    onChange={(e) =>
                      setEditing({ ...editing, contentMarkdown: e.target.value })
                    }
                    placeholder={"## Why page speed impacts leads\n\nWrite clear paragraphs here...\n\n[Explore our SEO service](/services/seo)"}
                    className={`${textareaCls} font-mono text-[12px] leading-relaxed`}
                  />
                </Field>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <MediaPickerField
                    label="Cover Image"
                    value={editing.coverImageUrl || ""}
                    onChange={(url) =>
                      setEditing({ ...editing, coverImageUrl: url || null })
                    }
                    folder="general"
                  />
                  <Field label="Cover Image Alt Text (SEO + A11y)">
                    <input
                      value={editing.coverImageAlt}
                      onChange={(e) =>
                        setEditing({ ...editing, coverImageAlt: e.target.value })
                      }
                      placeholder="Descriptive alt text for search engines"
                      className={inputCls}
                    />
                  </Field>
                </div>

                <Field label="Tags (comma-separated)">
                  <input
                    value={tagsInput}
                    onChange={(e) => setTagsInput(e.target.value)}
                    placeholder="SEO, Next.js, Bengaluru, Local Search"
                    className={inputCls}
                  />
                </Field>

                {/* FAQ Schema Builder */}
                <div className="space-y-3 border-t border-zinc-800 pt-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xs font-semibold text-white">
                        Article FAQs (Auto FAQPage JSON-LD Schema)
                      </h3>
                      <p className="text-[11px] text-zinc-500">
                        Optional Q&amp;As rendered at the bottom of the post for rich search results.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setEditing({
                          ...editing,
                          faqs: [
                            ...(editing.faqs || []),
                            { question: "", answer: "" },
                          ],
                        })
                      }
                      className="rounded-lg border border-zinc-700 px-2.5 py-1 text-[11px] font-medium text-white hover:bg-zinc-800"
                    >
                      + Add FAQ
                    </button>
                  </div>

                  {(editing.faqs || []).map((faq: FaqItem, idx: number) => (
                    <div
                      key={idx}
                      className="space-y-2 rounded-xl border border-zinc-800 bg-black/50 p-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <input
                          value={faq.question}
                          onChange={(e) => {
                            const next = [...(editing.faqs || [])];
                            next[idx] = { ...next[idx], question: e.target.value };
                            setEditing({ ...editing, faqs: next });
                          }}
                          placeholder="Question"
                          className={inputCls}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const next = (editing.faqs || []).filter(
                              (_, i) => i !== idx
                            );
                            setEditing({ ...editing, faqs: next });
                          }}
                          className="p-2 text-red-400 hover:text-red-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <textarea
                        rows={2}
                        value={faq.answer}
                        onChange={(e) => {
                          const next = [...(editing.faqs || [])];
                          next[idx] = { ...next[idx], answer: e.target.value };
                          setEditing({ ...editing, faqs: next });
                        }}
                        placeholder="Clear answer..."
                        className={textareaCls}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </AdminCard>
          </div>

          {/* Right Sidebar: SEO Controls + Live Checklist */}
          <div className="space-y-6 lg:col-span-4">
            <AdminCard title="Publish & Featured">
              <div className="space-y-3 text-xs">
                <label className="flex items-center gap-2 text-zinc-200">
                  <input
                    type="checkbox"
                    checked={editing.isFeatured}
                    onChange={(e) =>
                      setEditing({ ...editing, isFeatured: e.target.checked })
                    }
                    className="h-4 w-4 accent-[var(--ns-accent)]"
                  />
                  <span>Feature at top of `/blog`</span>
                </label>

                <div className="flex flex-col gap-2 pt-2">
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => savePost("published")}
                    className="flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-ns-accent text-xs font-semibold text-ns-accent-ink hover:bg-white hover:text-black disabled:opacity-50"
                  >
                    {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                    <span>Save &amp; Publish Live</span>
                  </button>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => savePost("draft")}
                    className="flex h-9 w-full items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900 text-xs font-medium text-white hover:bg-zinc-800 disabled:opacity-50"
                  >
                    Save as Draft
                  </button>
                </div>
              </div>
            </AdminCard>

            <AdminCard
              title="On-Page & Off-Page SEO"
              description="Customize metadata shared on Google, WhatsApp, LinkedIn, and X."
            >
              <div className="space-y-3">
                <Field label="Focus Keyword">
                  <input
                    value={editing.focusKeyword}
                    onChange={(e) =>
                      setEditing({ ...editing, focusKeyword: e.target.value })
                    }
                    placeholder="e.g., website speed optimisation india"
                    className={inputCls}
                  />
                </Field>
                <Field label="SEO Meta Title">
                  <input
                    value={editing.seoTitle}
                    onChange={(e) =>
                      setEditing({ ...editing, seoTitle: e.target.value })
                    }
                    placeholder="Defaults to article headline"
                    className={inputCls}
                  />
                </Field>
                <Field label="SEO Meta Description">
                  <textarea
                    rows={3}
                    value={editing.seoDescription}
                    onChange={(e) =>
                      setEditing({ ...editing, seoDescription: e.target.value })
                    }
                    placeholder="120-160 characters for Google snippets"
                    className={textareaCls}
                  />
                </Field>
                <Field label="Canonical URL Override (optional)">
                  <input
                    value={editing.canonicalUrl}
                    onChange={(e) =>
                      setEditing({ ...editing, canonicalUrl: e.target.value })
                    }
                    placeholder="Leave blank for auto canonical"
                    className={inputCls}
                  />
                </Field>
                <MediaPickerField
                  label="Custom Social OG Image (optional)"
                  value={editing.ogImage || ""}
                  onChange={(url) =>
                    setEditing({ ...editing, ogImage: url || null })
                  }
                  folder="general"
                />
              </div>
            </AdminCard>

            <AdminCard title="Live SEO Checklist">
              <div className="space-y-2.5 text-xs">
                {seoChecks.map((c) => (
                  <div key={c.label} className="flex items-start gap-2">
                    {c.ok ? (
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    ) : (
                      <CircleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                    )}
                    <span className={c.ok ? "text-zinc-200" : "text-zinc-400"}>
                      {c.label}
                    </span>
                  </div>
                ))}
              </div>
            </AdminCard>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(confirmDelete)}
        title="Delete Article"
        message={`Delete "${confirmDelete?.title}"? This removes it permanently from /blog and your sitemap.`}
        onCancel={() => setConfirmDelete(null)}
        onConfirm={() => confirmDelete && handleDelete(confirmDelete)}
      />
    </div>
  );
}
