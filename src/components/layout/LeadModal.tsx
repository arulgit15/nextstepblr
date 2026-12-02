"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Sparkles, X } from "lucide-react";
import type { SiteConfigData } from "@/types/cms";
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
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
            className="ns-glass-accent relative w-full max-w-[460px] rounded-[32px] p-7 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#A3A7AD] transition hover:border-white/25 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Brand mark */}
            <div className="mb-4 flex justify-center">
              {config.brand.logoUrl &&
              config.brand.logoUrl !== "/images/nextstep-mark.svg" ? (
                <img
                  src={config.brand.logoUrl}
                  alt={config.brand.agencyName}
                  className="h-7 w-auto max-w-[140px] object-contain"
                />
              ) : (
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-ns-accent/40 bg-[#0B0F0A] text-xs font-bold text-ns-accent">
                    {config.brand.agencyName.slice(0, 1).toUpperCase()}
                  </span>
                  <span className="text-sm font-semibold tracking-wider text-white uppercase">
                    {config.brand.agencyName}
                  </span>
                </div>
              )}
            </div>

            {success ? (
              <div className="py-6 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-ns-accent/20 text-ns-accent">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-semibold text-white">
                  Request received.
                </h3>
                <p className="mt-2 text-sm text-[#D4D6DA]">
                  Thank you! A NextStep growth strategist will reach out{" "}
                  {config.contact.replySlaText.toLowerCase()}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSuccess(false);
                    onClose();
                  }}
                  className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-black transition hover:bg-ns-accent"
                >
                  Back to site
                </button>
              </div>
            ) : (
              <>
                <div className="text-center">
                  <h2
                    id="lead-modal-title"
                    className="text-2xl font-semibold tracking-tight text-white sm:text-[26px]"
                  >
                    {config.leadModal.heading}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#A3A7AD] sm:text-sm">
                    {config.leadModal.subheading}
                  </p>
                  <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-[#D4D6DA]">
                    <Sparkles className="h-3 w-3 text-ns-accent" />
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
                        className="mb-1.5 block text-xs font-medium text-[#D4D6DA]"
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
                        className="ns-input h-11 w-full rounded-[8px] px-3.5 text-sm text-white placeholder:text-[#8B919A]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="modal-phone"
                        className="mb-1.5 block text-xs font-medium text-[#D4D6DA]"
                      >
                        Phone
                      </label>
                      <input
                        id="modal-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Enter your phone"
                        className="ns-input h-11 w-full rounded-[8px] px-3.5 text-sm text-white placeholder:text-[#8B919A]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="modal-email"
                      className="mb-1.5 block text-xs font-medium text-[#D4D6DA]"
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
                      className="ns-input h-11 w-full rounded-[8px] px-3.5 text-sm text-white placeholder:text-[#8B919A]"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-[8px] border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="group relative flex h-12 w-full items-center justify-center rounded-full bg-gradient-to-b from-white to-[#D4D6DA] text-sm font-semibold tracking-wide text-black transition hover:from-ns-accent hover:to-ns-accent-soft disabled:opacity-60"
                  >
                    <span className="uppercase tracking-[0.14em]">
                      {submitting
                        ? "Submitting..."
                        : config.leadModal.submitLabel}
                    </span>
                    <span className="absolute right-1.5 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--ns-bg)] text-white transition-transform group-hover:translate-x-0.5">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </button>

                  <p className="text-center text-[11px] text-[#8B919A]">
                    {config.leadModal.privacyText.replace(
                      "Privacy Policy",
                      ""
                    )}
                    <Link
                      href="/privacy-policy"
                      onClick={onClose}
                      className="text-white underline decoration-white/30 underline-offset-2 hover:text-ns-accent"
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
