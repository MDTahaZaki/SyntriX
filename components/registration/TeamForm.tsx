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

function isYenepoyaCollege(collegeName: string): boolean {
  return collegeName.trim().toLowerCase().includes("yenepoya");
}

const INPUT_BASE =
  "w-full rounded-2xl spatial-input px-4 py-2.5 text-sm text-slate-900 dark:text-[#F8FAFC] placeholder:text-slate-400 dark:placeholder:text-slate-500";

const INPUT_ERROR =
  "w-full rounded-2xl spatial-input border-rose-500/80 px-4 py-2.5 text-sm text-slate-900 dark:text-[#F8FAFC] placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-rose-500";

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
    const trimmedCollege = form.college.trim();
    onNext({
      ...form,
      teamName: form.teamName.trim(),
      college: trimmedCollege,
      is_inhouse: isYenepoyaCollege(trimmedCollege),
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
      className="rounded-[24px] spatial-card dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-hover-glow p-6 sm:p-8 space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 dark:border-white/10 pb-5">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[#94A3B8]">
            Step 2 — Squad Details
          </span>
          <h2 className="mt-1 font-heading text-2xl font-bold text-slate-900 dark:text-[#F8FAFC]">
            Team Registration Form
          </h2>
        </div>
        <span className="rounded-full spatial-card px-3.5 py-1 text-xs font-semibold text-slate-700 dark:text-slate-200">
          {domain === "cybersecurity"
            ? "Cybersecurity & Blockchain"
            : "Agentic AI"}
        </span>
      </div>

      {/* Team, College, State, District */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="teamName"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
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
            className={fieldErrors.teamName ? INPUT_ERROR : INPUT_BASE}
          />
          {fieldErrors.teamName && (
            <p className="mt-1 text-xs text-rose-500">{fieldErrors.teamName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="college"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
          >
            College / Institution *
          </label>
          <input
            id="college"
            type="text"
            placeholder="e.g. Yenepoya Institute of Technology"
            value={form.college}
            onChange={(e) => {
              const nextCollege = e.target.value;
              setForm((prev) => ({
                ...prev,
                college: nextCollege,
                is_inhouse: isYenepoyaCollege(nextCollege),
              }));
              clearFieldError("college");
            }}
            className={fieldErrors.college ? INPUT_ERROR : INPUT_BASE}
          />
          <div className="mt-2 flex items-center gap-2">
            {isYenepoyaCollege(form.college) ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/35 dark:border-cyan-400/30 bg-cyan-500/10 px-3 py-0.5 text-[11px] font-semibold text-cyan-800 dark:text-cyan-300">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                In-House (Yenepoya)
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 dark:border-purple-400/25 bg-purple-500/10 px-3 py-0.5 text-[11px] font-semibold text-purple-800 dark:text-purple-300">
                <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
                Outside College
              </span>
            )}
          </div>
          {fieldErrors.college && (
            <p className="mt-1 text-xs text-rose-500">{fieldErrors.college}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="state"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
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
            className={fieldErrors.state ? INPUT_ERROR : INPUT_BASE}
          />
          {fieldErrors.state && (
            <p className="mt-1 text-xs text-rose-500">{fieldErrors.state}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="district"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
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
            className={fieldErrors.district ? INPUT_ERROR : INPUT_BASE}
          />
          {fieldErrors.district && (
            <p className="mt-1 text-xs text-rose-500">{fieldErrors.district}</p>
          )}
        </div>
      </div>

      {/* Team Lead */}
      <div className="rounded-[20px] spatial-card dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-hover-glow p-4 sm:p-5 space-y-4">
        <div className="text-xs font-semibold uppercase tracking-widest text-slate-600 dark:text-slate-300">
          Team Lead (Primary Contact)
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label
              htmlFor="leadName"
              className="mb-1.5 block text-xs text-slate-600 dark:text-[#94A3B8]"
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
              className={fieldErrors.leadName ? INPUT_ERROR : INPUT_BASE}
            />
            {fieldErrors.leadName && (
              <p className="mt-1 text-xs text-rose-500">
                {fieldErrors.leadName}
              </p>
            )}
          </div>
          <div>
            <label
              htmlFor="leadEmail"
              className="mb-1.5 block text-xs text-slate-600 dark:text-[#94A3B8]"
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
              className={fieldErrors.leadEmail ? INPUT_ERROR : INPUT_BASE}
            />
            {fieldErrors.leadEmail && (
              <p className="mt-1 text-xs text-rose-500">
                {fieldErrors.leadEmail}
              </p>
            )}
          </div>
          <div>
            <label
              htmlFor="leadPhone"
              className="mb-1.5 block text-xs text-slate-600 dark:text-[#94A3B8]"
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
              className={`${
                fieldErrors.leadPhone ? INPUT_ERROR : INPUT_BASE
              } tabular-nums`}
            />
            {fieldErrors.leadPhone && (
              <p className="mt-1 text-xs text-rose-500">
                {fieldErrors.leadPhone}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Team Members */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-600 dark:text-slate-300">
            <Users className="h-4 w-4" />
            <span>Team Members (Up to 3 Additional)</span>
          </div>

          {form.members.length < 3 && (
            <button
              type="button"
              onClick={addMember}
              className="inline-flex items-center gap-1.5 rounded-full spatial-card spatial-card-hover px-3.5 py-1.5 text-xs font-semibold text-slate-800 dark:text-slate-100 cursor-pointer"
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
              <div key={index} className="rounded-[20px] spatial-card dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-hover-glow p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
                    Member 0{index + 2}
                  </span>
                  {form.members.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeMember(index)}
                      aria-label={`Remove member ${index + 2}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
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
                      className={mErr?.name ? INPUT_ERROR : INPUT_BASE}
                    />
                    {mErr?.name && (
                      <p className="mt-1 text-xs text-rose-500">{mErr.name}</p>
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
                      className={mErr?.email ? INPUT_ERROR : INPUT_BASE}
                    />
                    {mErr?.email && (
                      <p className="mt-1 text-xs text-rose-500">{mErr.email}</p>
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
                      className={`${
                        mErr?.phone ? INPUT_ERROR : INPUT_BASE
                      } tabular-nums`}
                    />
                    {mErr?.phone && (
                      <p className="mt-1 text-xs text-rose-500">{mErr.phone}</p>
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
          className="rounded-2xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs text-rose-600 dark:text-rose-400"
        >
          {duplicateError}
        </div>
      )}

      <p className="text-xs text-slate-600 dark:text-[#94A3B8] tabular-nums">
        Round 1 is FREE. ₹1,250 registration fee applies only to shortlisted
        teams for Round 2.
      </p>

      <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center justify-center gap-2 rounded-full spatial-card spatial-card-hover px-5 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 dark:bg-[#F8FAFC] px-7 py-2.5 text-sm font-semibold text-white dark:text-[#090A0F] shadow-[inset_0_1px_0_rgba(255,255,255,0.65),0_12px_28px_-8px_rgba(0,0,0,0.5)] transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
        >
          Next: Idea Screening
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}

export default TeamForm;
