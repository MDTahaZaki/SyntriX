"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Sparkles } from "lucide-react";
import type { DomainId } from "./types";

interface SuccessScreenProps {
  teamName: string;
  domain: DomainId;
}

export function SuccessScreen({ teamName, domain }: SuccessScreenProps) {
  return (
    <div className="relative rounded-3xl bg-gradient-to-r from-[#00e5ff] via-[#6e6bff] to-[#b100ff] p-[1.5px] shadow-[0_0_50px_-10px_rgba(0,229,255,0.5)]">
      <div className="relative overflow-hidden rounded-[22px] bg-white/95 dark:bg-[#0d1018]/95 p-8 sm:p-12 text-center backdrop-blur-xl">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#00e5ff]/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-[#b100ff]/15 blur-3xl"
        />

        <div className="relative">
          <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
            <Sparkles className="h-3.5 w-3.5" />
            Round 1 Logged
          </div>

          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-500/40 dark:border-[#00e5ff]/40 bg-cyan-500/10 dark:bg-[#00e5ff]/10 text-cyan-700 dark:text-[#00e5ff] shadow-[0_0_25px_-4px_rgba(0,229,255,0.45)]">
            <CheckCircle2 className="h-8 w-8" />
          </div>

          <h2 className="font-mono text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            Idea Submitted Successfully
          </h2>

          <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-2 rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-900/[0.03] dark:bg-white/[0.04] px-4 py-2 font-mono text-xs text-slate-700 dark:text-slate-200">
            <span className="font-bold text-cyan-700 dark:text-[#00e5ff]">
              {teamName}
            </span>
            <span className="text-slate-400">•</span>
            <span className="text-purple-700 dark:text-[#b100ff]">
              {domain === "cybersecurity"
                ? "Cybersecurity & Blockchain"
                : "Agentic AI"}
            </span>
          </div>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
            Submission Received. Our expert evaluation panel will review your
            innovation, technical understanding, and feasibility. Shortlisted
            teams will receive an email with a link to Round 2.
          </p>

          <div className="mt-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00e5ff] to-[#b100ff] px-6 py-3 font-mono text-sm font-semibold text-white shadow-[0_0_24px_-6px_rgba(0,229,255,0.55)] transition-transform duration-200 hover:scale-[1.02]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SuccessScreen;
