"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { SignalGridBackdrop } from "@/components/cosmic/SignalGridBackdrop";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid credentials");
      } else {
        window.location.assign("/admin");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden bg-[var(--ns-bg)] px-4">
      <SignalGridBackdrop variant="grid" />

      <div className="relative z-10 w-full max-w-[420px]">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-xs text-[#525866] transition hover:text-[#090A0E]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to NextStep</span>
        </Link>

        <div className="ns-glass-accent rounded-[24px] p-8">
          <div className="flex items-center gap-3">
            <BrandLogo
              agencyName="NextStep"
              width={122}
              height={56}
              priority
              className="h-9 w-auto object-contain"
            />
            <div className="border-l border-black/12 pl-3">
              <h1 className="text-base font-semibold text-[#090A0E]">
                Studio CMS
              </h1>
              <p className="text-[11px] text-[#525866]">
                Zero-code admin workspace
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="mt-7 space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="mb-1.5 block text-xs font-medium text-[#2E323B]"
              >
                Admin email
              </label>
              <input
                id="login-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@nextstep.agency"
                className="ns-input h-11 w-full rounded-[8px] px-3.5 text-sm text-[#090A0E] placeholder:text-[#666C7A]"
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="mb-1.5 block text-xs font-medium text-[#2E323B]"
              >
                Password
              </label>
              <input
                id="login-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="ns-input h-11 w-full rounded-[8px] px-3.5 text-sm text-[#090A0E] placeholder:text-[#666C7A]"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-lg border border-red-600/30 bg-red-50 px-3 py-2 text-xs text-red-700"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-ns-accent text-sm font-semibold text-ns-accent-ink transition hover:bg-[#090A0E] hover:text-white disabled:opacity-60"
            >
              <span>{loading ? "Signing in..." : "Sign in to CMS"}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
