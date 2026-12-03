"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, CheckCircle2, Search, Sparkles } from "lucide-react";
import type { HomepageData } from "@/types/cms";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { useLeadModal } from "@/components/layout/PublicShell";

export function AiSearchSection({
  data,
  agencyName,
}: {
  data: HomepageData["aiSimulator"];
  agencyName: string;
}) {
  const { openLeadModal } = useLeadModal();
  const windowRef = useRef<HTMLDivElement>(null);
  const inView = useInView(windowRef, { once: true, amount: 0.25 });
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: windowRef,
    offset: ["start end", "center center"],
  });
  const windowRotateX = useTransform(scrollYProgress, [0, 1], [12, 0]);
  const windowScale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);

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
    if (!inView) return;
    setTypedQuestion("");
    setTypedAnswer("");
    setIsWriting(false);

    let qIdx = 0;
    let aIdx = 0;
    let answerTimer: number | undefined;

    const qTimer = window.setInterval(() => {
      qIdx += 2;
      setTypedQuestion(activeEntry.question.slice(0, qIdx));
      if (qIdx >= activeEntry.question.length) {
        window.clearInterval(qTimer);
        setIsWriting(true);
        answerTimer = window.setInterval(() => {
          aIdx += 3;
          setTypedAnswer(activeEntry.answer.slice(0, aIdx));
          if (aIdx >= activeEntry.answer.length) {
            setIsWriting(false);
            window.clearInterval(answerTimer);
          }
        }, 18);
      }
    }, 20);

    return () => {
      window.clearInterval(qTimer);
      if (answerTimer) window.clearInterval(answerTimer);
    };
  }, [activeIdx, activeEntry, inView]);

  return (
    <section className="relative overflow-hidden bg-[var(--ns-bg)] py-24 sm:py-32">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <Reveal className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1 text-xs font-medium text-[#D4D6DA]">
            <Sparkles className="h-3.5 w-3.5 text-ns-accent" />
            <span>{data.badge}</span>
          </span>
          <h2 className="mt-5 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-6xl">
            {data.headline}
          </h2>
          <p className="mt-3 text-sm text-[#A3A7AD]">{data.subheadline}</p>

          <div className="mt-7 flex justify-center">
            <Link
              href={data.ctaHref || "/contact"}
              className="ns-glass-accent ns-glow-travel inline-flex h-12 items-center gap-2 rounded-full px-7 text-sm font-semibold text-white transition hover:border-ns-accent hover:bg-ns-accent hover:text-black"
            >
              <span>{data.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        {/* Embedded Interactive Browser Mockup with 3D Scroll Rise */}
        <div
          ref={windowRef}
          className="relative mt-14"
          style={{ perspective: "1200px" }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 left-1/2 h-56 w-[85%] -translate-x-1/2 rounded-full bg-ns-accent/22 blur-[70px]"
          />

          <motion.div
            style={
              prefersReduced
                ? undefined
                : { rotateX: windowRotateX, scale: windowScale }
            }
            className="ns-glass relative overflow-hidden rounded-[28px] border border-white/12"
          >
            {/* Browser Bar */}
            <div className="flex items-center justify-between border-b border-white/8 bg-white/[0.02] px-5 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              </div>
              <div className="rounded-full border border-white/8 bg-black/70 px-4 py-1 text-[11px] text-[#8B919A]">
                nextstep.agency/we-are-good-at
              </div>
              <button
                type="button"
                onClick={() => openLeadModal("ai_simulator_book_call")}
                className="rounded-full bg-white px-3.5 py-1 text-[11px] font-semibold text-black transition hover:bg-ns-accent"
              >
                Book a call
              </button>
            </div>

            {/* Simulator Body */}
            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Left Sidebar */}
              <div className="border-b border-white/8 bg-black/50 p-5 md:col-span-4 md:border-r md:border-b-0">
                <div className="flex items-center gap-2 text-xs font-semibold text-white">
                  <Search className="h-3.5 w-3.5 text-ns-accent" />
                  <span>We Are Good At</span>
                </div>
                <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8B919A]">
                  Top Questions
                </p>
                <div className="mt-2.5 space-y-1.5">
                  {data.entries.map((entry, idx) => {
                    const active = idx === activeIdx;
                    return (
                      <button
                        key={entry.id}
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        className={`flex w-full items-center justify-between rounded-[10px] px-3 py-2.5 text-left text-xs transition ${
                          active
                            ? "border border-ns-accent/40 bg-ns-accent/15 font-semibold text-white"
                            : "text-[#A3A7AD] hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        <span>{entry.tabLabel}</span>
                        {active && (
                          <span className="h-1.5 w-1.5 rounded-full bg-ns-accent" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Answer Canvas */}
              <div className="relative flex min-h-[300px] flex-col justify-between p-6 sm:p-8 md:col-span-8">
                <div>
                  <span className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] text-[#B5BAC2]">
                    {activeEntry?.categoryTag}
                  </span>

                  <h3 className="mt-5 min-h-[64px] text-2xl font-semibold leading-snug text-white sm:text-3xl">
                    {typedQuestion}
                    <span className="ml-0.5 inline-block h-6 w-0.5 animate-pulse bg-ns-accent align-middle" />
                  </h3>

                  <div className="mt-5 flex items-center gap-2 text-xs text-ns-accent">
                    <span className="flex h-5 w-5 items-center justify-center rounded-md bg-ns-accent/20 font-bold">
                      {agencyName.slice(0, 1)}
                    </span>
                    <span className="font-semibold text-white">
                      {agencyName}
                    </span>
                    <span className="flex items-center gap-1.5 text-[#8B919A]">
                      <span>· Writing the answer</span>
                      {isWriting && (
                        <span className="inline-block h-1.5 w-1.5 animate-ping rounded-full bg-ns-accent" />
                      )}
                    </span>
                  </div>

                  <p className="mt-3 min-h-[60px] text-sm leading-relaxed text-[#D4D6DA]">
                    {typedAnswer}
                  </p>

                  {activeEntry?.highlights?.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {activeEntry.highlights.map((h) => (
                        <span
                          key={h}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] text-[#D4D6DA]"
                        >
                          <CheckCircle2 className="h-3 w-3 text-ns-accent" />
                          <span>{h}</span>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-8 flex justify-end">
                  <button
                    type="button"
                    onClick={() => openLeadModal("ai_simulator_questions")}
                    className="ns-glass rounded-full px-4 py-2 text-xs font-medium text-white transition hover:border-ns-accent/50"
                  >
                    Have questions? Ask our team →
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 0:28 Reference Beam & "Have questions?" Floating Pill -> /contact#faq */}
          <div className="relative z-20 mt-10 flex w-full items-center justify-center py-3">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-12 w-[78%] max-w-[540px] rounded-full bg-ns-accent/25 blur-[26px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-px w-full max-w-[660px] bg-gradient-to-r from-transparent via-[var(--ns-accent)] to-transparent opacity-85"
            />
            <Link
              href={data.questionsHref || "/contact#faq"}
              className="relative inline-flex h-11 items-center gap-2 rounded-full border border-ns-accent/45 bg-[#090D0B]/92 px-6 text-xs font-semibold tracking-tight text-white shadow-[0_0_28px_rgba(var(--ns-accent-rgb),0.34)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-ns-accent hover:bg-ns-accent hover:text-ns-accent-ink"
            >
              <span>{data.questionsLabel || "Have questions?"}</span>
              <ArrowRight className="h-3.5 w-3.5 text-ns-accent transition-colors group-hover:text-black" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
