"use client";

import React from "react";
import { motion } from "framer-motion";
import { Bot, Medal, Shield, Trophy } from "lucide-react";

const TRACK_COLUMNS = [
  {
    id: "cybersecurity",
    trackName: "Cybersecurity & Blockchain",
    accent: "cyan" as const,
    icon: Shield,
    prizes: [
      {
        place: "1st Prize",
        badge: "Track Champion",
        description:
          "Awarded to the top-ranked team building resilient defense, offensive security, or Web3 protection systems.",
        perks: "Winner Trophy + Security Lab Vouchers & Hardware Keys",
        icon: Trophy,
      },
      {
        place: "2nd Prize",
        badge: "Runner-Up",
        description:
          "Recognizing the runner-up squad for strong threat modeling, implementation depth, and live demo execution.",
        perks: "Runner-Up Trophy + Developer Tooling & Merch",
        icon: Medal,
      },
    ],
  },
  {
    id: "agentic-ai",
    trackName: "Agentic AI",
    accent: "purple" as const,
    icon: Bot,
    prizes: [
      {
        place: "1st Prize",
        badge: "Track Champion",
        description:
          "Awarded to the leading team engineering autonomous, verifiable, and high-impact multi-agent workflows.",
        perks: "Winner Trophy + GPU Compute Credits & API Grants",
        icon: Trophy,
      },
      {
        place: "2nd Prize",
        badge: "Runner-Up",
        description:
          "Recognizing the runner-up squad for creative orchestration, safety guardrails, and production readiness.",
        perks: "Runner-Up Trophy + AI API Credits & Merch",
        icon: Medal,
      },
    ],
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
            Separate podium awards for both Cybersecurity &amp; Blockchain and
            Agentic AI tracks.
          </p>
        </motion.div>

        {/* Prominent Prize Pool Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-10 rounded-3xl bg-gradient-to-r from-[#00e5ff] via-[#6e6bff] to-[#b100ff] p-[1.5px] shadow-[0_0_45px_-10px_rgba(0,229,255,0.45)]"
        >
          <div className="relative overflow-hidden rounded-[22px] bg-white/95 dark:bg-[#0d1018]/95 px-6 py-7 sm:px-10 sm:py-8 text-center backdrop-blur-xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#00e5ff]/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-12 -left-12 h-44 w-44 rounded-full bg-[#b100ff]/15 blur-3xl"
            />
            <div className="relative flex flex-col items-center justify-center gap-2">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">
                Total Hackathon Rewards
              </span>
              <div className="font-mono text-3xl font-extrabold sm:text-5xl bg-gradient-to-r from-cyan-600 to-purple-600 dark:from-[#00e5ff] dark:to-[#b100ff] bg-clip-text text-transparent">
                Prize Pool: ₹2,00,000
              </div>
              <p className="mt-1 font-mono text-xs text-slate-600 dark:text-slate-300">
                + Cloud Credits, Security Vouchers, Mentorship &amp; Trophies
              </p>
            </div>
          </div>
        </motion.div>

        {/* Two-Column Track Layout */}
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {TRACK_COLUMNS.map((track, colIdx) => {
            const TrackIcon = track.icon;
            const isCyan = track.accent === "cyan";

            return (
              <motion.div
                key={track.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: colIdx * 0.1 }}
                className={`rounded-3xl glass-panel-elevated p-6 sm:p-8 space-y-6 ${
                  isCyan ? "glow-cyan" : "glow-purple"
                }`}
              >
                {/* Column Heading */}
                <div className="flex items-center gap-3.5 border-b border-slate-200/80 dark:border-white/10 pb-4">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border ${
                      isCyan
                        ? "border-cyan-500/40 dark:border-[#00e5ff]/40 bg-cyan-500/10 dark:bg-[#00e5ff]/10 text-cyan-700 dark:text-[#00e5ff]"
                        : "border-purple-500/40 dark:border-[#b100ff]/40 bg-purple-500/10 dark:bg-[#b100ff]/10 text-purple-700 dark:text-[#b100ff]"
                    }`}
                  >
                    <TrackIcon className="h-5 w-5" />
                  </div>
                  <h3 className="font-mono text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                    {track.trackName}
                  </h3>
                </div>

                {/* 1st & 2nd Prize Cards */}
                <div className="space-y-4">
                  {track.prizes.map((prize) => {
                    const PrizeIcon = prize.icon;
                    return (
                      <div
                        key={prize.place}
                        className={`rounded-2xl glass-panel p-5 sm:p-6 transition-all duration-300 hover:-translate-y-0.5 ${
                          isCyan ? "hover:glow-cyan" : "hover:glow-purple"
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div
                              className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${
                                isCyan
                                  ? "border-cyan-500/35 dark:border-[#00e5ff]/35 bg-cyan-500/10 dark:bg-[#00e5ff]/10 text-cyan-700 dark:text-[#00e5ff]"
                                  : "border-purple-500/35 dark:border-[#b100ff]/35 bg-purple-500/10 dark:bg-[#b100ff]/10 text-purple-700 dark:text-[#b100ff]"
                              }`}
                            >
                              <PrizeIcon className="h-5 w-5" />
                            </div>
                            <h4 className="font-mono text-lg font-extrabold text-slate-900 dark:text-white">
                              {prize.place}
                            </h4>
                          </div>

                          <span
                            className={`rounded-full border px-3 py-0.5 font-mono text-xs font-semibold uppercase ${
                              isCyan
                                ? "border-cyan-500/35 dark:border-[#00e5ff]/35 bg-cyan-500/10 dark:bg-[#00e5ff]/10 text-cyan-800 dark:text-[#00e5ff]"
                                : "border-purple-500/35 dark:border-[#b100ff]/35 bg-purple-500/10 dark:bg-[#b100ff]/10 text-purple-800 dark:text-[#b100ff]"
                            }`}
                          >
                            {prize.badge}
                          </span>
                        </div>

                        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                          {prize.description}
                        </p>

                        <div className="mt-4 border-t border-slate-200/80 dark:border-white/10 pt-3 font-mono text-xs text-slate-500 dark:text-slate-400">
                          {prize.perks}
                        </div>
                      </div>
                    );
                  })}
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
