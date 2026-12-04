import React from "react";
import type { Metadata } from "next";
import { getContactPage } from "@/lib/cms";
import { getPublicShellData } from "@/lib/public-data";
import { buildBaseStructuredData, buildPageMetadata } from "@/lib/seo";
import { PublicShell } from "@/components/layout/PublicShell";
import { ContactExperience } from "@/components/contact/ContactForm";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/contact", {
    title: "Contact Us",
    description:
      "Get in touch with NextStep in Bengaluru for website engineering, branding, Google SEO, or digital campaigns.",
  });
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{
    preview?: string;
    service?: string;
    plan?: string;
    project?: string;
    subject?: string;
  }>;
}) {
  const sp = await searchParams;
  const shell = await getPublicShellData(sp, "/contact");
  const contactData = (await getContactPage(shell.isPreview)).data;
  const initialInterest =
    sp.service || sp.plan || sp.project || sp.subject || "";

  const faqNode =
    contactData.faqSection.items.length > 0
      ? [
          {
            "@type": "FAQPage",
            mainEntity: contactData.faqSection.items.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            })),
          },
        ]
      : [];

  return (
    <PublicShell
      {...shell}
      structuredData={buildBaseStructuredData("/contact", shell.config, faqNode)}
    >
      <ContactExperience
        config={shell.config}
        services={shell.services}
        contactData={contactData}
        initialInterest={initialInterest}
      />
    </PublicShell>
  );
}
