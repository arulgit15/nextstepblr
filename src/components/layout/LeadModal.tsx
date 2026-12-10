"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Sparkles, X } from "lucide-react";
import type { SiteConfigData } from "@/types/cms";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { NS_EASE } from "@/components/motion/MotionPrimitives";

export function LeadModal({
  isOpen,
  onClose,
  config,
  source = "modal",
}: {
  isOpen: boolean;
  onClose: () => void;
  config: SiteConfigData;
  source?: string;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [waHref, setWaHref] = useState("");

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (isOpen) {
      window.addEventListener("keydown", onKey);
    }
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          source,
          website_hp: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Please check your details and try again.");
      } else {
        const waDigits = config.contact.phone.replace(/[^0-9]/g, "") || "917975725630";
        const waText = [
          `Hi ${config.brand.agencyName}, I'm ${name.trim()}.`,
          email.trim() ? `Email: ${email.trim()}` : "",
          phone.trim() ? `Phone: ${phone.trim()}` : "",
        ]
          .filter(Boolean)
          .join("\n");
        setWaHref(`https://wa.me/${waDigits}?text=${encodeURIComponent(waText)}`);
        setSuccess(true);
        setName("");
        setPhone("");
        setEmail("");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090A0E]/60 p-4 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="lead-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.4, ease: NS_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="ns-panel-accent relative w-full max-w-[460px] p-7 sm:p-8"
          >
            <div className="pointer-events-none absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-ns-accent" />
            <div className="pointer-events-none absolute top-0 right-0 h-3 w-3 border-t-2 border-r-2 border-ns-accent" />
            <div className="pointer-events-none absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-ns-accent" />
            <div className="pointer-events-none absolute right-0 bottom-0 h-3 w-3 border-r-2 border-b-2 border-ns-accent" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-md border border-[var(--ns-border)] bg-[var(--ns-surface-elevated)] text-[var(--ns-text-muted)] transition hover:border-ns-accent hover:text-[var(--ns-text-primary)]"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Brand mark */}
            <div className="mb-4 flex justify-center">
              <BrandLogo
                logoUrl={config.brand.logoUrl}
                agencyName={config.brand.agencyName}
                width={122}
                height={56}
                className="h-8 w-auto max-w-[150px] object-contain"
              />
            </div>

            {success ? (
              <div className="py-6 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-ns-accent/15 text-ns-accent-soft">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-semibold text-[var(--ns-text-primary)]">
                  Request received.
                </h3>
                <p className="mt-2 text-sm text-[var(--ns-text-secondary)]">
                  Thank you! A NextStep growth strategist will reach out{" "}
                  {config.contact.replySlaText.toLowerCase()}
                </p>
                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
                  {waHref && (
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center justify-center rounded-full bg-[#25D366] px-6 text-sm font-bold text-[#090A0E] transition hover:bg-[#1EB954]"
                    >
                      Send on WhatsApp →
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setSuccess(false);
                      onClose();
                    }}
                    className="inline-flex h-11 items-center justify-center rounded-full bg-[var(--ns-surface-invert)] px-6 text-sm font-semibold text-[var(--ns-bg)] transition hover:bg-ns-accent hover:text-white"
                  >
                    Back to site
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="text-center">
                  <h2
                    id="lead-modal-title"
                    className="text-2xl font-semibold tracking-tight text-[var(--ns-text-primary)] sm:text-[26px]"
                  >
                    {config.leadModal.heading}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--ns-text-secondary)] sm:text-sm">
                    {config.leadModal.subheading}
                  </p>
                  <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[var(--ns-border)] bg-[var(--ns-surface-elevated)] px-3 py-1 text-[11px] font-medium text-[var(--ns-text-secondary)]">
                    <Sparkles className="h-3 w-3 text-ns-accent-soft" />
                    <span>{config.leadModal.badgeText}</span>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  {/* Honeypot field */}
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

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="modal-name"
                        className="mb-1.5 block text-xs font-medium text-[var(--ns-text-secondary)]"
                      >
                        Name
                      </label>
                      <input
                        id="modal-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your name"
                        className="ns-input h-11 w-full rounded-[8px] px-3.5 text-sm placeholder:text-[var(--ns-text-dim)]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="modal-phone"
                        className="mb-1.5 block text-xs font-medium text-[var(--ns-text-secondary)]"
                      >
                        Phone
                      </label>
                      <input
                        id="modal-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Enter your phone"
                        className="ns-input h-11 w-full rounded-[8px] px-3.5 text-sm placeholder:text-[var(--ns-text-dim)]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="modal-email"
                      className="mb-1.5 block text-xs font-medium text-[var(--ns-text-secondary)]"
                    >
                      Email
                    </label>
                    <input
                      id="modal-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="ns-input h-11 w-full rounded-[8px] px-3.5 text-sm placeholder:text-[var(--ns-text-dim)]"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-[8px] border border-red-500/40 bg-red-950/35 px-3 py-2 text-xs text-red-300"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="group relative flex h-12 w-full items-center justify-center rounded-full bg-ns-accent text-sm font-semibold tracking-wide text-white transition hover:bg-white hover:text-[#090A0E] disabled:opacity-60"
                  >
                    <span className="uppercase tracking-[0.14em]">
                      {submitting
                        ? "Submitting..."
                        : config.leadModal.submitLabel}
                    </span>
                    <span className="absolute right-1.5 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#090A0E] transition-transform group-hover:translate-x-0.5">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </button>

                  <p className="text-center text-[11px] text-[var(--ns-text-muted)]">
                    {config.leadModal.privacyText.replace(
                      "Privacy Policy",
                      ""
                    )}
                    <Link
                      href="/privacy-policy"
                      onClick={onClose}
                      className="text-[var(--ns-text-primary)] underline decoration-[var(--ns-border-strong)] underline-offset-2 hover:text-ns-accent-soft"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
