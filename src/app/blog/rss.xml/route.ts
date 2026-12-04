import { listBlogPosts, getSiteConfig } from "@/lib/cms";
import { getSiteBaseUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

function xmlEscape(str: string): string {
  return (str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const baseUrl = getSiteBaseUrl();
  const [{ data: config }, posts] = await Promise.all([
    getSiteConfig(),
    listBlogPosts(false),
  ]);

  const itemsXml = posts
    .map((post) => {
      const link = `${baseUrl}/blog/${post.slug}`;
      const pubDate = new Date(post.publishedAt || post.updatedAt || post.createdAt).toUTCString();
      const desc = post.seoDescription || post.excerpt || post.title;
      return `    <item>
      <title>${xmlEscape(post.title)}</title>
      <link>${xmlEscape(link)}</link>
      <guid isPermaLink="true">${xmlEscape(link)}</guid>
      <pubDate>${xmlEscape(pubDate)}</pubDate>
      <category>${xmlEscape(post.category)}</category>
      <description>${xmlEscape(desc)}</description>
    </item>`;
    })
    .join("\n");

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xmlEscape(config.brand.agencyName)} Blog</title>
    <link>${xmlEscape(`${baseUrl}/blog`)}</link>
    <atom:link href="${xmlEscape(`${baseUrl}/blog/rss.xml`)}" rel="self" type="application/rss+xml" />
    <description>${xmlEscape(config.seoDefaults.defaultDescription)}</description>
    <language>en-in</language>
${itemsXml}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=300",
    },
  });
}
