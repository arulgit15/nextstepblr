import React from "react";
import type { Metadata } from "next";
import { getContactPage } from "@/lib/cms";
import { getPublicShellData } from "@/lib/public-data";
import { buildPageMetadata } from "@/lib/seo";
import { PublicShell } from "@/components/layout/PublicShell";
import { ContactExperience } from "@/components/contact/ContactForm";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/contact", {
    title: "Contact Us",
    description: "Start your next growth sprint with NextStep Digital Agency.",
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

  return (
    <PublicShell {...shell}>
      <ContactExperience
        config={shell.config}
        services={shell.services}
        contactData={contactData}
        initialInterest={initialInterest}
      />
    </PublicShell>
  );
}
