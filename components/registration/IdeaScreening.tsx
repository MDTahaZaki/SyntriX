"use client";

import React, { useState } from "react";
import { ArrowLeft, FileText, Loader2, Send, Video } from "lucide-react";
import type { IdeaScreeningData } from "./types";

interface IdeaScreeningProps {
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
  "w-full rounded-xl border border-slate-200/90 dark:border-white/15 bg-white/80 dark:bg-[#0a0b10]/80 px-4 py-3 font-mono text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-purple-500 dark:focus:border-[#b100ff] focus:outline-none focus:ring-1 focus:ring-purple-500/40 dark:focus:ring-[#b100ff]/40 transition-colors";

export function IdeaScreening({
  initialData,
  isSubmitting,
  submitError,
  onBack,
  onSubmit,
}: IdeaScreeningProps) {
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

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl glass-panel-elevated glow-purple p-6 sm:p-8 space-y-6"
    >
      <div className="border-b border-slate-200/80 dark:border-white/10 pb-5">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-purple-700 dark:text-[#b100ff]">
          Step 03 // Submission
        </span>
        <h2 className="mt-1 font-mono text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          ROUND 1: ONLINE IDEA SCREENING
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 sm:text-base">
          Show us your innovation before you build it!
        </p>
      </div>

      {/* Input 1: Google Drive PPT Link */}
      <div className="space-y-2">
        <label
          htmlFor="pptLink"
          className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200"
        >
          <FileText className="h-4 w-4 text-cyan-600 dark:text-[#00e5ff]" />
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
        <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
          6-8 slides, max 10MB. Ensure link sharing is set to &apos;Anyone with
          the link&apos;.
        </p>
        {errors.ppt && (
          <p role="alert" className="font-mono text-xs text-rose-600 dark:text-rose-400">
            {errors.ppt}
          </p>
        )}
      </div>

      {/* Input 2: Google Drive Video Explanation Link */}
      <div className="space-y-2">
        <label
          htmlFor="videoLink"
          className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200"
        >
          <Video className="h-4 w-4 text-purple-600 dark:text-[#b100ff]" />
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
        <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
          5-7 minutes, max 150MB. Ensure link sharing is set to &apos;Anyone
          with the link&apos;.
        </p>
        {errors.video && (
          <p role="alert" className="font-mono text-xs text-rose-600 dark:text-rose-400">
            {errors.video}
          </p>
        )}
      </div>

      {submitError && (
        <div
          role="alert"
          className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 font-mono text-xs text-rose-700 dark:text-rose-300"
        >
          {submitError}
        </div>
      )}

      <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={onBack}
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 rounded-xl glass-panel px-5 py-3 font-mono text-sm font-semibold text-slate-700 dark:text-slate-200 hover:border-cyan-500/50 dark:hover:border-[#00e5ff]/50 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00e5ff] to-[#b100ff] px-7 py-3 font-mono text-sm font-bold text-white shadow-[0_0_28px_-6px_rgba(177,0,255,0.65)] transition-transform duration-200 hover:scale-[1.02] cursor-pointer disabled:opacity-60 disabled:hover:scale-100 disabled:cursor-not-allowed"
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
