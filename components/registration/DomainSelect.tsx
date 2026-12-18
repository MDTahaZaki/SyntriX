"use client";

import React from "react";
import { ArrowRight, Bot, ShieldAlert } from "lucide-react";
import type { DomainId } from "./types";

interface DomainSelectProps {
  selectedDomain: DomainId | null;
  onSelect: (domain: DomainId) => void;
}

interface DomainOption {
  id: DomainId;
  title: string;
  subtitle: string;
  badge: string;
  icon: typeof ShieldAlert;
  iconTint: string;
  dotClass: string;
}

const DOMAIN_OPTIONS: DomainOption[] = [
  {
    id: "cybersecurity",
    title: "Cybersecurity & Blockchain",
    subtitle:
      "Defend critical infrastructure, harden APIs, secure smart contracts, and neutralize evolving threat vectors in real time.",
    badge: "0/20 Teams Shortlisted",
    icon: ShieldAlert,
    iconTint:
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
    iconTint:
      "border-purple-500/20 dark:border-purple-400/20 bg-purple-500/10 text-purple-700 dark:text-purple-300",
    dotClass: "bg-purple-400",
  },
];

export function DomainSelect({ selectedDomain, onSelect }: DomainSelectProps) {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[#94A3B8]">
          Step 1 — Select Track
        </span>
        <h2 className="mt-1.5 font-heading text-2xl font-bold text-slate-900 dark:text-[#F8FAFC] sm:text-3xl">
          Choose Your Competition Domain
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-[#94A3B8]">
          Pick one track for Round 1 online idea screening (20 teams per domain:
          18 Outside + 2 In-House). Problem statements will be revealed on the
          spot at the event.
        </p>
        <p className="mt-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300 tabular-nums">
          Round 1 is FREE. ₹1,250 registration fee applies only to shortlisted
          teams for Round 2.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {DOMAIN_OPTIONS.map((domain, idx) => {
          const Icon = domain.icon;
          const isSelected = selectedDomain === domain.id;

          return (
            <button
              key={domain.id}
              type="button"
              onClick={() => onSelect(domain.id)}
              className={`group flex flex-col justify-between rounded-[24px] spatial-card dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-hover-glow hover:-translate-y-0.5 p-6 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
                isSelected ? "ring-2 ring-slate-900/30 dark:ring-white/40" : ""
              }`}
            >
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl border backdrop-blur-md ${domain.iconTint}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full spatial-card px-3 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 tabular-nums">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${domain.dotClass}`}
                    />
                    {domain.badge}
                  </span>
                </div>

                <div className="mt-5 text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-[#94A3B8]">
                  Track 0{idx + 1}
                </div>
                <h3 className="mt-1 font-heading text-xl font-bold text-slate-900 dark:text-[#F8FAFC] sm:text-2xl">
                  {domain.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                  {domain.subtitle}
                </p>
              </div>

              <div className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-[#F8FAFC]">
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
