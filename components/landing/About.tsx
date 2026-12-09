"use client";

import React from "react";
import { motion } from "framer-motion";
import { Clock, Cpu, ShieldCheck, Users } from "lucide-react";

const HIGHLIGHTS = [
  {
    value: "24 Hours",
    label: "Non-Stop Build Sprint",
    description: "Intense overnight engineering from kickoff to live jury demos.",
    icon: Clock,
    accent: "cyan",
  },
  {
    value: "50 Teams",
    label: "National Shortlist",
    description: "Top collegiate & independent squads selected nationwide.",
    icon: Users,
    accent: "purple",
  },
  {
    value: "25 / Domain",
    label: "Balanced Cohorts",
    description:
      "Equal capacity across Cybersecurity & Blockchain and Agentic AI tracks.",
    icon: ShieldCheck,
    accent: "cyan",
  },
  {
    value: "2 Tracks",
    label: "High-Impact Frontiers",
    description: "Focused on real-world defense and autonomous orchestration.",
    icon: Cpu,
    accent: "purple",
  },
] as const;

export function About() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-block font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-700 dark:text-[#00e5ff]">
            {"// 01. About The Mission"}
          </span>
          <h2 className="mt-3 font-mono text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Built for High-Stakes Engineering
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            SYNTRIX is a 24-hour national-level hackathon designed to push the
            boundaries of next-generation defense and autonomous software. Only{" "}
            <span className="font-mono font-semibold text-slate-900 dark:text-white">
              50 shortlisted teams
            </span>{" "}
            —{" "}
            <span className="font-mono font-semibold text-cyan-700 dark:text-[#00e5ff]">
              25 per domain
            </span>{" "}
            — will enter the arena to ship production-ready prototypes under
            mentorship from industry practitioners.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            const isCyan = item.accent === "cyan";
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`group rounded-2xl glass-panel p-6 transition-all duration-300 hover:-translate-y-1 ${
                  isCyan ? "hover:glow-cyan" : "hover:glow-purple"
                }`}
              >
                <div
                  className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border ${
                    isCyan
                      ? "border-cyan-500/30 dark:border-[#00e5ff]/30 bg-cyan-500/10 dark:bg-[#00e5ff]/10 text-cyan-700 dark:text-[#00e5ff]"
                      : "border-purple-500/30 dark:border-[#b100ff]/30 bg-purple-500/10 dark:bg-[#b100ff]/10 text-purple-700 dark:text-[#b100ff]"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="font-mono text-2xl font-bold text-slate-900 dark:text-white">
                  {item.value}
                </div>
                <div className="mt-1 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {item.label}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default About;
