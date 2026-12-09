"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Code2, FileVideo, MailCheck } from "lucide-react";

const PROCESS_STEPS = [
  {
    step: "Round 01",
    title: "ONLINE IDEA SCREENING",
    description:
      "Submit a 6-8 slide PPT and a 5-7 minute video explaining your innovation. Our expert panel will evaluate technical understanding and feasibility.",
    icon: FileVideo,
    accent: "cyan" as const,
    isMiddle: false,
  },
  {
    step: "Shortlisting",
    title: "EXPERT EVALUATION",
    description:
      "Top 25 teams per domain will be shortlisted and invited via email.",
    icon: MailCheck,
    accent: "dual" as const,
    isMiddle: true,
  },
  {
    step: "Round 02",
    title: "ON-THE-SPOT CODING",
    description:
      "Shortlisted teams compete in a 24-hour national-level hackathon to build their solution.",
    icon: Code2,
    accent: "purple" as const,
    isMiddle: false,
  },
];

export function SelectionProcess() {
  return (
    <section id="selection-process" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-block font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-700 dark:text-[#00e5ff]">
            {"// 03. SELECTION PROCESS"}
          </span>
          <h2 className="mt-3 font-mono text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Two Rounds to the Arena
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-300">
            Pitch your innovation online first, then earn your spot in the
            24-hour on-campus showdown.
          </p>
        </motion.div>

        <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-[1.15fr_auto_0.9fr_auto_1.15fr] lg:gap-4">
          {PROCESS_STEPS.map((item, idx) => {
            const Icon = item.icon;
            const glowClass =
              item.accent === "cyan"
                ? "glow-cyan"
                : item.accent === "purple"
                ? "glow-purple"
                : "glow-dual";

            return (
              <React.Fragment key={item.title}>
                <motion.article
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  className={`flex flex-col justify-between rounded-3xl glass-panel-elevated p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 ${glowClass} ${
                    item.isMiddle
                      ? "lg:my-4 border-dashed border-cyan-500/35 dark:border-[#00e5ff]/30"
                      : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${
                          item.accent === "cyan"
                            ? "border-cyan-500/40 dark:border-[#00e5ff]/40 bg-cyan-500/10 dark:bg-[#00e5ff]/10 text-cyan-700 dark:text-[#00e5ff]"
                            : item.accent === "purple"
                            ? "border-purple-500/40 dark:border-[#b100ff]/40 bg-purple-500/10 dark:bg-[#b100ff]/10 text-purple-700 dark:text-[#b100ff]"
                            : "border-cyan-500/35 dark:border-[#00e5ff]/35 bg-gradient-to-br from-[#00e5ff]/15 to-[#b100ff]/15 text-cyan-700 dark:text-[#00e5ff]"
                        }`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>

                      <span
                        className={`rounded-full border px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider ${
                          item.accent === "cyan"
                            ? "border-cyan-500/40 dark:border-[#00e5ff]/40 bg-cyan-500/10 dark:bg-[#00e5ff]/10 text-cyan-800 dark:text-[#00e5ff]"
                            : item.accent === "purple"
                            ? "border-purple-500/40 dark:border-[#b100ff]/40 bg-purple-500/10 dark:bg-[#b100ff]/10 text-purple-800 dark:text-[#b100ff]"
                            : "border-slate-300/80 dark:border-white/15 bg-slate-900/5 dark:bg-white/5 text-slate-700 dark:text-slate-200"
                        }`}
                      >
                        {item.step}
                      </span>
                    </div>

                    <h3 className="mt-5 font-mono text-lg font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.description}
                    </p>
                  </div>
                </motion.article>

                {idx < PROCESS_STEPS.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="flex items-center justify-center py-1 lg:py-0"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-full glass-panel text-cyan-600 dark:text-[#00e5ff] rotate-90 lg:rotate-0">
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default SelectionProcess;
