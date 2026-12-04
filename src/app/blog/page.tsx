import React from "react";
import type { Metadata } from "next";
import { listBlogPosts } from "@/lib/cms";
import { getPublicShellData } from "@/lib/public-data";
import { buildBaseStructuredData, buildPageMetadata, getSiteBaseUrl } from "@/lib/seo";
import { PublicShell } from "@/components/layout/PublicShell";
import { BlogIndexExperience } from "@/components/blog/BlogIndexExperience";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/blog", {
    title: "Blog & Practical Digital Guides | NextStep",
    description:
      "Plain-English guides on websites, branding, technical & local SEO, paid ads, and CRM workflows.",
  });
}

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ preview?: string }>;
}) {
  const sp = await searchParams;
  const shell = await getPublicShellData(sp, "/blog");
  const posts = await listBlogPosts(shell.isPreview);
  const baseUrl = getSiteBaseUrl();

  const blogSchemaNode = {
    "@type": "Blog",
    name: `${shell.config.brand.agencyName} Blog`,
    url: `${baseUrl}/blog`,
    publisher: { "@id": `${baseUrl}/#organization` },
    blogPost: posts.slice(0, 12).map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: `${baseUrl}/blog/${p.slug}`,
      datePublished: p.publishedAt || p.createdAt,
      dateModified: p.updatedAt,
    })),
  };

  return (
    <PublicShell
      {...shell}
      structuredData={buildBaseStructuredData("/blog", shell.config, [blogSchemaNode])}
    >
      <BlogIndexExperience posts={posts} />
    </PublicShell>
  );
}
