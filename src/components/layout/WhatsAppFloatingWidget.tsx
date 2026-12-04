"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Loader2, X } from "lucide-react";

interface WhatsAppFloatingWidgetProps {
  phone: string;
  agencyName: string;
}

function sanitizeWaDigits(phone: string): string {
  const digits = phone.replace(/[^0-9]/g, "");
  return digits || "917975725630";
}

function WhatsAppIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16.004c0 2.353.615 4.651 1.784 6.678L2.667 29.333l6.824-1.789a13.29 13.29 0 0 0 6.513 1.693h.005c7.362 0 13.331-5.972 13.331-13.334 0-3.562-1.387-6.912-3.905-9.431a13.24 13.24 0 0 0-9.431-3.805Zm0 24.334h-.004a11.06 11.06 0 0 1-5.637-1.543l-.405-.24-4.05 1.062 1.081-3.948-.263-.42a11.03 11.03 0 0 1-1.693-5.908c0-6.1 4.962-11.062 11.066-11.062 2.955 0 5.733 1.151 7.821 3.24a10.99 10.99 0 0 1 3.241 7.822c0 6.101-4.963 11.063-11.157 10.997Zm6.068-8.288c-.333-.167-1.969-.972-2.274-1.083-.305-.11-.527-.166-.749.167-.222.333-.86 1.083-1.054 1.305-.194.222-.388.25-.721.083-.333-.166-1.406-.518-2.678-1.653-.99-.883-1.659-1.973-1.853-2.306-.194-.333-.021-.513.146-.679.15-.149.333-.388.499-.583.167-.194.222-.333.333-.555.111-.222.055-.416-.028-.583-.083-.166-.749-1.804-1.026-2.47-.27-.65-.545-.562-.749-.572-.194-.01-.416-.012-.638-.012s-.583.083-.888.416c-.305.333-1.165 1.138-1.165 2.775s1.193 3.219 1.359 3.441c.167.222 2.347 3.584 5.686 5.026.794.343 1.414.548 1.898.701.797.253 1.523.217 2.096.132.639-.095 1.969-.805 2.246-1.582.277-.777.277-1.443.194-1.582-.083-.139-.305-.222-.638-.388Z" />
    </svg>
  );
}

