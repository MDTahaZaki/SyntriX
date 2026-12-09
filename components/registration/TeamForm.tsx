"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Plus, Trash2, Users } from "lucide-react";
import type { DomainId, TeamData, TeamMember } from "./types";

interface TeamFormProps {
  domain: DomainId;
  initialData: TeamData;
  onBack: () => void;
  onNext: (data: TeamData) => void;
}

const INPUT_CLASS =
  "w-full rounded-xl border border-slate-200/90 dark:border-white/15 bg-white/80 dark:bg-[#0a0b10]/80 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-cyan-500 dark:focus:border-[#00e5ff] focus:outline-none focus:ring-1 focus:ring-cyan-500/40 dark:focus:ring-[#00e5ff]/40 transition-colors";

export function TeamForm({
  domain,
  initialData,
  onBack,
  onNext,
}: TeamFormProps) {
  const [form, setForm] = useState<TeamData>(initialData);
  const [error, setError] = useState<string | null>(null);

  const updateMember = (
    index: number,
    field: keyof TeamMember,
    value: string
  ) => {
    setForm((prev) => {
      const nextMembers = [...prev.members];
      nextMembers[index] = { ...nextMembers[index], [field]: value };
      return { ...prev, members: nextMembers };
    });
  };

  const addMember = () => {
    if (form.members.length >= 3) return;
    setForm((prev) => ({
      ...prev,
      members: [...prev.members, { name: "", email: "", phone: "" }],
    }));
  };

  const removeMember = (index: number) => {
    if (form.members.length <= 1) return;
    setForm((prev) => ({
      ...prev,
      members: prev.members.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !form.teamName.trim() ||
      !form.college.trim() ||
      !form.leadName.trim() ||
      !form.leadEmail.trim() ||
      !form.leadPhone.trim()
    ) {
      setError("Please fill in Team Name, College, and all Team Lead details.");
      return;
    }

    const incompleteMember = form.members.find(
      (m) =>
        (m.name.trim() || m.email.trim() || m.phone.trim()) &&
        (!m.name.trim() || !m.email.trim() || !m.phone.trim())
    );
    if (incompleteMember) {
      setError(
        "Please complete all fields for any added team member, or remove unused rows."
      );
      return;
    }

    setError(null);
    onNext({
      ...form,
      teamName: form.teamName.trim(),
      college: form.college.trim(),
      leadName: form.leadName.trim(),
      leadEmail: form.leadEmail.trim(),
      leadPhone: form.leadPhone.trim(),
      members: form.members
        .filter((m) => m.name.trim() && m.email.trim() && m.phone.trim())
        .map((m) => ({
          name: m.name.trim(),
          email: m.email.trim(),
          phone: m.phone.trim(),
        })),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl glass-panel-elevated glow-cyan p-6 sm:p-8 space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 dark:border-white/10 pb-5">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-700 dark:text-[#00e5ff]">
            Step 02 // Squad Details
          </span>
          <h2 className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-white">
            Team Registration Form
          </h2>
        </div>
        <span className="rounded-full border border-purple-500/40 dark:border-[#b100ff]/40 bg-purple-500/10 dark:bg-[#b100ff]/10 px-3.5 py-1 font-mono text-xs font-semibold uppercase text-purple-800 dark:text-[#b100ff]">
          {domain === "cybersecurity" ? "Cybersecurity" : "Agentic AI"}
        </span>
      </div>

      {/* Team & College */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="teamName"
            className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
          >
            Team Name *
          </label>
          <input
            id="teamName"
            type="text"
            required
            placeholder="e.g. CyberSentinels"
            value={form.teamName}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, teamName: e.target.value }))
            }
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label
            htmlFor="college"
            className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
          >
            College / Institution *
          </label>
          <input
            id="college"
            type="text"
            required
            placeholder="e.g. Yenepoya Institute of Technology"
            value={form.college}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, college: e.target.value }))
            }
            className={INPUT_CLASS}
          />
        </div>
      </div>

      {/* Team Lead */}
      <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-900/[0.025] dark:bg-white/[0.025] p-4 sm:p-5 space-y-4">
        <div className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-700 dark:text-[#00e5ff]">
          Team Lead (Primary Contact)
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label
              htmlFor="leadName"
              className="mb-1.5 block font-mono text-xs text-slate-600 dark:text-slate-400"
            >
              Full Name *
            </label>
            <input
              id="leadName"
              type="text"
              required
              placeholder="Lead name"
              value={form.leadName}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, leadName: e.target.value }))
              }
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label
              htmlFor="leadEmail"
              className="mb-1.5 block font-mono text-xs text-slate-600 dark:text-slate-400"
            >
              Email Address *
            </label>
            <input
              id="leadEmail"
              type="email"
              required
              placeholder="lead@college.edu"
              value={form.leadEmail}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, leadEmail: e.target.value }))
              }
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label
              htmlFor="leadPhone"
              className="mb-1.5 block font-mono text-xs text-slate-600 dark:text-slate-400"
            >
              Phone Number *
            </label>
            <input
              id="leadPhone"
              type="tel"
              required
              placeholder="+91 98765 43210"
              value={form.leadPhone}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, leadPhone: e.target.value }))
              }
              className={INPUT_CLASS}
            />
          </div>
        </div>
      </div>

      {/* Team Members */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-purple-700 dark:text-[#b100ff]">
            <Users className="h-4 w-4" />
            <span>Team Members (Up to 3 Additional)</span>
          </div>

          {form.members.length < 3 && (
            <button
              type="button"
              onClick={addMember}
              className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/35 dark:border-[#00e5ff]/35 bg-cyan-500/10 dark:bg-[#00e5ff]/10 px-3 py-1.5 font-mono text-xs font-semibold text-cyan-800 dark:text-[#00e5ff] hover:bg-cyan-500/20 transition-colors cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Member
            </button>
          )}
        </div>

        <div className="space-y-3">
          {form.members.map((member, index) => (
            <div
              key={index}
              className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-900/[0.02] dark:bg-white/[0.02] p-4"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Member 0{index + 2}
                </span>
                {form.members.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeMember(index)}
                    aria-label={`Remove member ${index + 2}`}
                    className="inline-flex items-center gap-1 font-mono text-xs text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Remove
                  </button>
                )}
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={member.name}
                  onChange={(e) => updateMember(index, "name", e.target.value)}
                  className={INPUT_CLASS}
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  value={member.email}
                  onChange={(e) => updateMember(index, "email", e.target.value)}
                  className={INPUT_CLASS}
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={member.phone}
                  onChange={(e) => updateMember(index, "phone", e.target.value)}
                  className={INPUT_CLASS}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 font-mono text-xs text-rose-700 dark:text-rose-300"
        >
          {error}
        </div>
      )}

      <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center justify-center gap-2 rounded-xl glass-panel px-5 py-3 font-mono text-sm font-semibold text-slate-700 dark:text-slate-200 hover:border-cyan-500/50 dark:hover:border-[#00e5ff]/50 transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00e5ff] to-[#b100ff] px-7 py-3 font-mono text-sm font-bold text-white shadow-[0_0_24px_-6px_rgba(0,229,255,0.6)] transition-transform duration-200 hover:scale-[1.02] cursor-pointer"
        >
          Next: Idea Screening
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}

export default TeamForm;
