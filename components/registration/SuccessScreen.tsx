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
    <div className="rounded-[24px] spatial-card dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-hover-glow p-7 sm:p-10 text-center">
      <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full spatial-card px-4 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
        <Sparkles className="h-3.5 w-3.5" />
        Round 1 Logged
      </div>

      <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full spatial-card text-emerald-600 dark:text-emerald-300">
        <CheckCircle2 className="h-8 w-8" />
      </div>

      <h2 className="font-heading text-2xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC] sm:text-3xl">
        Idea Submitted Successfully
      </h2>

      <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-2 rounded-full spatial-card px-4 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200">
        <span className="font-semibold text-slate-900 dark:text-white">
          {teamName}
        </span>
        <span className="text-slate-400">•</span>
        <span>
          {domain === "cybersecurity"
            ? "Cybersecurity & Blockchain"
            : "Agentic AI"}
        </span>
      </div>

      <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8] sm:text-base">
        Submission Received. Our expert evaluation panel will review your
        innovation, technical understanding, and feasibility. Shortlisted teams
        will receive an email with a link to Round 2.
      </p>

      <div className="mt-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-slate-900 dark:bg-[#F8FAFC] px-6 py-3 text-sm font-semibold text-white dark:text-[#090A0F] shadow-[inset_0_1px_0_rgba(255,255,255,0.65),0_12px_28px_-8px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-0.5"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}

export default SuccessScreen;
