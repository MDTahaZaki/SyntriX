"use client";

import React, { useState } from "react";
import { ArrowLeft, FileText, Loader2, Send, Video } from "lucide-react";
import type { DomainId, IdeaScreeningData } from "./types";

interface IdeaScreeningProps {
  domain: DomainId | null;
  initialData: IdeaScreeningData;
  isSubmitting: boolean;
  submitError: string | null;
  onBack: () => void;
  onSubmit: (data: IdeaScreeningData) => Promise<void> | void;
}

function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

const INPUT_CLASS =
  "w-full rounded-2xl spatial-input px-4 py-3 text-sm text-slate-900 dark:text-[#F8FAFC] placeholder:text-slate-400 dark:placeholder:text-slate-500";

export function IdeaScreening({
  domain,
  initialData,
  isSubmitting,
  submitError,
  onBack,
  onSubmit,
}: IdeaScreeningProps) {
  const domainLabel =
    domain === "cybersecurity"
      ? "Cybersecurity & Blockchain"
      : domain === "agentic-ai"
      ? "Agentic AI"
      : "Selected";
  const [pptLink, setPptLink] = useState(initialData.pptLink);
  const [videoLink, setVideoLink] = useState(initialData.videoLink);
  const [errors, setErrors] = useState<{ ppt?: string; video?: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { ppt?: string; video?: string } = {};

    if (!isValidHttpUrl(pptLink)) {
      nextErrors.ppt =
        "Please enter a valid URL for your PPT Presentation (https://...).";
    }
    if (!isValidHttpUrl(videoLink)) {
      nextErrors.video =
        "Please enter a valid URL for your Video Explanation (https://...).";
    }

    if (nextErrors.ppt || nextErrors.video) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    onSubmit({
      pptLink: pptLink.trim(),
      videoLink: videoLink.trim(),
    });
  };

  const displaySubmitError =
    submitError && submitError.toLowerCase().includes("schema cache")
      ? "System configuration error: A required database column is missing. Please contact the organizing team."
      : submitError;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[24px] spatial-card dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-hover-glow p-6 sm:p-8 space-y-6"
    >
      <div className="border-b border-black/10 dark:border-white/10 pb-5">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[#94A3B8]">
          Step 3 — Submission
        </span>
        <h2 className="mt-1 font-heading text-2xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC] sm:text-3xl">
          ROUND 1: ONLINE IDEA SCREENING
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-[#94A3B8] sm:text-base">
          Show us your innovation before you build it!
        </p>
        <p className="mt-3 rounded-2xl border border-cyan-500/25 dark:border-cyan-400/25 bg-cyan-500/10 px-4 py-2.5 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-200">
          Your submission (PPT &amp; Video) must propose a technical solution
          specifically for the{" "}
          <strong className="font-semibold text-cyan-800 dark:text-cyan-300">
            {domainLabel}
          </strong>{" "}
          track. Generic ideas will not be evaluated.
        </p>
      </div>

      {/* Input 1: Google Drive PPT Link */}
      <div className="space-y-2">
        <label
          htmlFor="pptLink"
          className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200"
        >
          <FileText className="h-4 w-4 text-slate-500 dark:text-slate-300" />
          <span>Google Drive Link for PPT Presentation *</span>
        </label>
        <input
          id="pptLink"
          type="url"
          required
          disabled={isSubmitting}
          placeholder="https://drive.google.com/..."
          value={pptLink}
          onChange={(e) => {
            setPptLink(e.target.value);
            if (errors.ppt) setErrors((prev) => ({ ...prev, ppt: undefined }));
          }}
          className={INPUT_CLASS}
        />
        <p className="text-xs font-bold leading-relaxed text-red-600 dark:text-red-400 animate-pulse">
          ⚠️ CRITICAL WARNING: You MUST set your Google Drive link permissions
          to &apos;Anyone with the link can view&apos;. If our judges get an
          &apos;Access Denied&apos; error, your team will be immediately
          rejected without further review.
        </p>
        {errors.ppt && (
          <p role="alert" className="text-xs text-rose-500">
            {errors.ppt}
          </p>
        )}
      </div>

      {/* Input 2: Google Drive Video Explanation Link */}
      <div className="space-y-2">
        <label
          htmlFor="videoLink"
          className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200"
        >
          <Video className="h-4 w-4 text-slate-500 dark:text-slate-300" />
          <span>Google Drive Link for Video Explanation *</span>
        </label>
        <input
          id="videoLink"
          type="url"
          required
          disabled={isSubmitting}
          placeholder="https://drive.google.com/..."
          value={videoLink}
          onChange={(e) => {
            setVideoLink(e.target.value);
            if (errors.video)
              setErrors((prev) => ({ ...prev, video: undefined }));
          }}
          className={INPUT_CLASS}
        />
        <p className="text-xs font-bold leading-relaxed text-red-600 dark:text-red-400 animate-pulse">
          ⚠️ CRITICAL WARNING: You MUST set your Google Drive link permissions
          to &apos;Anyone with the link can view&apos;. If our judges get an
          &apos;Access Denied&apos; error, your team will be immediately
          rejected without further review.
        </p>
        {errors.video && (
          <p role="alert" className="text-xs text-rose-500">
            {errors.video}
          </p>
        )}
      </div>

      {displaySubmitError && (
        <div
          role="alert"
          className="rounded-2xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs text-rose-600 dark:text-rose-400"
        >
          {displaySubmitError}
        </div>
      )}

      <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs sm:text-sm leading-relaxed text-amber-800 dark:text-amber-300">
        <strong className="font-semibold">Note:</strong> Round 1 Idea
        Submission is 100% FREE. The ₹1,000 registration fee is only applicable
        for teams that are shortlisted for Round 2 (On-the-Spot Coding). Payment
        details will be sent via email to shortlisted teams.
      </div>

      <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={onBack}
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 rounded-full spatial-card spatial-card-hover px-5 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 dark:bg-[#F8FAFC] px-7 py-2.5 text-sm font-semibold text-white dark:text-[#090A0F] shadow-[inset_0_1px_0_rgba(255,255,255,0.65),0_12px_28px_-8px_rgba(0,0,0,0.5)] transition-all duration-300 hover:-translate-y-0.5 cursor-pointer disabled:opacity-60 disabled:hover:translate-y-0 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Submit Idea for Review
            </>
          )}
        </button>
      </div>
    </form>
  );
}

export default IdeaScreening;
