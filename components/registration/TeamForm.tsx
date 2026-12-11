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

interface MemberFieldErrors {
  name?: string;
  email?: string;
  phone?: string;
}

interface FormFieldErrors {
  teamName?: string;
  college?: string;
  state?: string;
  district?: string;
  leadName?: string;
  leadEmail?: string;
  leadPhone?: string;
  members?: Record<number, MemberFieldErrors>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^\d{10}$/;

const INPUT_BASE =
  "w-full rounded-xl border bg-white/80 dark:bg-[#0a0b10]/80 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-1 transition-colors";

const INPUT_DEFAULT =
  `${INPUT_BASE} border-slate-200/90 dark:border-white/15 focus:border-cyan-500 dark:focus:border-[#00e5ff] focus:ring-cyan-500/40 dark:focus:ring-[#00e5ff]/40`;

const INPUT_ERROR =
  `${INPUT_BASE} border-rose-500/80 dark:border-rose-500/80 focus:border-rose-500 focus:ring-rose-500/40`;

export function TeamForm({
  domain,
  initialData,
  onBack,
  onNext,
}: TeamFormProps) {
  const [form, setForm] = useState<TeamData>(initialData);
  const [fieldErrors, setFieldErrors] = useState<FormFieldErrors>({});
  const [duplicateError, setDuplicateError] = useState<string | null>(null);

  const clearFieldError = (field: keyof Omit<FormFieldErrors, "members">) => {
    setFieldErrors((prev) =>
      prev[field] ? { ...prev, [field]: undefined } : prev
    );
  };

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

    if (duplicateError) setDuplicateError(null);

    setFieldErrors((prev) => {
      if (!prev.members?.[index]?.[field]) return prev;
      return {
        ...prev,
        members: {
          ...prev.members,
          [index]: {
            ...prev.members[index],
            [field]: undefined,
          },
        },
      };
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
    if (duplicateError) setDuplicateError(null);
    setForm((prev) => ({
      ...prev,
      members: prev.members.filter((_, i) => i !== index),
    }));
    setFieldErrors((prev) => {
      if (!prev.members) return prev;
      const reindexed: Record<number, MemberFieldErrors> = {};
      Object.entries(prev.members).forEach(([key, val]) => {
        const idx = Number(key);
        if (idx < index) reindexed[idx] = val;
        else if (idx > index) reindexed[idx - 1] = val;
      });
      return { ...prev, members: reindexed };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: FormFieldErrors = {};

    if (!form.teamName.trim()) {
      errors.teamName = "Team Name is required.";
    } else if (/\s/.test(form.teamName)) {
      errors.teamName =
        "Team Name cannot contain spaces. Use underscores or single words (e.g., CyberNinjas).";
    }
    if (!form.college.trim()) {
      errors.college = "College / Institution is required.";
    }
    if (!form.state.trim()) {
      errors.state = "State is required.";
    }
    if (!form.district.trim()) {
      errors.district = "District is required.";
    }
    if (!form.leadName.trim()) {
      errors.leadName = "Team Lead name is required.";
    }
    if (!EMAIL_REGEX.test(form.leadEmail.trim())) {
      errors.leadEmail = "Enter a valid email address (e.g. name@domain.com).";
    }
    if (!PHONE_REGEX.test(form.leadPhone.trim())) {
      errors.leadPhone = "Phone number must be exactly 10 digits.";
    }

    const memberErrors: Record<number, MemberFieldErrors> = {};
    form.members.forEach((member, index) => {
      const hasAnyValue =
        member.name.trim() !== "" ||
        member.email.trim() !== "" ||
        member.phone.trim() !== "";

      if (!hasAnyValue) return;

      const mErr: MemberFieldErrors = {};
      if (!member.name.trim()) {
        mErr.name = "Member name is required.";
      }
      if (!EMAIL_REGEX.test(member.email.trim())) {
        mErr.email = "Enter a valid email address.";
      }
      if (!PHONE_REGEX.test(member.phone.trim())) {
        mErr.phone = "Phone number must be exactly 10 digits.";
      }

      if (mErr.name || mErr.email || mErr.phone) {
        memberErrors[index] = mErr;
      }
    });

    if (Object.keys(memberErrors).length > 0) {
      errors.members = memberErrors;
    }

    if (
      errors.teamName ||
      errors.college ||
      errors.state ||
      errors.district ||
      errors.leadName ||
      errors.leadEmail ||
      errors.leadPhone ||
      errors.members
    ) {
      setFieldErrors(errors);
      setDuplicateError(null);
      return;
    }

    const seenEmails = new Set<string>([form.leadEmail.trim().toLowerCase()]);
    const seenPhones = new Set<string>([form.leadPhone.trim()]);
    let hasDuplicate = false;

    for (const member of form.members) {
      const mEmail = member.email.trim().toLowerCase();
      const mPhone = member.phone.trim();
      if (!mEmail && !mPhone) continue;

      if (
        (mEmail && seenEmails.has(mEmail)) ||
        (mPhone && seenPhones.has(mPhone))
      ) {
        hasDuplicate = true;
        break;
      }
      if (mEmail) seenEmails.add(mEmail);
      if (mPhone) seenPhones.add(mPhone);
    }

    if (hasDuplicate) {
      setFieldErrors({});
      setDuplicateError(
        "Duplicate member detected. Each member must have a unique email and phone number."
      );
      return;
    }

    setFieldErrors({});
    setDuplicateError(null);
    onNext({
      ...form,
      teamName: form.teamName.trim(),
      college: form.college.trim(),
      state: form.state.trim(),
      district: form.district.trim(),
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
      noValidate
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
          {domain === "cybersecurity"
            ? "Cybersecurity & Blockchain"
            : "Agentic AI"}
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
            placeholder="e.g. CyberNinjas"
            value={form.teamName}
            onChange={(e) => {
              const raw = e.target.value;
              if (/\s/.test(raw)) {
                setForm((prev) => ({
                  ...prev,
                  teamName: raw.replace(/\s+/g, ""),
                }));
                setFieldErrors((prev) => ({
                  ...prev,
                  teamName:
                    "Team Name cannot contain spaces. Use underscores or single words (e.g., CyberNinjas).",
                }));
              } else {
                setForm((prev) => ({ ...prev, teamName: raw }));
                clearFieldError("teamName");
              }
            }}
            className={fieldErrors.teamName ? INPUT_ERROR : INPUT_DEFAULT}
          />
          {fieldErrors.teamName && (
            <p className="mt-1 font-mono text-xs text-rose-500">
              {fieldErrors.teamName}
            </p>
          )}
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
            placeholder="e.g. Yenepoya Institute of Technology"
            value={form.college}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, college: e.target.value }));
              clearFieldError("college");
            }}
            className={fieldErrors.college ? INPUT_ERROR : INPUT_DEFAULT}
          />
          {fieldErrors.college && (
            <p className="mt-1 font-mono text-xs text-rose-500">
              {fieldErrors.college}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="state"
            className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
          >
            State *
          </label>
          <input
            id="state"
            type="text"
            placeholder="e.g. Karnataka"
            value={form.state}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, state: e.target.value }));
              clearFieldError("state");
            }}
            className={fieldErrors.state ? INPUT_ERROR : INPUT_DEFAULT}
          />
          {fieldErrors.state && (
            <p className="mt-1 font-mono text-xs text-rose-500">
              {fieldErrors.state}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="district"
            className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
          >
            District *
          </label>
          <input
            id="district"
            type="text"
            placeholder="e.g. Dakshina Kannada"
            value={form.district}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, district: e.target.value }));
              clearFieldError("district");
            }}
            className={fieldErrors.district ? INPUT_ERROR : INPUT_DEFAULT}
          />
          {fieldErrors.district && (
            <p className="mt-1 font-mono text-xs text-rose-500">
              {fieldErrors.district}
            </p>
          )}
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
              placeholder="Lead name"
              value={form.leadName}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, leadName: e.target.value }));
                clearFieldError("leadName");
              }}
              className={fieldErrors.leadName ? INPUT_ERROR : INPUT_DEFAULT}
            />
            {fieldErrors.leadName && (
              <p className="mt-1 font-mono text-xs text-rose-500">
                {fieldErrors.leadName}
              </p>
            )}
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
              placeholder="lead@college.edu"
              value={form.leadEmail}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, leadEmail: e.target.value }));
                clearFieldError("leadEmail");
                if (duplicateError) setDuplicateError(null);
              }}
              className={fieldErrors.leadEmail ? INPUT_ERROR : INPUT_DEFAULT}
            />
            {fieldErrors.leadEmail && (
              <p className="mt-1 font-mono text-xs text-rose-500">
                {fieldErrors.leadEmail}
              </p>
            )}
          </div>
          <div>
            <label
              htmlFor="leadPhone"
              className="mb-1.5 block font-mono text-xs text-slate-600 dark:text-slate-400"
            >
              Phone Number (10 Digits) *
            </label>
            <input
              id="leadPhone"
              type="tel"
              inputMode="numeric"
              maxLength={10}
              placeholder="9876543210"
              value={form.leadPhone}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, leadPhone: e.target.value }));
                clearFieldError("leadPhone");
                if (duplicateError) setDuplicateError(null);
              }}
              className={fieldErrors.leadPhone ? INPUT_ERROR : INPUT_DEFAULT}
            />
            {fieldErrors.leadPhone && (
              <p className="mt-1 font-mono text-xs text-rose-500">
                {fieldErrors.leadPhone}
              </p>
            )}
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
          {form.members.map((member, index) => {
            const mErr = fieldErrors.members?.[index];
            return (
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
                  <div>
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={member.name}
                      onChange={(e) =>
                        updateMember(index, "name", e.target.value)
                      }
                      className={mErr?.name ? INPUT_ERROR : INPUT_DEFAULT}
                    />
                    {mErr?.name && (
                      <p className="mt-1 font-mono text-xs text-rose-500">
                        {mErr.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="Email Address"
                      value={member.email}
                      onChange={(e) =>
                        updateMember(index, "email", e.target.value)
                      }
                      className={mErr?.email ? INPUT_ERROR : INPUT_DEFAULT}
                    />
                    {mErr?.email && (
                      <p className="mt-1 font-mono text-xs text-rose-500">
                        {mErr.email}
                      </p>
                    )}
                  </div>
                  <div>
                    <input
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      placeholder="10-Digit Phone"
                      value={member.phone}
                      onChange={(e) =>
                        updateMember(index, "phone", e.target.value)
                      }
                      className={mErr?.phone ? INPUT_ERROR : INPUT_DEFAULT}
                    />
                    {mErr?.phone && (
                      <p className="mt-1 font-mono text-xs text-rose-500">
                        {mErr.phone}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {duplicateError && (
        <div
          role="alert"
          className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 font-mono text-xs text-rose-600 dark:text-rose-400"
        >
          {duplicateError}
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
