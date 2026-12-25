"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileCheck2,
  Mail,
  MapPin,
  MessageSquare,
  Minus,
  Phone,
  Plus,
  Search,
} from "lucide-react";
import type { ContactPageData, ServiceItem, SiteConfigData } from "@/types/cms";
import { SignalGridBackdrop } from "@/components/cosmic/SignalGridBackdrop";
import { SectionAtmosphere } from "@/components/cosmic/SectionAtmosphere";
import { NS_EASE, Reveal } from "@/components/motion/MotionPrimitives";
import { TiltSpotlightCard } from "@/components/motion/TiltSpotlightCard";
import { HeroIllustrationStage } from "@/components/motion/HeroIllustrationStage";
import { DEFAULT_CONTACT_PAGE } from "@/lib/default-seed";

const AmbientShaderCanvas = dynamic(
  () =>
    import("@/components/motion/AmbientShaderCanvas").then(
      (m) => m.AmbientShaderCanvas
    ),
  { ssr: false }
);

const STEP_ICONS = [MessageSquare, Search, FileCheck2];

export function ContactExperience({
  config,
  services,
  contactData = DEFAULT_CONTACT_PAGE,
  initialInterest = "",
}: {
  config: SiteConfigData;
  services: ServiceItem[];
  contactData?: ContactPageData;
  initialInterest?: string;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [serviceInterest, setServiceInterest] = useState(initialInterest);
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    if (initialInterest) return;
    const params = new URLSearchParams(window.location.search);
    const val =
      params.get("service") ||
      params.get("plan") ||
      params.get("project") ||
      params.get("subject") ||
      "";
    if (val) setServiceInterest(val);
  }, [initialInterest]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const normalizedPhone = phone.trim()
        ? phone.trim().startsWith("+")
          ? phone.trim()
          : `${contactData.hero.phonePrefix} ${phone.trim()}`.trim()
        : "";

      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone: normalizedPhone,
          company,
          serviceInterest,
          message,
          source: "contact_page",
          website_hp: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Please check your inputs.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-[var(--ns-bg)]">
      {/* SECTION 1: 12-Column Studio Intake Split */}
      <section
        id="contact"
        className="relative overflow-hidden border-b border-[var(--ns-border)] px-4 pt-24 pb-12 sm:px-8 sm:pt-28 sm:pb-14"
      >
        <SignalGridBackdrop variant="grid" perspectiveFloor cornerHatch />

        <div className="relative z-10 mx-auto grid max-w-[1320px] grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Studio Brief + Direct Coordinates */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.2em] text-ns-accent-soft">
                Start A Project
              </span>
              <h1 className="mt-4 text-4xl font-semibold leading-[1.03] tracking-[-0.03em] text-[var(--ns-text-primary)] sm:text-6xl">
                {contactData.hero.headline}{" "}
                <span className="font-editorial font-normal italic text-ns-accent-soft">
                  {contactData.hero.headlineAccent}
                </span>
              </h1>
              <p className="mt-4 max-w-[44ch] text-sm leading-relaxed text-[var(--ns-text-secondary)] sm:text-base">
                {contactData.hero.subtitle}
              </p>

              <div className="mt-6">
                <HeroIllustrationStage
                  src="/images/catalogue/mascots-device-heads.webp"
                  alt="NextStep multi-discipline squad ready to discuss design, web, video, and growth"
                  width={934}
                  height={1078}
                  maxWidthClass="max-w-[260px] sm:max-w-[295px]"
                  topBadge={{
                    icon: "zap",
                    eyebrow: "Direct Line",
                    label: "Talk to the Builders",
                  }}
                  bottomBadge={{ label: "Reply in 1 Day" }}
                />
              </div>
            </div>

            <div className="mt-10 divide-y divide-[var(--ns-border)] rounded-xl border border-[var(--ns-border)] bg-[var(--ns-surface)] shadow-[0_16px_38px_-24px_rgba(0,0,0,0.45)]">
              <a
                href={`mailto:${config.contact.email}`}
                className="flex items-center justify-between px-5 py-4 text-xs text-[var(--ns-text-secondary)] transition hover:bg-[var(--ns-surface-elevated)] hover:text-[var(--ns-text-primary)]"
              >
                <span className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-ns-accent-soft" />
                  <span>{config.contact.email}</span>
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-[var(--ns-text-muted)]" />
              </a>
              <a
                href={`tel:${config.contact.phone.replace(/\s+/g, "")}`}
                className="flex items-center justify-between px-5 py-4 text-xs text-[var(--ns-text-secondary)] transition hover:bg-[var(--ns-surface-elevated)] hover:text-[var(--ns-text-primary)]"
              >
                <span className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-ns-accent-soft" />
                  <span>{config.contact.phone}</span>
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-[var(--ns-text-muted)]" />
              </a>
              <div className="flex items-start gap-3 px-5 py-4 text-xs text-[var(--ns-text-secondary)]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ns-accent-soft" />
                <span>{config.contact.address}</span>
              </div>
              <div className="flex items-center gap-3 px-5 py-3.5 font-mono-tabular text-[11px] text-[var(--ns-text-muted)]">
                <Clock className="h-3.5 w-3.5 shrink-0 text-ns-accent-soft" />
                <span>{config.contact.workingHours}</span>
              </div>
            </div>
          </div>

          {/* Right: Structured Studio Brief Form */}
          <div className="lg:col-span-7">
            <TiltSpotlightCard accentGlow className="ns-panel-accent relative rounded-2xl p-6 sm:p-10">
              <div className="pointer-events-none absolute top-0 left-0 h-3.5 w-3.5 border-t-2 border-l-2 border-ns-accent" />
              <div className="pointer-events-none absolute top-0 right-0 h-3.5 w-3.5 border-t-2 border-r-2 border-ns-accent" />
              <div className="pointer-events-none absolute bottom-0 left-0 h-3.5 w-3.5 border-b-2 border-l-2 border-ns-accent" />
              <div className="pointer-events-none absolute right-0 bottom-0 h-3.5 w-3.5 border-r-2 border-b-2 border-ns-accent" />

              {submitted ? (
                <div className="py-12 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center bg-ns-accent/15 text-ns-accent-soft">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h2 className="mt-5 text-2xl font-semibold text-[var(--ns-text-primary)]">
                    Brief received!
                  </h2>
                  <p className="mt-2 text-sm text-[var(--ns-text-secondary)]">
                    Your enquiry is in our studio pipeline. A{" "}
                    {config.brand.agencyName} strategist will reach out within
                    one business day.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={`https://wa.me/${config.contact.phone.replace(/[^0-9]/g, "") || "917975725630"}?text=${encodeURIComponent(
                        [
                          `Hi ${config.brand.agencyName}, I'm ${name.trim()}.`,
                          email.trim() ? `Email: ${email.trim()}` : "",
                          phone.trim() ? `Phone: ${phone.trim()}` : "",
                          company.trim() ? `Brand: ${company.trim()}` : "",
                          serviceInterest.trim() ? `Interest: ${serviceInterest.trim()}` : "",
                          message.trim() ? `Brief: ${message.trim()}` : "",
                        ]
                          .filter(Boolean)
                          .join("\n")
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center bg-[#25D366] px-6 py-2.5 text-xs font-bold text-[#090A0E] transition hover:bg-[#1EB954]"
                    >
                      Send on WhatsApp →
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setEmail("");
                        setPhone("");
                        setCompany("");
                        setMessage("");
                      }}
                      className="bg-[#090A0E] px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-ns-accent"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    name="website_hp"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-medium text-[var(--ns-text-secondary)]"
                      >
                        Your name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name"
                        className="ns-input h-11 w-full rounded-[6px] px-3.5 text-sm placeholder:text-[var(--ns-text-dim)]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="mb-1.5 block text-xs font-medium text-[var(--ns-text-secondary)]"
                      >
                        Phone / WhatsApp
                      </label>
                      <div className="ns-input flex h-11 w-full items-center overflow-hidden rounded-[6px] focus-within:border-ns-accent">
                        <span className="border-r border-[var(--ns-border)] px-3 font-mono-tabular text-xs font-medium text-[var(--ns-text-muted)]">
                          {contactData.hero.phonePrefix}
                        </span>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="98765 43210"
                          className="h-full w-full bg-transparent px-3 text-sm text-[var(--ns-text-primary)] placeholder:text-[var(--ns-text-dim)] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-medium text-[var(--ns-text-secondary)]"
                      >
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="ns-input h-11 w-full rounded-[6px] px-3.5 text-sm placeholder:text-[var(--ns-text-dim)]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-company"
                        className="mb-1.5 block text-xs font-medium text-[var(--ns-text-secondary)]"
                      >
                        Business or website
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="e.g. acmestudio.in"
                        className="ns-input h-11 w-full rounded-[6px] px-3.5 text-sm placeholder:text-[var(--ns-text-dim)]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="mb-1.5 block text-xs font-medium text-[var(--ns-text-secondary)]"
                    >
                      Primary focus{" "}
                      <span className="text-[var(--ns-text-muted)]">(optional)</span>
                    </label>
                    <select
                      id="contact-service"
                      value={serviceInterest}
                      onChange={(e) => setServiceInterest(e.target.value)}
                      className="ns-input h-11 w-full rounded-[6px] px-3.5 text-sm"
                    >
                      <option value="">Select service or retainer</option>
                      <option value="Full-Stack Growth Retainer">
                        Full-Stack Growth Retainer
                      </option>
                      {services.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="Careers">
                        Careers / Join {config.brand.agencyName}
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-medium text-[var(--ns-text-secondary)]"
                    >
                      Message <span className="text-[var(--ns-text-muted)]">(optional)</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Hi! We're looking to scale qualified inbound leads and rebuild our website..."
                      className="ns-input w-full rounded-[6px] p-3.5 text-sm placeholder:text-[var(--ns-text-dim)]"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="border border-red-500/40 bg-red-950/35 px-3.5 py-2 text-xs text-red-300"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-ns-accent text-xs font-semibold uppercase tracking-[0.08em] text-ns-accent-ink transition hover:bg-white hover:text-[#090A0E] disabled:opacity-60"
                  >
                    <span>
                      {submitting ? "Sending..." : contactData.hero.submitLabel}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <div className="pt-1 text-center text-[11px] leading-relaxed text-[var(--ns-text-muted)]">
                    <p>{contactData.hero.privacyNote}</p>
                    <p>
                      By submitting, you agree to our{" "}
                      <Link
                        href="/privacy-policy"
                        className="text-[var(--ns-text-primary)] underline decoration-[var(--ns-border-strong)] underline-offset-2 hover:text-ns-accent-soft"
                      >
                        Privacy Policy
                      </Link>
                      .
                    </p>
                  </div>
                </form>
              )}
            </TiltSpotlightCard>
          </div>
        </div>
      </section>

      {/* SECTION 2: What Happens Next — Bordered 3-Step Track */}
      <section className="relative overflow-hidden border-b border-[var(--ns-border)] bg-[var(--ns-bg-alt)] px-4 py-20 sm:px-8">
        <SectionAtmosphere texture="diagonal" glow="bottom-left" horizonTop intensity="subtle" />
        <div className="relative z-10 mx-auto max-w-[1280px]">
          <Reveal className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.2em] text-ns-accent-soft">
                {contactData.stepsSection.badge}
              </span>
              <h2 className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] text-[var(--ns-text-primary)] sm:text-5xl">
                {contactData.stepsSection.headline}{" "}
                <span className="font-editorial font-normal italic text-ns-accent-soft">
                  {contactData.stepsSection.headlineAccent}
                </span>
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 divide-y divide-[var(--ns-border)] rounded-2xl border border-[var(--ns-border)] bg-[var(--ns-surface)] shadow-[0_18px_40px_-24px_rgba(0,0,0,0.45)] md:grid-cols-3 md:divide-x md:divide-y-0">
            {contactData.stepsSection.steps.map((step, idx) => {
              const Icon = STEP_ICONS[idx % STEP_ICONS.length];
              return (
                <div key={step.step} className="p-7 sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-ns-accent/35 bg-ns-accent/15 text-ns-accent-soft">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-mono-tabular text-xs text-[var(--ns-text-muted)]">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-[var(--ns-text-primary)]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--ns-text-secondary)] sm:text-sm">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3 (#faq): Split 4/8 FAQ Accordion */}
      <section
        id="faq"
        className="relative overflow-hidden scroll-mt-24 bg-[var(--ns-bg)] px-4 py-20 sm:px-8 sm:py-28"
      >
        <SectionAtmosphere texture="carbon" glow="top-right" horizonTop intensity="subtle" />
        <div className="relative z-10 mx-auto grid max-w-[1280px] grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.2em] text-ns-accent-soft">
              {contactData.faqSection.badge}
            </span>
            <h2 className="mt-3 text-4xl font-semibold tracking-[-0.03em] text-[var(--ns-text-primary)] sm:text-5xl">
              {contactData.faqSection.headline}{" "}
              <span className="font-editorial font-normal italic text-ns-accent-soft">
                {contactData.faqSection.headlineAccent}
              </span>
            </h2>
            <p className="mt-4 text-xs text-[var(--ns-text-muted)]">
              {contactData.faqSection.bottomPrompt}
            </p>
            <a
              href={contactData.faqSection.bottomCtaHref || "#contact"}
              className="mt-6 inline-flex h-11 items-center gap-2 rounded-lg border border-ns-accent bg-ns-accent px-5 text-xs font-semibold uppercase tracking-[0.08em] text-ns-accent-ink transition hover:border-white hover:bg-white hover:text-[#090A0E]"
            >
              <span>{contactData.faqSection.bottomCtaLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="divide-y divide-[var(--ns-border)] border-y border-[var(--ns-border)] lg:col-span-8">
            {contactData.faqSection.items.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={`${item.number}-${idx}`}
                  className={isOpen ? "bg-[var(--ns-surface-elevated)]" : ""}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-4 py-5 text-left sm:px-6"
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`font-mono-tabular text-xs font-semibold ${
                          isOpen ? "text-ns-accent-soft" : "text-[var(--ns-text-muted)]"
                        }`}
                      >
                        {item.number}
                      </span>
                      <span className="text-sm font-semibold text-[var(--ns-text-primary)] sm:text-base">
                        {item.question}
                      </span>
                    </div>

                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md border transition ${
                        isOpen
                          ? "border-ns-accent bg-ns-accent text-ns-accent-ink"
                          : "border-[var(--ns-border)] bg-[var(--ns-surface)] text-[var(--ns-text-secondary)]"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: NS_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-5 pl-12 text-sm leading-relaxed text-[var(--ns-text-secondary)] sm:px-6 sm:pl-14">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
