"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Command, Terminal } from "lucide-react";
import type { HomepageData } from "@/types/cms";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { TiltSpotlightCard } from "@/components/motion/TiltSpotlightCard";
import { SectionAtmosphere } from "@/components/cosmic/SectionAtmosphere";
import { useLeadModal } from "@/components/layout/PublicShell";

export function AiSearchSection({
  data,
  agencyName,
}: {
  data: HomepageData["aiSimulator"];
  agencyName: string;
}) {
  const { openLeadModal } = useLeadModal();
  const [activeIdx, setActiveIdx] = useState(0);
  const firstEntry = data.entries[0];
  const [typedQuestion, setTypedQuestion] = useState(firstEntry?.question || "");
  const [typedAnswer, setTypedAnswer] = useState(firstEntry?.answer || "");
  const [isWriting, setIsWriting] = useState(false);
  const initialRenderRef = useRef(true);

  const activeEntry = data.entries[activeIdx] || firstEntry;

  useEffect(() => {
    if (!activeEntry) return;
    if (initialRenderRef.current) {
      initialRenderRef.current = false;
      return;
    }

    setTypedQuestion("");
    setTypedAnswer("");
    setIsWriting(false);

    let qIdx = 0;
    let aIdx = 0;
    let answerTimer: number | undefined;

    const qTimer = window.setInterval(() => {
      qIdx += 3;
      setTypedQuestion(activeEntry.question.slice(0, qIdx));
      if (qIdx >= activeEntry.question.length) {
        window.clearInterval(qTimer);
        setIsWriting(true);
        answerTimer = window.setInterval(() => {
          aIdx += 5;
          setTypedAnswer(activeEntry.answer.slice(0, aIdx));
          if (aIdx >= activeEntry.answer.length) {
            setIsWriting(false);
            window.clearInterval(answerTimer);
          }
        }, 16);
      }
    }, 16);

    return () => {
      window.clearInterval(qTimer);
      if (answerTimer) window.clearInterval(answerTimer);
    };
  }, [activeIdx, activeEntry]);

  return (
    <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#040406]/80 py-20 sm:py-28">
      <SectionAtmosphere texture="scanlines" glow="center" horizonTop intensity="medium" />
      <div className="relative z-10 mx-auto max-w-[1260px] px-4 sm:px-8">
        <Reveal className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 border border-white/12 bg-white/[0.03] px-3 py-1 font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-ns-accent-soft">
              <Command className="h-3 w-3" />
              <span>{data.badge}</span>
            </span>
            <h2 className="mt-3 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
              {data.headline}
            </h2>
            <p className="mt-2.5 max-w-[54ch] text-sm text-[#A3A7AD]">
              {data.subheadline}
            </p>
          </div>

          <Link
            href={data.ctaHref || "/contact"}
            className="inline-flex h-11 w-fit shrink-0 items-center gap-2 border border-ns-accent bg-ns-accent px-5 text-xs font-semibold uppercase tracking-[0.08em] text-ns-accent-ink transition hover:border-white hover:bg-white hover:text-black"
          >
            <span>{data.ctaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Reveal>

        {/* Studio Command Palette HUD */}
        <TiltSpotlightCard accentGlow className="ns-panel relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none h-[2px] w-full bg-gradient-to-r from-transparent via-ns-accent to-transparent opacity-80"
          />
          {/* Prompt Selector Bar */}
          <div className="flex flex-wrap items-center gap-2 border-b border-white/10 bg-black/70 px-4 py-3 sm:px-6">
            <span className="mr-2 hidden items-center gap-1.5 font-mono-tabular text-[11px] text-[#9CA3AF] sm:inline-flex">
              <Terminal className="h-3.5 w-3.5 text-ns-accent-soft" />
              <span>QUERY:</span>
            </span>
            {data.entries.map((entry, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`inline-flex items-center gap-2 border px-3 py-1.5 text-xs transition ${
                    active
                      ? "border-ns-accent bg-ns-accent text-ns-accent-ink font-semibold"
                      : "border-white/12 bg-white/[0.03] text-[#D4D6DA] hover:border-white/30 hover:text-white"
                  }`}
                >
                  <span className="font-mono-tabular text-[10px]">
                    0{idx + 1}
                  </span>
                  <span>{entry.tabLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Command Output Stage */}
          <div className="p-6 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="border border-white/12 bg-white/[0.04] px-3 py-1 font-mono-tabular text-[11px] uppercase tracking-wider text-ns-accent-soft">
                {activeEntry?.categoryTag}
              </span>
              <span className="inline-flex items-center gap-2 font-mono-tabular text-[11px] text-[#9CA3AF]">
                {isWriting && (
                  <span className="flex items-end gap-0.5 h-2.5" aria-hidden="true">
                    <span className="w-[2px] h-2 bg-ns-accent animate-pulse" />
                    <span className="w-[2px] h-2.5 bg-white animate-pulse" />
                    <span className="w-[2px] h-1.5 bg-ns-accent animate-pulse" />
                  </span>
                )}
                <span>
                  {agencyName} · {isWriting ? "Synthesizing..." : "Ready"}
                </span>
              </span>
            </div>

            <h3 className="mt-6 min-h-[56px] text-2xl font-semibold leading-snug text-white sm:text-4xl">
              {typedQuestion}
              <span className="ml-1 inline-block h-6 w-0.5 animate-pulse bg-ns-accent align-middle" />
            </h3>

            <p className="mt-4 max-w-[74ch] min-h-[60px] text-sm leading-relaxed text-[#D4D6DA] sm:text-base">
              {typedAnswer}
            </p>

            {activeEntry?.highlights?.length > 0 && (
              <div className="mt-7 flex flex-wrap gap-2.5">
                {activeEntry.highlights.map((h) => (
                  <span
                    key={h}
                    className="inline-flex items-center gap-2 border border-white/12 bg-black/60 px-3.5 py-1.5 text-xs text-[#E4E7EC]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-ns-accent-soft" />
                    <span>{h}</span>
                  </span>
                ))}
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <Link
                href={data.questionsHref || "/contact#faq"}
                className="group inline-flex items-center gap-2 text-xs font-semibold text-ns-accent-soft transition hover:text-white"
              >
                <span>{data.questionsLabel || "Have questions?"}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>

              <button
                type="button"
                onClick={() => openLeadModal("ai_simulator_questions")}
                className="border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white transition hover:border-ns-accent hover:bg-ns-accent hover:text-ns-accent-ink"
              >
                Ask our team directly →
              </button>
            </div>
          </div>
        </TiltSpotlightCard>
      </div>
    </section>
  );
}
