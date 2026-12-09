"use client";

import React from "react";
import { ArrowRight, Bot, ShieldAlert } from "lucide-react";
import type { DomainId } from "./types";

interface DomainSelectProps {
  selectedDomain: DomainId | null;
  onSelect: (domain: DomainId) => void;
}

const DOMAIN_OPTIONS: {
  id: DomainId;
  title: string;
  subtitle: string;
  badge: string;
  accent: "cyan" | "purple";
  icon: typeof ShieldAlert;
}[] = [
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

export function DomainSelect({ selectedDomain, onSelect }: DomainSelectProps) {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-700 dark:text-[#00e5ff]">
          Step 01 // Select Track
        </span>
        <h2 className="mt-2 font-mono text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
          Choose Your Competition Domain
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Pick one track for Round 1 online idea screening. Problem statements
          will be revealed on the spot at the event.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {DOMAIN_OPTIONS.map((domain, idx) => {
          const Icon = domain.icon;
          const isCyan = domain.accent === "cyan";
          const isSelected = selectedDomain === domain.id;

          return (
            <button
              key={domain.id}
              type="button"
              onClick={() => onSelect(domain.id)}
              className={`group relative flex flex-col justify-between rounded-3xl glass-panel-elevated p-6 text-left transition-all duration-300 hover:-translate-y-1 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff] ${
                isCyan ? "hover:glow-cyan" : "hover:glow-purple"
              } ${
                isSelected
                  ? isCyan
                    ? "glow-cyan ring-1 ring-[#00e5ff]/60"
                    : "glow-purple ring-1 ring-[#b100ff]/60"
                  : ""
              }`}
            >
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${
                      isCyan
                        ? "border-cyan-500/40 dark:border-[#00e5ff]/40 bg-cyan-500/10 dark:bg-[#00e5ff]/10 text-cyan-700 dark:text-[#00e5ff]"
                        : "border-purple-500/40 dark:border-[#b100ff]/40 bg-purple-500/10 dark:bg-[#b100ff]/10 text-purple-700 dark:text-[#b100ff]"
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-semibold ${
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

                <div className="mt-4 font-mono text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400">
                  Track 0{idx + 1}
                </div>
                <h3 className="mt-1 font-mono text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                  {domain.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {domain.subtitle}
                </p>
              </div>

              <div
                className={`mt-6 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider ${
                  isCyan
                    ? "text-cyan-700 dark:text-[#00e5ff]"
                    : "text-purple-700 dark:text-[#b100ff]"
                }`}
              >
                <span>Select {domain.title}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default DomainSelect;
