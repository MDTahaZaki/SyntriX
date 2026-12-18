"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Clock, Cpu, ShieldCheck, Users } from "lucide-react";

const EASE_SPRING = [0.22, 1, 0.36, 1] as const;

const HIGHLIGHTS = [
  {
    value: "24 Hours",
    label: "Non-Stop Build Sprint",
    description: "Intense overnight engineering from kickoff to live jury demos.",
    icon: Clock,
    iconTint: "spatial-card text-slate-800 dark:text-slate-100",
  },
  {
    value: "40 Teams",
    label: "National Shortlist",
    description:
      "Top squads selected nationwide — 20 per domain (18 Outside + 2 In-House).",
    icon: Users,
    iconTint: "spatial-card text-slate-800 dark:text-slate-100",
  },
  {
    value: "20 / Domain",
    label: "Balanced Cohorts",
    description:
      "18 Outside College + 2 In-House teams per track across Cybersecurity & Blockchain and Agentic AI.",
    icon: ShieldCheck,
    iconTint:
      "border-cyan-500/20 dark:border-cyan-400/20 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
  },
  {
    value: "2 Tracks",
    label: "High-Impact Frontiers",
    description: "Focused on real-world defense and autonomous orchestration.",
    icon: Cpu,
    iconTint:
      "border-purple-500/20 dark:border-purple-400/20 bg-purple-500/10 text-purple-700 dark:text-purple-300",
  },
] as const;

export function About() {
  return (
    <section id="about" className="relative px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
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
              About The Event
            </span>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC] sm:text-4xl">
              Built for High-Stakes Engineering
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-[#94A3B8] sm:text-lg">
              SYNTRIX is a 24-hour national-level hackathon designed to push the
              boundaries of next-generation defense and autonomous software.
              Only{" "}
              <span className="font-semibold text-slate-900 dark:text-[#F8FAFC] tabular-nums">
                40 shortlisted teams
              </span>{" "}
              —{" "}
              <span className="font-semibold text-slate-900 dark:text-[#F8FAFC] tabular-nums">
                20 teams per domain (18 Outside + 2 In-House)
              </span>{" "}
              — enter the arena to ship functional prototypes alongside
              industry mentors.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.06,
                    ease: EASE_SPRING,
                  }}
                  className="rounded-[20px] spatial-card dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-hover-glow hover:-translate-y-0.5 p-6"
                >
                  <div
                    className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl border backdrop-blur-md ${item.iconTint}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="font-heading text-2xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC] tabular-nums">
                    {item.value}
                  </div>
                  <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[#94A3B8]">
                    {item.label}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="flex items-start gap-3 rounded-[20px] spatial-card dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-hover-glow p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-500/20 dark:border-cyan-400/20 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-heading text-sm font-bold text-slate-900 dark:text-[#F8FAFC] sm:text-base">
                  Inclusive Team Representation
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-[#94A3B8] sm:text-sm">
                  Balanced participation with equal representation of male and
                  female students is encouraged across both tracks.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-[20px] spatial-card dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-hover-glow p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-500/20 dark:border-purple-400/20 bg-purple-500/10 text-purple-700 dark:text-purple-300">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-heading text-sm font-bold text-slate-900 dark:text-[#F8FAFC] sm:text-base">
                  Certificates for All Participants
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-[#94A3B8] sm:text-sm">
                  Hardcopy certificates will be provided to all participants,
                  along with merit certificates for winners.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
