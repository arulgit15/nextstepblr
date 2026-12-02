"use client";

import React, { useState } from "react";
import Link from "next/link";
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
import { PlanetaryHorizon } from "@/components/cosmic/PlanetaryHorizon";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { DEFAULT_CONTACT_PAGE } from "@/lib/default-seed";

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
      {/* SECTION 1: Cosmic Centered Card Hero */}
      <section
        id="contact"
        className="relative overflow-hidden px-4 pt-32 pb-20 sm:px-8 sm:pt-36 sm:pb-24"
      >
        {/* Subtle vertical light spine connecting card into planetary horizon */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-16 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-ns-accent/50 via-ns-accent/20 to-ns-accent/70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-12 left-1/2 h-24 w-48 -translate-x-1/2 rounded-full bg-ns-accent/35 blur-[40px]"
        />

        <PlanetaryHorizon intensity="normal" />

        <div className="relative z-10 mx-auto max-w-[620px]">
          <Reveal>
            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#080A09]/92 p-7 shadow-[0_28px_90px_-24px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl sm:p-10">
              {/* Soft inner vertical ambient beam */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-1/2 w-28 -translate-x-1/2 bg-ns-accent/[0.06] blur-2xl"
              />

              <div className="relative z-10">
                <div className="text-center">
                  <h1 className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
                    {contactData.hero.headline}{" "}
                    <span className="font-editorial font-normal italic text-ns-accent">
                      {contactData.hero.headlineAccent}
                    </span>
                  </h1>
                  <p className="mx-auto mt-3.5 max-w-[44ch] text-xs leading-relaxed text-[#B5BAC2] sm:text-sm">
                    {contactData.hero.subtitle}
                  </p>
                </div>

                {submitted ? (
                  <div className="py-10 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-ns-accent/20 text-ns-accent">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <h2 className="mt-5 text-2xl font-semibold text-white">
                      Brief received!
                    </h2>
                    <p className="mt-2 text-sm text-[#B5BAC2]">
                      Your enquiry is in our studio pipeline. A {config.brand.agencyName}{" "}
                      strategist will reach out within one business day.
                    </p>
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
                      className="mt-6 rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-black transition hover:bg-ns-accent"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-8 space-y-4">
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
                          className="mb-1.5 block text-xs font-medium text-[#D4D6DA]"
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
                          className="ns-input h-11 w-full rounded-[10px] px-3.5 text-sm text-white placeholder:text-[#787E87]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="mb-1.5 block text-xs font-medium text-[#D4D6DA]"
                        >
                          Phone / WhatsApp
                        </label>
                        <div className="ns-input flex h-11 w-full items-center overflow-hidden rounded-[10px] focus-within:border-ns-accent focus-within:shadow-[inset_0_1px_3px_0_rgba(0,0,0,0.5),0_0_0_3px_rgba(var(--ns-accent-rgb),0.16)]">
                          <span className="border-r border-white/10 px-3 text-xs font-medium text-[#A3A7AD]">
                            {contactData.hero.phonePrefix}
                          </span>
                          <input
                            id="contact-phone"
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="98765 43210"
                            className="h-full w-full bg-transparent px-3 text-sm text-white placeholder:text-[#787E87] focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block text-xs font-medium text-[#D4D6DA]"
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
                          className="ns-input h-11 w-full rounded-[10px] px-3.5 text-sm text-white placeholder:text-[#787E87]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-company"
                          className="mb-1.5 block text-xs font-medium text-[#D4D6DA]"
                        >
                          Business or website
                        </label>
                        <input
                          id="contact-company"
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="e.g. acmestudio.in"
                          className="ns-input h-11 w-full rounded-[10px] px-3.5 text-sm text-white placeholder:text-[#787E87]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="mb-1.5 block text-xs font-medium text-[#D4D6DA]"
                      >
                        Primary focus <span className="text-[#787E87]">(optional)</span>
                      </label>
                      <select
                        id="contact-service"
                        value={serviceInterest}
                        onChange={(e) => setServiceInterest(e.target.value)}
                        className="ns-input h-11 w-full rounded-[10px] px-3.5 text-sm text-white"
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
                        <option value="Careers">Careers / Join {config.brand.agencyName}</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block text-xs font-medium text-[#D4D6DA]"
                      >
                        Message <span className="text-[#787E87]">optional</span>
                      </label>
                      <textarea
                        id="contact-message"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Hi! We're looking to scale qualified inbound leads and rebuild our website..."
                        className="ns-input w-full rounded-[12px] p-3.5 text-sm text-white placeholder:text-[#787E87]"
                      />
                    </div>

                    {error && (
                      <p
                        role="alert"
                        className="rounded-lg border border-red-500/30 bg-red-500/10 px-3.5 py-2 text-xs text-red-300"
                      >
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex h-12 w-full items-center justify-center gap-2 rounded-[10px] bg-ns-accent text-sm font-semibold text-ns-accent-ink shadow-[0_0_32px_rgba(var(--ns-accent-rgb),0.4)] transition hover:brightness-110 disabled:opacity-60"
                    >
                      <span>{submitting ? "Sending..." : contactData.hero.submitLabel}</span>
                    </button>

                    <div className="pt-1 text-center text-[11px] leading-relaxed text-[#8B919A]">
                      <p>{contactData.hero.privacyNote}</p>
                      <p>
                        By submitting, you agree to our{" "}
                        <Link
                          href="/privacy-policy"
                          className="underline decoration-white/30 underline-offset-2 hover:text-white"
                        >
                          Privacy Policy
                        </Link>
                        .
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Direct Studio Contact Bar */}
        <div className="relative z-10 mx-auto mt-10 max-w-[920px]">
          <div className="ns-glass grid grid-cols-1 gap-4 rounded-[20px] px-5 py-4 text-xs text-[#B5BAC2] sm:grid-cols-3">
            <a
              href={`mailto:${config.contact.email}`}
              className="flex items-center gap-2.5 transition hover:text-white"
            >
              <Mail className="h-4 w-4 shrink-0 text-ns-accent" />
              <span className="truncate">{config.contact.email}</span>
            </a>
            <a
              href={`tel:${config.contact.phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-2.5 transition hover:text-white"
            >
              <Phone className="h-4 w-4 shrink-0 text-ns-accent" />
              <span>{config.contact.phone}</span>
            </a>
            <div className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 shrink-0 text-ns-accent" />
              <span className="truncate" title={config.contact.address}>
                {config.contact.address}
              </span>
            </div>
          </div>
          <div className="mt-2.5 flex items-center justify-center gap-1.5 text-[11px] text-[#8B919A]">
            <Clock className="h-3.5 w-3.5 text-ns-accent" />
            <span>{config.contact.workingHours}</span>
          </div>
        </div>
      </section>

      {/* SECTION 2: What Happens Next — 3-Step Flow */}
      <section className="relative px-4 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-[1100px]">
          <Reveal className="text-center">
            <span className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-4 py-1 text-[11px] font-medium text-[#D4D6DA]">
              {contactData.stepsSection.badge}
            </span>
            <h2 className="mt-5 text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
              {contactData.stepsSection.headline}
              <span className="mt-1 block font-editorial font-normal italic text-ns-accent">
                {contactData.stepsSection.headlineAccent}
              </span>
            </h2>
          </Reveal>

          <div className="relative mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Dashed Horizontal Connectors on Desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-11 right-[18%] left-[18%] hidden border-t border-dashed border-white/12 md:block"
            />

            {contactData.stepsSection.steps.map((step, idx) => {
              const Icon = STEP_ICONS[idx % STEP_ICONS.length];
              return (
                <Reveal key={step.step} delay={idx * 0.08}>
                  <div className="ns-glass relative flex h-full flex-col justify-between rounded-[22px] p-7 transition duration-300 hover:border-ns-accent/35">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-ns-accent/40 bg-ns-accent/12 text-ns-accent shadow-[0_0_20px_rgba(var(--ns-accent-rgb),0.2)]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#8B919A]">
                          {step.step}
                        </span>
                      </div>

                      <h3 className="mt-7 text-lg font-semibold leading-snug text-white">
                        {step.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#A3A7AD]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3 (#faq): Read FAQ — General Questions */}
      <section
        id="faq"
        className="scroll-mt-24 border-t border-white/8 px-4 py-20 sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-[780px]">
          <Reveal className="text-center">
            <span className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-4 py-1 text-[11px] font-medium text-[#D4D6DA]">
              {contactData.faqSection.badge}
            </span>
            <h2 className="mt-5 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
              {contactData.faqSection.headline}{" "}
              <span className="font-editorial font-normal italic text-ns-accent drop-shadow-[0_0_24px_rgba(var(--ns-accent-rgb),0.3)]">
                {contactData.faqSection.headlineAccent}
              </span>
            </h2>
          </Reveal>

          <div className="mt-12 space-y-3">
            {contactData.faqSection.items.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={`${item.number}-${idx}`}
                  className={`rounded-[18px] border transition-colors duration-300 ${
                    isOpen
                      ? "border-ns-accent/40 bg-[#0A0F0D] shadow-[0_0_26px_-12px_rgba(var(--ns-accent-rgb),0.32)]"
                      : "border-white/10 bg-[#090B0D]/90 hover:border-white/20"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`font-mono-tabular text-xs font-semibold ${
                          isOpen ? "text-ns-accent" : "text-[#8B919A]"
                        }`}
                      >
                        {item.number}
                      </span>
                      <span className="text-sm font-semibold text-white sm:text-base">
                        {item.question}
                      </span>
                    </div>

                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition ${
                        isOpen
                          ? "border-ns-accent/50 bg-ns-accent/15 text-ns-accent"
                          : "border-white/15 bg-white/[0.03] text-[#B5BAC2]"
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
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pt-0 pb-5 pl-13 text-sm leading-relaxed text-[#B5BAC2] sm:px-6 sm:pl-14">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <Reveal className="mt-10 flex flex-col items-center justify-center gap-4 text-center">
            <p className="text-xs text-[#8B919A]">
              {contactData.faqSection.bottomPrompt}
            </p>
            <a
              href={contactData.faqSection.bottomCtaHref || "#contact"}
              className="ns-glass-accent inline-flex h-11 items-center gap-2 rounded-full px-6 text-xs font-semibold text-white transition hover:border-ns-accent hover:bg-ns-accent hover:text-ns-accent-ink"
            >
              <span>{contactData.faqSection.bottomCtaLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
