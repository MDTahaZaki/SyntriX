"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Code2, FileVideo, MailCheck } from "lucide-react";

const EASE_SPRING = [0.22, 1, 0.36, 1] as const;

const PROCESS_STEPS = [
  {
    step: "Round 01",
    title: "Online Idea Screening",
    description:
      "Submit a 6–8 slide PPT and a 5–7 minute video explaining your innovation. Our expert panel evaluates technical understanding and feasibility.",
    icon: FileVideo,
    iconTint:
      "border-cyan-500/20 dark:border-cyan-400/20 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
  },
  {
    step: "Shortlisting",
    title: "Expert Evaluation",
    description:
      "20 teams per domain (18 Outside + 2 In-House) will be shortlisted and invited via email.",
    icon: MailCheck,
    iconTint: "spatial-card text-slate-800 dark:text-slate-100",
  },
  {
    step: "Round 02",
    title: "On-the-Spot Coding",
    description:
      "Shortlisted teams compete in a 24-hour national-level hackathon to build their solution.",
    icon: Code2,
    iconTint:
      "border-purple-500/20 dark:border-purple-400/20 bg-purple-500/10 text-purple-700 dark:text-purple-300",
  },
];

export function SelectionProcess() {
  return (
    <section
      id="selection-process"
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
              Selection Process
            </span>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC] sm:text-4xl">
              Two Rounds to the Arena
            </h2>
            <p className="mt-4 text-base text-slate-600 dark:text-[#94A3B8]">
              Pitch your innovation online first, then earn your spot in the
              24-hour on-campus showdown.
            </p>
          </div>

          <div className="mt-10 grid items-stretch gap-4 lg:grid-cols-[1.15fr_auto_0.9fr_auto_1.15fr]">
            {PROCESS_STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <React.Fragment key={item.title}>
                  <motion.article
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.08,
                      ease: EASE_SPRING,
                    }}
                    className="flex flex-col justify-between rounded-[22px] spatial-card dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-hover-glow hover:-translate-y-0.5 p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border backdrop-blur-md ${item.iconTint}`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>

                        <span className="rounded-full spatial-card px-3 py-1 text-xs font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
                          {item.step}
                        </span>
                      </div>

                      <h3 className="mt-5 font-heading text-lg font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC] sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                        {item.description}
                      </p>
                    </div>
                  </motion.article>

                  {idx < PROCESS_STEPS.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="flex items-center justify-center py-0.5 lg:py-0"
                    >
                      <div className="flex h-8 w-8 items-center justify-center rounded-full spatial-card text-slate-500 dark:text-slate-300 rotate-90 lg:rotate-0">
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default SelectionProcess;