export function WhatsAppFloatingWidget({
  phone,
  agencyName,
}: WhatsAppFloatingWidgetProps) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [userPhone, setUserPhone] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const waDigits = sanitizeWaDigits(phone);
  const directWaUrl = `https://wa.me/${waDigits}?text=${encodeURIComponent(
    `Hi ${agencyName}, I'd like to discuss growing our brand.`
  )}`;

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
          email,
          phone: userPhone,
          message,
          source: "whatsapp_floating_widget",
          website_hp: honeypot,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setError(json.error || "Please check your details and try again.");
        setSubmitting(false);
        return;
      }

      const lines = [
        `Hi ${agencyName}, I'm ${name.trim()}.`,
        email.trim() ? `Email: ${email.trim()}` : "",
        userPhone.trim() ? `Phone: ${userPhone.trim()}` : "",
        message.trim() ? `Project brief: ${message.trim()}` : "",
      ].filter(Boolean);

      const waUrl = `https://wa.me/${waDigits}?text=${encodeURIComponent(
        lines.join("\n")
      )}`;

      setSubmittedUrl(waUrl);
      setSubmitting(false);
      window.open(waUrl, "_blank", "noopener,noreferrer");
    } catch {
      setError("Network error. Please try again.");
      setSubmitting(false);
    }
  }

  function resetForm() {
    setSubmittedUrl(null);
    setError("");
    setName("");
    setEmail("");
    setUserPhone("");
    setMessage("");
  }

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      {open && (
        <div
          id="ns-whatsapp-popover"
          role="dialog"
          aria-label="WhatsApp quick enquiry"
          className="mb-3 w-[min(calc(100vw-2.5rem),350px)] overflow-hidden rounded-2xl border border-[#1E222D] bg-white shadow-[0_24px_60px_rgba(9,10,14,0.28)]"
        >
          {/* Dark branded header */}
          <div className="flex items-center justify-between bg-[#090A0E] px-4 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366]/15 text-[#25D366]">
                <WhatsAppIcon className="h-4.5 w-4.5" />
              </span>
              <div>
                <p className="text-sm font-semibold leading-tight">
                  Chat with {agencyName}
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-white/75">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#25D366]" />
                  Submit brief &amp; open WhatsApp
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp widget"
              className="flex h-8 w-8 items-center justify-center rounded-full text-white/75 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="p-4">
            {submittedUrl ? (
              <div className="py-4 text-center">
                <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366]/15 text-[#15803D]">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <p className="text-base font-semibold text-[#090A0E]">
                  Saved &amp; ready on WhatsApp
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#454A57]">
                  Your details are in our pipeline. Continue the conversation on
                  WhatsApp below.
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-[#25D366] px-4 text-xs font-bold text-[#090A0E] transition hover:bg-[#1EB954]"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Open WhatsApp Chat
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="h-9 text-xs font-medium text-[#454A57] transition hover:text-[#090A0E]"
                  >
                    Send another enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                {/* Honeypot */}
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />

                <div>
                  <label
                    htmlFor="wa-widget-name"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-[#454A57]"
                  >
                    Name *
                  </label>
                  <input
                    id="wa-widget-name"
                    type="text"
                    required
                    minLength={2}
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1 h-9.5 w-full rounded-lg border border-[#D4D8E0] bg-white px-3 text-sm text-[#090A0E] outline-none transition placeholder:text-[#6E7485] focus:border-[#090A0E]"
                  />
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="wa-widget-email"
                      className="block text-[11px] font-semibold uppercase tracking-wider text-[#454A57]"
                    >
                      Email *
                    </label>
                    <input
                      id="wa-widget-email"
                      type="email"
                      required
                      placeholder="you@brand.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1 h-9.5 w-full rounded-lg border border-[#D4D8E0] bg-white px-3 text-sm text-[#090A0E] outline-none transition placeholder:text-[#6E7485] focus:border-[#090A0E]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="wa-widget-phone"
                      className="block text-[11px] font-semibold uppercase tracking-wider text-[#454A57]"
                    >
                      WhatsApp No.
                    </label>
                    <input
                      id="wa-widget-phone"
                      type="tel"
                      placeholder="+91 98765..."
                      value={userPhone}
                      onChange={(e) => setUserPhone(e.target.value)}
                      className="mt-1 h-9.5 w-full rounded-lg border border-[#D4D8E0] bg-white px-3 text-sm text-[#090A0E] outline-none transition placeholder:text-[#6E7485] focus:border-[#090A0E]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="wa-widget-message"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-[#454A57]"
                  >
                    Goal / Message
                  </label>
                  <textarea
                    id="wa-widget-message"
                    rows={2}
                    placeholder="What are you looking to scale?"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-1 w-full resize-none rounded-lg border border-[#D4D8E0] bg-white px-3 py-2 text-sm text-[#090A0E] outline-none transition placeholder:text-[#6E7485] focus:border-[#090A0E]"
                  />
                </div>

                {error && (
                  <p className="rounded-md bg-[#E00000]/10 px-2.5 py-1.5 text-xs font-medium text-[#C60000]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 text-xs font-bold text-[#090A0E] transition hover:bg-[#1EB954] disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <WhatsAppIcon className="h-4 w-4" />
                      Submit &amp; Chat on WhatsApp
                    </>
                  )}
                </button>

                <div className="pt-0.5 text-center">
                  <a
                    href={directWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-[#454A57] transition hover:text-[#090A0E]"
                  >
                    Skip form &amp; open WhatsApp directly
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Medium-sized stylized floating WhatsApp button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="ns-whatsapp-popover"
        aria-label={open ? "Close WhatsApp enquiry" : "Chat with us on WhatsApp"}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#25D366] bg-[#090A0E] text-[#25D366] shadow-[0_12px_32px_rgba(9,10,14,0.34)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#111318] hover:shadow-[0_16px_36px_rgba(37,211,102,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
      >
        {open ? (
          <X className="h-6 w-6 text-white" />
        ) : (
          <>
            <WhatsAppIcon className="h-7 w-7 transition-transform duration-200 group-hover:scale-105" />
            <span
              aria-hidden="true"
              className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5"
            >
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-60" />
              <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-[#090A0E] bg-[#25D366]" />
            </span>
          </>
        )}
      </button>
    </div>
  );
}
