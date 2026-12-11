"use client";

import React from "react";
import { motion } from "framer-motion";
import { Bot, Crown, Medal, Shield } from "lucide-react";

const TRACK_PRIZES = [
  {
    title: "Cybersecurity 1st",
    perks: "Winner Trophy + Security Lab Vouchers & Hardware Keys",
    description:
      "First place in the Cybersecurity & Blockchain track for the top defensive, offensive, or Web3 security prototype.",
    icon: Shield,
    accent: "cyan" as const,
  },
  {
    title: "Cybersecurity 2nd",
    perks: "Runner-Up Trophy + Developer Tooling & Merch",
    description:
      "Second place in the Cybersecurity & Blockchain track recognizing strong architecture and threat-modeling rigor.",
    icon: Medal,
    accent: "cyan" as const,
  },
  {
    title: "Agentic AI 1st",
    perks: "Winner Trophy + GPU Compute Credits & API Grants",
    description:
      "First place in the Agentic AI track for the most capable, reliable, and impactful autonomous multi-agent system.",
    icon: Bot,
    accent: "purple" as const,
  },
  {
    title: "Agentic AI 2nd",
    perks: "Runner-Up Trophy + AI API Credits & Merch",
    description:
      "Second place in the Agentic AI track recognizing creative orchestration, safety guardrails, and live demo execution.",
    icon: Medal,
    accent: "purple" as const,
  },
];

export function Prizes() {
  return (
    <section id="prizes" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-block font-mono text-xs font-semibold uppercase tracking-[0.2em] text-purple-700 dark:text-[#b100ff]">
            {"// 05. Prize Pool & Honors"}
          </span>
          <h2 className="mt-3 font-mono text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Compete for Top Honors
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-300">
            Five prestigious awards recognizing engineering depth, security
            rigor, and agentic breakthroughs.
          </p>
        </motion.div>

        {/* Featured Glowing "Best Overall" Card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="relative mt-12 rounded-3xl bg-gradient-to-r from-[#00e5ff] via-[#6e6bff] to-[#b100ff] p-[1.5px] shadow-[0_0_50px_-10px_rgba(0,229,255,0.45)]"
        >
          <div className="relative overflow-hidden rounded-[22px] bg-white/95 dark:bg-[#0d1018]/95 p-7 sm:p-10 backdrop-blur-xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-[#00e5ff]/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-12 -left-12 h-52 w-52 rounded-full bg-[#b100ff]/15 blur-3xl"
            />

            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/40 dark:border-[#00e5ff]/40 bg-gradient-to-r from-[#00e5ff]/15 to-[#b100ff]/15 px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-widest text-cyan-800 dark:text-[#00e5ff]">
                  <Crown className="h-3.5 w-3.5" />
                  Grand Champion Award
                </div>
                <h3 className="font-mono text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
                  Best Overall
                </h3>
                <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                  Awarded to the undisputed top team across the entire hackathon
                  — combining breakthrough technical execution, airtight
                  security, and live demo excellence.
                </p>
              </div>

              <div className="shrink-0 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-900/[0.03] dark:bg-white/[0.04] px-6 py-5 text-left lg:text-right">
                <div className="font-mono text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                  Prize Pool
                </div>
                <div className="mt-1 font-mono text-2xl font-extrabold bg-gradient-to-r from-cyan-600 to-purple-600 dark:from-[#00e5ff] dark:to-[#b100ff] bg-clip-text text-transparent sm:text-3xl">
                  Announcing Soon
                </div>
                <div className="mt-1.5 font-mono text-xs font-medium text-slate-600 dark:text-slate-300">
                  + Cloud Credits, Mentorship &amp; Trophy
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 4 Prize Cards Grid */}
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRACK_PRIZES.map((prize, idx) => {
            const Icon = prize.icon;
            const isCyan = prize.accent === "cyan";

            return (
              <motion.div
                key={prize.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`flex flex-col justify-between rounded-2xl glass-panel p-6 transition-all duration-300 hover:-translate-y-1 ${
                  isCyan ? "hover:glow-cyan" : "hover:glow-purple"
                }`}
              >
                <div>
                  <div
                    className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border ${
                      isCyan
                        ? "border-cyan-500/35 dark:border-[#00e5ff]/35 bg-cyan-500/10 dark:bg-[#00e5ff]/10 text-cyan-700 dark:text-[#00e5ff]"
                        : "border-purple-500/35 dark:border-[#b100ff]/35 bg-purple-500/10 dark:bg-[#b100ff]/10 text-purple-700 dark:text-[#b100ff]"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-mono text-lg font-bold text-slate-900 dark:text-white">
                    {prize.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {prize.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-200/80 dark:border-white/10 pt-3 font-mono text-xs text-slate-500 dark:text-slate-400">
                  {prize.perks}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Prizes;
