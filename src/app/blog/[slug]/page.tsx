import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBlogPostBySlug, getSiteConfig } from "@/lib/cms";
import { getPublicShellData } from "@/lib/public-data";
import { buildBaseStructuredData, getSiteBaseUrl } from "@/lib/seo";
import { renderArticleMarkdown } from "@/lib/markdown";
import { PublicShell } from "@/components/layout/PublicShell";
import { BlogPostExperience } from "@/components/blog/BlogPostExperience";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ preview?: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sp = await searchParams;
  const includeDraft = sp?.preview === "1";
  const [post, { data: config }] = await Promise.all([
    getBlogPostBySlug(slug, includeDraft),
    getSiteConfig(),
  ]);

  if (!post) {
    return { title: "Article Not Found" };
  }

  const baseUrl = getSiteBaseUrl();
  const title = post.seoTitle || post.title;
  const description =
    post.seoDescription || post.excerpt || config.seoDefaults.defaultDescription;
  const canonical = post.canonicalUrl?.trim()
    ? post.canonicalUrl.startsWith("http")
      ? post.canonicalUrl
      : `${baseUrl}${post.canonicalUrl.startsWith("/") ? post.canonicalUrl : `/${post.canonicalUrl}`}`
    : `${baseUrl}/blog/${post.slug}`;

  const rawOg = post.ogImage || post.coverImageUrl || config.seoDefaults.defaultOgImage;
  const ogImage = rawOg
    ? rawOg.startsWith("http")
      ? rawOg
      : `${baseUrl}${rawOg.startsWith("/") ? rawOg : `/${rawOg}`}`
    : undefined;

  return {
    title,
    description,
    robots: post.status === "published" ? "index, follow" : "noindex, nofollow",
    alternates: { canonical },
    openGraph: {
      type: "article",
      locale: "en_IN",
      siteName: config.brand.agencyName,
      url: canonical,
      title,
      description,
      publishedTime: post.publishedAt || post.createdAt,
      modifiedTime: post.updatedAt,
      authors: [post.authorName],
      tags: post.tags,
      images: ogImage
        ? [{ url: ogImage, width: 1200, height: 630, alt: post.coverImageAlt || title }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ogImage ? [ogImage] : undefined,
    },
  };
}

export default async function BlogPostPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ preview?: string }>;
}) {
  const { slug } = await params;
  const sp = await searchParams;
  const shell = await getPublicShellData(sp, `/blog/${slug}`);
  const post = await getBlogPostBySlug(slug, shell.isPreview);

  if (!post) {
    notFound();
  }

  const { html, headings } = renderArticleMarkdown(post.contentMarkdown);
  const baseUrl = getSiteBaseUrl();
  const canonicalUrl = post.canonicalUrl?.trim()
    ? post.canonicalUrl.startsWith("http")
      ? post.canonicalUrl
      : `${baseUrl}${post.canonicalUrl.startsWith("/") ? post.canonicalUrl : `/${post.canonicalUrl}`}`
    : `${baseUrl}/blog/${post.slug}`;

  const imageUrl = post.ogImage || post.coverImageUrl || shell.config.seoDefaults.defaultOgImage;
  const resolvedImage = imageUrl
    ? imageUrl.startsWith("http")
      ? imageUrl
      : `${baseUrl}${imageUrl.startsWith("/") ? imageUrl : `/${imageUrl}`}`
    : undefined;

  const extraNodes: Record<string, unknown>[] = [
    {
      "@type": "BlogPosting",
      headline: post.title,
      description: post.seoDescription || post.excerpt,
      mainEntityOfPage: canonicalUrl,
      datePublished: post.publishedAt || post.createdAt,
      dateModified: post.updatedAt,
      author: {
        "@type": "Person",
        name: post.authorName,
        ...(post.authorRole ? { jobTitle: post.authorRole } : {}),
      },
      publisher: { "@id": `${baseUrl}/#organization` },
      wordCount: post.contentMarkdown.trim().split(/\s+/).filter(Boolean).length,
      ...(post.tags.length > 0 ? { keywords: post.tags.join(", ") } : {}),
      ...(resolvedImage ? { image: resolvedImage } : {}),
    },
  ];

  if (post.faqs?.length > 0) {
    extraNodes.push({
      "@type": "FAQPage",
      mainEntity: post.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    });
  }

  return (
    <PublicShell
      {...shell}
      structuredData={buildBaseStructuredData(`/blog/${post.slug}`, shell.config, extraNodes)}
    >
      <BlogPostExperience
        post={post}
        articleHtml={html}
        headings={headings}
        canonicalUrl={canonicalUrl}
        relatedServices={shell.services}
      />
    </PublicShell>
  );
}
