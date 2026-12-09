"use client";

import React from "react";
import { motion } from "framer-motion";
import { Bot, Lock, ShieldAlert } from "lucide-react";

interface DomainTrack {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  accent: "cyan" | "purple";
  icon: typeof ShieldAlert;
}

const DOMAINS: DomainTrack[] = [
  {
    id: "cybersecurity",
    title: "Cybersecurity & Blockchain",
    subtitle:
      "Defend critical infrastructure, harden APIs, secure smart contracts, and neutralize evolving threat vectors in real time.",
    badge: "0/25 Teams Shortlisted",
    accent: "cyan",
    icon: ShieldAlert,
  },
  {
    id: "agentic-ai",
    title: "Agentic AI",
    subtitle:
      "Architect reliable multi-agent systems capable of reasoning, tool execution, and verifiable autonomy.",
    badge: "0/25 Teams Shortlisted",
    accent: "purple",
    icon: Bot,
  },
];

export function Domains() {
  return (
    <section id="domains" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-block font-mono text-xs font-semibold uppercase tracking-[0.2em] text-purple-700 dark:text-[#b100ff]">
            {"// 02. Competition Domains"}
          </span>
          <h2 className="mt-3 font-mono text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Two Tracks. Ten Problem Frontiers.
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-300">
            Select your primary battleground. Each domain admits up to 25
            shortlisted teams to maintain intense, focused evaluation.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {DOMAINS.map((domain, index) => {
            const Icon = domain.icon;
            const isCyan = domain.accent === "cyan";

            return (
              <motion.article
                key={domain.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className={`relative flex flex-col justify-between rounded-3xl glass-panel-elevated p-6 sm:p-8 transition-all duration-300 ${
                  isCyan ? "glow-cyan" : "glow-purple"
                }`}
              >
                <div>
                  {/* Card Header */}
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${
                          isCyan
                            ? "border-cyan-500/40 dark:border-[#00e5ff]/40 bg-cyan-500/10 dark:bg-[#00e5ff]/10 text-cyan-700 dark:text-[#00e5ff]"
                            : "border-purple-500/40 dark:border-[#b100ff]/40 bg-purple-500/10 dark:bg-[#b100ff]/10 text-purple-700 dark:text-[#b100ff]"
                        }`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <span className="font-mono text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400">
                          Track 0{index + 1}
                        </span>
                        <h3 className="font-mono text-2xl font-bold text-slate-900 dark:text-white">
                          {domain.title}
                        </h3>
                      </div>
                    </div>

                    {/* Hardcoded Approval Badge */}
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 font-mono text-xs font-semibold ${
                        isCyan
                          ? "border-cyan-500/40 dark:border-[#00e5ff]/40 bg-cyan-500/10 dark:bg-[#00e5ff]/10 text-cyan-800 dark:text-[#00e5ff]"
                          : "border-purple-500/40 dark:border-[#b100ff]/40 bg-purple-500/10 dark:bg-[#b100ff]/10 text-purple-800 dark:text-[#b100ff]"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isCyan ? "bg-[#00e5ff]" : "bg-[#b100ff]"
                        }`}
                      />
                      {domain.badge}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                    {domain.subtitle}
                  </p>

                  {/* On-the-spot Problem Statements Notice */}
                  <div className="mt-6 border-t border-slate-200/80 dark:border-white/10 pt-6">
                    <div
                      className={`flex items-start gap-3 rounded-2xl border px-4 py-4 font-mono text-xs sm:text-sm ${
                        isCyan
                          ? "border-cyan-500/35 dark:border-[#00e5ff]/35 bg-cyan-500/10 dark:bg-[#00e5ff]/10 text-cyan-800 dark:text-[#00e5ff] shadow-[0_0_20px_-8px_rgba(0,229,255,0.4)]"
                          : "border-purple-500/35 dark:border-[#b100ff]/35 bg-purple-500/10 dark:bg-[#b100ff]/10 text-purple-800 dark:text-[#b100ff] shadow-[0_0_20px_-8px_rgba(177,0,255,0.4)]"
                      }`}
                    >
                      <Lock className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>
                        &gt; Problem statements will be revealed on the spot at
                        the event.
                      </span>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Domains;
