"use client";

import React from "react";
import { motion } from "framer-motion";
import { CalendarDays } from "lucide-react";

interface TimelineEvent {
  time: string;
  title: string;
  description: string;
}

interface DaySchedule {
  dayLabel: string;
  date: string;
  accent: "cyan" | "purple";
  events: TimelineEvent[];
}

const SCHEDULE: DaySchedule[] = [
  {
    dayLabel: "Day 01",
    date: "1 April 2027",
    accent: "cyan",
    events: [
      {
        time: "08:30 AM",
        title: "Check-In & Hardware Verification",
        description:
          "Team onboarding, badge issuance, Wi-Fi provisioning, and workspace setup.",
      },
      {
        time: "10:00 AM",
        title: "Opening Ceremony & Track Briefings",
        description:
          "Keynote address, evaluation rubric walkthrough, and problem statement deep-dive.",
      },
      {
        time: "11:00 AM",
        title: "Hacking Begins — 24-Hour Clock Starts",
        description:
          "Teams lock in their architecture and start shipping their prototypes.",
      },
      {
        time: "04:00 PM",
        title: "Mentor Check-In & Architecture Review",
        description:
          "1-on-1 feedback sessions with security architects and AI systems engineers.",
      },
      {
        time: "09:00 PM",
        title: "Dinner & Lightning Tech Talks",
        description:
          "Fuel up and catch rapid-fire talks on red-teaming and agent evaluation.",
      },
    ],
  },
  {
    dayLabel: "Day 02",
    date: "2 April 2027",
    accent: "purple",
    events: [
      {
        time: "02:00 AM",
        title: "Midnight Checkpoint & Fuel Break",
        description:
          "Progress sync with track coordinators plus late-night espresso and snacks.",
      },
      {
        time: "08:00 AM",
        title: "Code Freeze Prep & Submission Window",
        description:
          "Finalize repositories, architecture diagrams, and demo walkthrough scripts.",
      },
      {
        time: "11:00 AM",
        title: "Hard Stop & Live Jury Demos",
        description:
          "24-hour timer concludes; teams present live builds to domain judging panels.",
      },
      {
        time: "02:30 PM",
        title: "Top Finalist Main-Stage Pitches",
        description:
          "Top teams from Cybersecurity & Blockchain and Agentic AI demo before the grand jury.",
      },
      {
        time: "04:30 PM",
        title: "Awards & Closing Ceremony",
        description:
          "Winner announcements, prize distribution, and post-event networking.",
      },
    ],
  },
];

export function Timeline() {
  return (
    <section id="timeline" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-block font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-700 dark:text-[#00e5ff]">
            {"// 04. Event Timeline"}
          </span>
          <h2 className="mt-3 font-mono text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            24 Hours in Motion
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-300">
            Every milestone across Day 1 and Day 2 engineered for maximum
            building velocity.
          </p>
        </motion.div>

        <div className="mt-14 space-y-14">
          {SCHEDULE.map((day) => {
            const isCyan = day.accent === "cyan";

            return (
              <div key={day.dayLabel} className="space-y-6">
                {/* Day Header */}
                <motion.div
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4 }}
                  className="inline-flex items-center gap-3 rounded-2xl glass-panel px-4 py-2.5"
                >
                  <CalendarDays
                    className={`h-4 w-4 ${
                      isCyan
                        ? "text-cyan-600 dark:text-[#00e5ff]"
                        : "text-purple-600 dark:text-[#b100ff]"
                    }`}
                  />
                  <span className="font-mono text-sm font-bold text-slate-900 dark:text-white">
                    {day.dayLabel}
                  </span>
                  <span className="text-slate-400">•</span>
                  <span
                    className={`font-mono text-xs font-semibold ${
                      isCyan
                        ? "text-cyan-700 dark:text-[#00e5ff]"
                        : "text-purple-700 dark:text-[#b100ff]"
                    }`}
                  >
                    {day.date}
                  </span>
                </motion.div>

                {/* Vertical Spine */}
                <div className="relative pl-6 sm:pl-8">
                  <div
                    aria-hidden="true"
                    className={`absolute bottom-2 left-2.5 top-2 w-px sm:left-3.5 ${
                      isCyan
                        ? "bg-gradient-to-b from-[#00e5ff] via-[#00e5ff]/40 to-transparent"
                        : "bg-gradient-to-b from-[#b100ff] via-[#b100ff]/40 to-transparent"
                    }`}
                  />

                  <div className="space-y-5">
                    {day.events.map((event, idx) => (
                      <motion.div
                        key={event.title}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.4, delay: idx * 0.06 }}
                        className="relative"
                      >
                        {/* Timeline Node */}
                        <span
                          aria-hidden="true"
                          className={`absolute -left-[22px] top-6 h-3.5 w-3.5 rounded-full border-2 border-white dark:border-[#0a0b10] sm:-left-[25px] ${
                            isCyan
                              ? "bg-[#00e5ff] shadow-[0_0_12px_#00e5ff]"
                              : "bg-[#b100ff] shadow-[0_0_12px_#b100ff]"
                          }`}
                        />

                        <div className="rounded-2xl glass-panel p-5 sm:p-6 transition-all duration-200 hover:border-cyan-500/35 dark:hover:border-white/25">
                          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                            <h3 className="font-mono text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                              {event.title}
                            </h3>
                            <span
                              className={`inline-flex w-fit items-center rounded-lg border px-2.5 py-1 font-mono text-xs font-semibold ${
                                isCyan
                                  ? "border-cyan-500/30 dark:border-[#00e5ff]/30 bg-cyan-500/10 dark:bg-[#00e5ff]/10 text-cyan-800 dark:text-[#00e5ff]"
                                  : "border-purple-500/30 dark:border-[#b100ff]/30 bg-purple-500/10 dark:bg-[#b100ff]/10 text-purple-800 dark:text-[#b100ff]"
                              }`}
                            >
                              {event.time}
                            </span>
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                            {event.description}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Timeline;
