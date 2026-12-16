"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ClipboardCheck, IndianRupee } from "lucide-react";

const EASE_SPRING = [0.22, 1, 0.36, 1] as const;

const SUBMISSION_CHECKLIST = [
  "PPT Presentation (6-8 slides).",
  "Video Explanation (5-7 minutes).",
  "Both must be uploaded to Google Drive with 'Anyone with the link can view' access.",
  "Equal representation of male and female students is encouraged across both tracks.",
  "Hardcopy certificates will be provided to all participants (and merit certificates for winners).",
];

export function Guidelines() {
  return (
    <section
      id="guidelines"
      className="relative px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE_SPRING }}
          className="rounded-[32px] spatial-window dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-border-glow p-7 sm:p-10 lg:p-12"
        >
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full spatial-card px-3.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-300">
              Entry Fee &amp; Preparation
            </span>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC] sm:text-4xl">
              Clear Rules. Zero Hidden Charges.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {/* Left Column: Registration Fee */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.04, ease: EASE_SPRING }}
              className="flex flex-col justify-between rounded-[24px] spatial-card dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-hover-glow hover:-translate-y-0.5 p-6 sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-cyan-500/20 dark:border-cyan-400/20 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 backdrop-blur-md">
                      <IndianRupee className="h-5 w-5" />
                    </div>
                    <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-[#F8FAFC]">
                      Registration Fee
                    </h3>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    Round 1 Free
                  </span>
                </div>

                <div className="mt-6 font-heading text-3xl font-extrabold tracking-tight text-slate-900 dark:text-[#F8FAFC] dark:neon-text-glow tabular-nums sm:text-4xl">
                  ₹1,000 / Team
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8] sm:text-base">
                  Round 1 (Idea Screening) is completely{" "}
                  <strong className="font-semibold text-slate-900 dark:text-[#F8FAFC]">
                    FREE
                  </strong>{" "}
                  to submit. The ₹1,000 fee is applicable ONLY if your team is
                  shortlisted for Round 2 (On-the-Spot Coding).
                </p>
              </div>
            </motion.div>

            {/* Right Column: Round 1 Prep Checklist */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.1, ease: EASE_SPRING }}
              className="flex flex-col justify-between rounded-[24px] spatial-card dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-hover-glow hover:-translate-y-0.5 p-6 sm:p-8"
            >
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-purple-500/20 dark:border-purple-400/20 bg-purple-500/10 text-purple-700 dark:text-purple-300 backdrop-blur-md">
                    <ClipboardCheck className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-[#F8FAFC]">
                    Round 1 Submission Checklist
                  </h3>
                </div>

                <ul className="mt-6 space-y-4">
                  {SUBMISSION_CHECKLIST.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200 sm:text-base"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-600 dark:text-cyan-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Guidelines;
