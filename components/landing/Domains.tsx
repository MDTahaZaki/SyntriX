"use client";

import React from "react";
import { motion } from "framer-motion";
import { Bot, Lock, ShieldAlert } from "lucide-react";

const EASE_SPRING = [0.22, 1, 0.36, 1] as const;

interface DomainTrack {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  icon: typeof ShieldAlert;
  accentTint: string;
  dotClass: string;
}

const DOMAINS: DomainTrack[] = [
  {
    id: "cybersecurity",
    title: "Cybersecurity & Blockchain",
    subtitle:
      "Defend critical infrastructure, harden APIs, secure smart contracts, and neutralize evolving threat vectors in real time.",
    badge: "0/20 Teams Shortlisted",
    icon: ShieldAlert,
    accentTint:
      "border-cyan-500/20 dark:border-cyan-400/20 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
    dotClass: "bg-cyan-400",
  },
  {
    id: "agentic-ai",
    title: "Agentic AI",
    subtitle:
      "Architect reliable multi-agent systems capable of reasoning, tool execution, and verifiable autonomy.",
    badge: "0/20 Teams Shortlisted",
    icon: Bot,
    accentTint:
      "border-purple-500/20 dark:border-purple-400/20 bg-purple-500/10 text-purple-700 dark:text-purple-300",
    dotClass: "bg-purple-400",
  },
];

export function Domains() {
  return (
    <section
      id="domains"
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
              Competition Domains
            </span>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC] sm:text-4xl">
              Two Tracks. Focused Evaluation.
            </h2>
            <p className="mt-4 text-base text-slate-600 dark:text-[#94A3B8]">
              Select your primary battleground. Each domain admits{" "}
              <span className="font-semibold text-slate-900 dark:text-[#F8FAFC]">
                20 teams per domain (18 Outside + 2 In-House)
              </span>{" "}
              into Round 2.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {DOMAINS.map((domain, index) => {
              const Icon = domain.icon;

              return (
                <motion.article
                  key={domain.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                    ease: EASE_SPRING,
                  }}
                  className="flex flex-col justify-between rounded-[24px] spatial-card dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-hover-glow hover:-translate-y-0.5 p-6 sm:p-8"
                >
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border backdrop-blur-md ${domain.accentTint}`}
                        >
                          <Icon className="h-6 w-6" />
                        </div>
                        <div>
                          <span className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-[#94A3B8]">
                            Track 0{index + 1}
                          </span>
                          <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-[#F8FAFC] sm:text-2xl">
                            {domain.title}
                          </h3>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1.5 rounded-full spatial-card px-3.5 py-1 text-xs font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${domain.dotClass}`}
                        />
                        {domain.badge}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8] sm:text-base">
                      {domain.subtitle}
                    </p>

                    <div className="mt-6 border-t border-black/10 dark:border-white/10 pt-5">
                      <div className="flex items-start gap-3 rounded-[16px] spatial-card px-4 py-3.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400" />
                        <span>
                          Problem statements will be revealed on the spot at the
                          event.
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Domains;
