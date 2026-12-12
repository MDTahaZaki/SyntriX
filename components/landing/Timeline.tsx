"use client";

import React from "react";
import { motion } from "framer-motion";
import { CalendarDays } from "lucide-react";

const EASE_SPRING = [0.22, 1, 0.36, 1] as const;

interface TimelineEvent {
  time: string;
  title: string;
  description: string;
}

interface DaySchedule {
  dayLabel: string;
  date: string;
  events: TimelineEvent[];
}

const SCHEDULE: DaySchedule[] = [
  {
    dayLabel: "Day 01",
    date: "1 April 2027",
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
    <section
      id="timeline"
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
              Event Schedule
            </span>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC] sm:text-4xl">
              24 Hours in Motion
            </h2>
            <p className="mt-4 text-base text-slate-600 dark:text-[#94A3B8]">
              Every milestone across Day 1 and Day 2 structured for focused
              building velocity.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {SCHEDULE.map((day, dayIdx) => (
              <div key={day.dayLabel} className="space-y-4">
                <div className="inline-flex items-center gap-2.5 rounded-full spatial-card px-4 py-2 text-sm font-semibold text-slate-900 dark:text-[#F8FAFC] tabular-nums">
                  <CalendarDays
                    className={`h-4 w-4 ${
                      dayIdx === 0
                        ? "text-cyan-600 dark:text-cyan-300"
                        : "text-purple-600 dark:text-purple-300"
                    }`}
                  />
                  <span>{day.dayLabel}</span>
                  <span className="text-slate-400">•</span>
                  <span className="text-slate-600 dark:text-slate-300">
                    {day.date}
                  </span>
                </div>

                <div className="space-y-3">
                  {day.events.map((event, idx) => (
                    <motion.div
                      key={event.title}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{
                        duration: 0.4,
                        delay: (dayIdx * 3 + idx) * 0.04,
                        ease: EASE_SPRING,
                      }}
                      className="rounded-[20px] spatial-card dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-hover-glow hover:-translate-y-0.5 p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-heading text-base font-bold text-slate-900 dark:text-[#F8FAFC]">
                          {event.title}
                        </h3>
                        <span className="inline-flex items-center rounded-full spatial-card px-3 py-0.5 text-xs font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
                          {event.time}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                        {event.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Timeline;
