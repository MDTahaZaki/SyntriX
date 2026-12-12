"use client";

import React from "react";
import { motion } from "framer-motion";
import { Bot, Medal, Shield, Trophy } from "lucide-react";

const EASE_SPRING = [0.22, 1, 0.36, 1] as const;

const TRACK_COLUMNS = [
  {
    id: "cybersecurity",
    trackName: "Cybersecurity & Blockchain",
    icon: Shield,
    iconTint:
      "border-cyan-500/20 dark:border-cyan-400/20 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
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
    icon: Bot,
    iconTint:
      "border-purple-500/20 dark:border-purple-400/20 bg-purple-500/10 text-purple-700 dark:text-purple-300",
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
    <section
      id="prizes"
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
              Prize Pool &amp; Honors
            </span>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC] sm:text-4xl">
              Compete for Top Honors
            </h2>
            <p className="mt-4 text-base text-slate-600 dark:text-[#94A3B8]">
              Dedicated podium awards across both Cybersecurity &amp; Blockchain
              and Agentic AI tracks.
            </p>
          </div>

          {/* Elevated Wide Prize Pool Card */}
          <div className="relative mt-9 overflow-hidden rounded-[24px] spatial-card dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-hover-glow hover:-translate-y-0.5 p-7 text-center sm:p-9">
            <div className="relative flex flex-col items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-[#94A3B8]">
                Total Hackathon Rewards
              </span>
              <div className="font-heading text-3xl font-extrabold tracking-tight text-slate-900 dark:text-[#F8FAFC] dark:neon-text-glow tabular-nums sm:text-5xl">
                Prize Pool: ₹1,00,000
              </div>
              <span className="mt-1 inline-flex items-center rounded-full spatial-card px-4 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200">
                + Cloud Credits, Mentorship &amp; Trophy
              </span>
            </div>
          </div>

          {/* Two-Column Track Bento Grid */}
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {TRACK_COLUMNS.map((track, colIdx) => {
              const TrackIcon = track.icon;

              return (
                <motion.div
                  key={track.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: colIdx * 0.08,
                    ease: EASE_SPRING,
                  }}
                  className="rounded-[24px] spatial-card dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-hover-glow p-6 sm:p-7 space-y-5"
                >
                  {/* Column Heading */}
                  <div className="flex items-center gap-3.5 border-b border-black/10 dark:border-white/10 pb-4">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)] ${track.iconTint}`}
                    >
                      <TrackIcon className="h-5 w-5" />
                    </div>
                    <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-[#F8FAFC] sm:text-2xl">
                      {track.trackName}
                    </h3>
                  </div>

                  {/* 1st & 2nd Prize Tiles */}
                  <div className="space-y-4">
                    {track.prizes.map((prize) => {
                      const PrizeIcon = prize.icon;
                      return (
                        <div
                          key={prize.place}
                          className="rounded-[20px] spatial-card dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-hover-glow hover:-translate-y-0.5 p-5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <div
                                className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.18)] ${track.iconTint}`}
                              >
                                <PrizeIcon className="h-5 w-5" />
                              </div>
                              <h4 className="font-heading text-lg font-bold text-slate-900 dark:text-[#F8FAFC]">
                                {prize.place}
                              </h4>
                            </div>

                            <span className="rounded-full spatial-card px-3 py-0.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
                              {prize.badge}
                            </span>
                          </div>

                          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                            {prize.description}
                          </p>

                          <div className="mt-4 border-t border-black/10 dark:border-white/10 pt-3 text-xs font-medium text-slate-500 dark:text-[#94A3B8]">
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
        </motion.div>
      </div>
    </section>
  );
}

export default Prizes;
