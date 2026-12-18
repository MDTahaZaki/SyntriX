"use client";

import React, { useEffect, useState } from "react";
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

const EASE_SPRING = [0.22, 1, 0.36, 1] as const;

const STEP_LABELS: {
  key: Exclude<RegistrationStep, "success">;
  label: string;
}[] = [
  { key: "domain", label: "1. Domain" },
  { key: "team-form", label: "2. Team Info" },
  { key: "idea-screening", label: "3. Idea Screening" },
];

const INITIAL_TEAM: TeamData = {
  teamName: "",
  college: "",
  is_inhouse: false,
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

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [step]);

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
        is_inhouse: teamData.is_inhouse,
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
        if (error.message?.toLowerCase().includes("schema cache")) {
          setSubmitError(
            "System configuration error: A required database column is missing. Please contact the organizing team."
          );
          return;
        }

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
      if (
        err instanceof Error &&
        err.message.toLowerCase().includes("schema cache")
      ) {
        setSubmitError(
          "System configuration error: A required database column is missing. Please contact the organizing team."
        );
        return;
      }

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
    <div className="mx-auto w-full max-w-4xl rounded-[32px] spatial-window dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-border-glow p-6 sm:p-10">
      {/* Header */}
      <div className="mb-8 flex flex-col items-center text-center">
        <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-[20px] spatial-card bg-[#090A0F] p-2">
          <Image
            src="/logo.png"
            alt="SYNTRIX Logo"
            width={40}
            height={40}
            priority
            className="h-10 w-auto rounded-lg object-contain"
          />
        </div>

        <div className="mb-3 inline-flex items-center gap-2 rounded-full spatial-card px-4 py-1 text-xs font-medium text-slate-700 dark:text-slate-200">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          Round 1: Online Idea Screening
        </div>

        <h1 className="font-heading text-3xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC] sm:text-4xl">
          SYNTRIX 2027 Registration
        </h1>
      </div>

      {/* Segmented Pill Progress Bar */}
      {step !== "success" && (
        <div className="mb-8 rounded-full spatial-card p-1.5 grid grid-cols-3 gap-1.5">
          {STEP_LABELS.map((item, idx) => {
            const isCurrent = item.key === step;
            const isCompleted = activeIndex > idx;

            return (
              <div
                key={item.key}
                className={`rounded-full px-3 py-2 text-center text-xs font-semibold transition-all duration-300 tabular-nums ${
                  isCurrent
                    ? "bg-slate-900 dark:bg-[#F8FAFC] text-white dark:text-[#090A0F] shadow-sm"
                    : isCompleted
                    ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                    : "text-slate-500 dark:text-[#94A3B8]"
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
            initial={{ opacity: 0, y: 14, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.99 }}
            transition={{ duration: 0.28, ease: EASE_SPRING }}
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
            initial={{ opacity: 0, y: 14, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.99 }}
            transition={{ duration: 0.28, ease: EASE_SPRING }}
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
            initial={{ opacity: 0, y: 14, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.99 }}
            transition={{ duration: 0.28, ease: EASE_SPRING }}
          >
            <IdeaScreening
              domain={domain}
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
            transition={{ duration: 0.32, ease: EASE_SPRING }}
          >
            <SuccessScreen teamName={teamData.teamName} domain={domain} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default RegistrationFlow;
