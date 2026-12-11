"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { getSupabaseClient } from "@/lib/supabase/client";
import { DomainSelect } from "./DomainSelect";
import { TeamForm } from "./TeamForm";
import { IdeaScreening } from "./IdeaScreening";
import { SuccessScreen } from "./SuccessScreen";
import type {
  DomainId,
  IdeaScreeningData,
  RegistrationStep,
  TeamData,
} from "./types";

const STEP_LABELS: { key: Exclude<RegistrationStep, "success">; label: string }[] = [
  { key: "domain", label: "01. Domain" },
  { key: "team-form", label: "02. Team Info" },
  { key: "idea-screening", label: "03. Idea Screening" },
];

const INITIAL_TEAM: TeamData = {
  teamName: "",
  college: "",
  state: "",
  district: "",
  leadName: "",
  leadEmail: "",
  leadPhone: "",
  members: [{ name: "", email: "", phone: "" }],
};

const INITIAL_IDEA: IdeaScreeningData = {
  pptLink: "",
  videoLink: "",
};

export function RegistrationFlow() {
  const [step, setStep] = useState<RegistrationStep>("domain");
  const [domain, setDomain] = useState<DomainId | null>(null);
  const [teamData, setTeamData] = useState<TeamData>(INITIAL_TEAM);
  const [ideaData, setIdeaData] = useState<IdeaScreeningData>(INITIAL_IDEA);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleDomainSelect = (selected: DomainId) => {
    setDomain(selected);
    setStep("team-form");
  };

  const handleTeamNext = (data: TeamData) => {
    setTeamData(data);
    setSubmitError(null);
    setStep("idea-screening");
  };

  const handleIdeaSubmit = async (data: IdeaScreeningData) => {
    if (!domain) {
      setSubmitError("Please select a competition domain first.");
      return;
    }

    setIdeaData(data);
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const supabase = getSupabaseClient();
      const { error } = await supabase.from("teams").insert({
        team_name: teamData.teamName,
        college_name: teamData.college,
        state: teamData.state,
        district: teamData.district,
        domain,
        lead_name: teamData.leadName,
        lead_email: teamData.leadEmail,
        lead_phone: teamData.leadPhone,
        members: teamData.members,
        ppt_link: data.pptLink,
        video_link: data.videoLink,
        status: "pending",
      });

      if (error) {
        if (error.code === "23505") {
          const detail = `${error.message} ${error.details ?? ""}`.toLowerCase();
          if (detail.includes("team_name")) {
            setSubmitError("This Team Name is already taken.");
            return;
          }
          if (detail.includes("lead_email")) {
            setSubmitError("This email is already registered.");
            return;
          }
          setSubmitError(
            "A team with this Team Name or Lead Email is already registered."
          );
          return;
        }

        setSubmitError(
          error.message || "Failed to submit your registration. Please try again."
        );
        return;
      }

      setStep("success");
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "An unexpected error occurred while submitting. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const activeIndex = STEP_LABELS.findIndex((s) => s.key === step);

  return (
    <div className="mx-auto w-full max-w-4xl">
      {/* Header */}
      <div className="mb-8 flex flex-col items-center text-center">
        <div className="mb-5 inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-purple-500/40 dark:border-[#b100ff]/50 bg-[#0a0b10] p-2 shadow-[0_0_28px_-6px_rgba(177,0,255,0.55)]">
          <Image
            src="/logo.png"
            alt="SYNTRIX Logo"
            width={40}
            height={40}
            priority
            className="h-10 w-auto rounded-lg object-contain"
          />
        </div>

        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-500/35 dark:border-[#00e5ff]/35 bg-cyan-500/10 dark:bg-[#00e5ff]/10 px-4 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-cyan-700 dark:text-[#00e5ff]">
          <span className="h-2 w-2 rounded-full bg-[#00e5ff] animate-pulse" />
          Round 1: Online Idea Screening
        </div>

        <h1 className="font-mono text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          SYNTRIX 2027 Registration
        </h1>
      </div>

      {/* 3-Step Progress Bar */}
      {step !== "success" && (
        <div className="mb-8 grid grid-cols-3 gap-2 sm:gap-3">
          {STEP_LABELS.map((item, idx) => {
            const isCurrent = item.key === step;
            const isCompleted = activeIndex > idx;

            return (
              <div
                key={item.key}
                className={`rounded-xl border px-3 py-2.5 text-center font-mono text-xs font-semibold transition-all ${
                  isCurrent
                    ? "border-cyan-500/60 dark:border-[#00e5ff]/60 bg-cyan-500/15 dark:bg-[#00e5ff]/15 text-cyan-800 dark:text-[#00e5ff] shadow-[0_0_16px_-6px_rgba(0,229,255,0.5)]"
                    : isCompleted
                    ? "border-purple-500/40 dark:border-[#b100ff]/40 bg-purple-500/10 dark:bg-[#b100ff]/10 text-purple-800 dark:text-[#b100ff]"
                    : "border-slate-200/80 dark:border-white/10 glass-panel text-slate-500 dark:text-slate-400"
                }`}
              >
                {item.label}
              </div>
            );
          })}
        </div>
      )}

      {/* Animated Step Views */}
      <AnimatePresence mode="wait">
        {step === "domain" && (
          <motion.div
            key="domain"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <DomainSelect
              selectedDomain={domain}
              onSelect={handleDomainSelect}
            />
          </motion.div>
        )}

        {step === "team-form" && domain && (
          <motion.div
            key="team-form"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <TeamForm
              domain={domain}
              initialData={teamData}
              onBack={() => setStep("domain")}
              onNext={handleTeamNext}
            />
          </motion.div>
        )}

        {step === "idea-screening" && (
          <motion.div
            key="idea-screening"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <IdeaScreening
              initialData={ideaData}
              isSubmitting={isSubmitting}
              submitError={submitError}
              onBack={() => setStep("team-form")}
              onSubmit={handleIdeaSubmit}
            />
          </motion.div>
        )}

        {step === "success" && domain && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <SuccessScreen teamName={teamData.teamName} domain={domain} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default RegistrationFlow;
