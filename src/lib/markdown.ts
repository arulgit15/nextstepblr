export interface TocHeading {
  id: string;
  level: 2 | 3;
  text: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function renderInlineMarkdown(raw: string): string {
  let out = escapeHtml(raw);
  // Inline code
  out = out.replace(
    /`([^`]+)`/g,
    '<code class="rounded border border-[var(--ns-border)] bg-[var(--ns-surface-elevated)] px-1.5 py-0.5 font-mono-tabular text-[0.88em] text-[var(--ns-text-primary)]">$1</code>'
  );
  // Bold
  out = out.replace(
    /\*\*([^*]+)\*\*/g,
    '<strong class="font-semibold text-[var(--ns-text-primary)]">$1</strong>'
  );
  // Italic
  out = out.replace(
    /\*([^*]+)\*/g,
    '<em class="italic text-[var(--ns-text-secondary)]">$1</em>'
  );
  // Links [label](url) - allow relative paths & http(s)
  out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, label: string, href: string) => {
    const cleanHref = href.trim();
    const safeUrl =
      cleanHref.startsWith("/") || /^https?:\/\//i.test(cleanHref)
        ? cleanHref
        : "#";
    const isExternal = /^https?:\/\//i.test(safeUrl);
    const rel = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
    return `<a href="${escapeHtml(safeUrl)}"${rel} class="font-medium text-ns-accent-soft underline decoration-ns-accent/55 underline-offset-4 hover:text-[var(--ns-text-primary)]">${label}</a>`;
  });
  return out;
}

export function renderArticleMarkdown(markdown: string): {
  html: string;
  headings: TocHeading[];
} {
  const lines = (markdown || "").replace(/\r\n/g, "\n").split("\n");
  const headings: TocHeading[] = [];
  const blocks: string[] = [];
  let listItems: string[] = [];
  let paraLines: string[] = [];

  function flushParagraph() {
    if (paraLines.length > 0) {
      blocks.push(
        `<p class="mt-4 text-sm leading-relaxed text-[var(--ns-text-secondary)] sm:text-base sm:leading-7">${renderInlineMarkdown(
          paraLines.join(" ")
        )}</p>`
      );
      paraLines = [];
    }
  }

  function flushList() {
    if (listItems.length > 0) {
      blocks.push(
        `<ul class="mt-4 space-y-2 border-l-2 border-ns-accent/50 pl-5 text-sm leading-relaxed text-[var(--ns-text-secondary)] sm:text-base">${listItems
          .map(
            (li) =>
              `<li class="list-disc text-[var(--ns-text-secondary)] marker:text-ns-accent-soft">${renderInlineMarkdown(
                li
              )}</li>`
          )
          .join("")}</ul>`
      );
      listItems = [];
    }
  }

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }

    const h2 = line.match(/^##\s+(.+)$/);
    if (h2) {
      flushParagraph();
      flushList();
      const text = h2[1].trim();
      const id = slugifyHeading(text) || `section-${headings.length + 1}`;
      headings.push({ id, level: 2, text });
      blocks.push(
        `<h2 id="${escapeHtml(id)}" class="scroll-mt-28 mt-10 text-2xl font-semibold tracking-tight text-[var(--ns-text-primary)] sm:text-3xl">${renderInlineMarkdown(
          text
        )}</h2>`
      );
      continue;
    }

    const h3 = line.match(/^###\s+(.+)$/);
    if (h3) {
      flushParagraph();
      flushList();
      const text = h3[1].trim();
      const id = slugifyHeading(text) || `sub-${headings.length + 1}`;
      headings.push({ id, level: 3, text });
      blocks.push(
        `<h3 id="${escapeHtml(id)}" class="scroll-mt-28 mt-7 text-xl font-semibold text-[var(--ns-text-primary)]">${renderInlineMarkdown(
          text
        )}</h3>`
      );
      continue;
    }

    const bq = line.match(/^>\s+(.+)$/);
    if (bq) {
      flushParagraph();
      flushList();
      blocks.push(
        `<blockquote class="mt-6 border-l-3 border-ns-accent bg-[var(--ns-surface-elevated)] px-5 py-4 font-editorial text-lg italic text-[var(--ns-text-primary)]">${renderInlineMarkdown(
          bq[1]
        )}</blockquote>`
      );
      continue;
    }

    const li = line.match(/^[-*]\s+(.+)$/);
    if (li) {
      flushParagraph();
      listItems.push(li[1]);
      continue;
    }

    flushList();
    paraLines.push(line);
  }

  flushParagraph();
  flushList();

  return { html: blocks.join("\n"), headings };
}
