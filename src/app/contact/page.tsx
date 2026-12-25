import React from "react";
import type { Metadata } from "next";
import { getContactPage } from "@/lib/cms";
import { getPublicShellData } from "@/lib/public-data";
import { buildBaseStructuredData, buildPageMetadata } from "@/lib/seo";
import { PublicShell } from "@/components/layout/PublicShell";
import { ContactExperience } from "@/components/contact/ContactForm";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/contact", {
    title: "Contact Us",
    description:
      "Get in touch with NextStep in Bengaluru for website engineering, branding, Google SEO, or digital campaigns.",
  });
}

export default async function ContactPage() {
  const [shell, contactRes] = await Promise.all([
    getPublicShellData(undefined, "/contact"),
    getContactPage(false),
  ]);
  const contactData = contactRes.data;
  const initialInterest = "";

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
