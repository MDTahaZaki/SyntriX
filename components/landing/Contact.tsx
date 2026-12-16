"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ClipboardCheck,
  HeartHandshake,
  Phone,
  ShieldCheck,
  UserCheck,
  Users,
} from "lucide-react";

const EASE_SPRING = [0.22, 1, 0.36, 1] as const;

const FACULTY_COORDINATORS = [
  {
    role: "Head of the Department & Organizing Convenor",
    name: "Prof. Deeksha K R",
    initials: "DK",
    phone: "+91 8217454877",
    tel: "+918217454877",
    icon: ShieldCheck,
  },
  {
    role: "SPOC & Faculty Coordinator",
    name: "Prof. Hemanth N G",
    initials: "HN",
    phone: "+91 9731752546",
    tel: "+919731752546",
    icon: UserCheck,
  },
  {
    role: "Registration Coordinator",
    name: "Dr. Rameesa K",
    initials: "RK",
    phone: "+91 96453 90939",
    tel: "+919645390939",
    icon: ClipboardCheck,
  },
  {
    role: "Hospitality Coordinator",
    name: "Prof. Rooha Razmid Ahamed",
    initials: "RR",
    phone: "+91 98954 62665",
    tel: "+919895462665",
    icon: HeartHandshake,
  },
];

const STUDENT_COORDINATORS = [
  {
    name: "Mohammed Tahazaki",
    initials: "MT",
    phone: "+91 94814 11952",
    tel: "+919481411952",
  },
  {
    name: "Prem Gowda",
    initials: "PG",
    phone: "+91 7204970418",
    tel: "+917204970418",
  },
  {
    name: "Anas Sharbeef Mohamed",
    initials: "AS",
    phone: "+91 82961 27920",
    tel: "+918296127920",
  },
  {
    name: "Shreyas B Palan",
    initials: "SP",
    phone: "+91 90353 51841",
    tel: "+919035351841",
  },
  {
    name: "Keshav Durgesh Marati",
    initials: "KM",
    phone: "+91 9480575267",
    tel: "+919480575267",
  },
];

export function Contact() {
  return (
    <section
      id="contact"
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
              Contact Us
            </span>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC] sm:text-4xl">
              Reach the Organizing Team
            </h2>
            <p className="mt-4 text-base text-slate-600 dark:text-[#94A3B8]">
              Have questions about tracks, team shortlisting, or campus
              logistics? Connect directly with our faculty and student
              coordinators.
            </p>
          </div>

          {/* Faculty Coordinators */}
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {FACULTY_COORDINATORS.map((person, idx) => {
              const Icon = person.icon;
              return (
                <motion.div
                  key={person.name}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: EASE_SPRING,
                  }}
                  className="rounded-[24px] spatial-card dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-hover-glow hover:-translate-y-0.5 p-6 sm:p-7"
                >
                  <div className="flex items-start gap-4">
                    {/* Glass Avatar Medallion */}
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full spatial-card text-sm font-bold text-slate-800 dark:text-slate-100">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[#94A3B8]">
                        {person.role}
                      </span>
                      <h3 className="mt-1 font-heading text-xl font-bold text-slate-900 dark:text-[#F8FAFC] sm:text-2xl">
                        {person.name}
                      </h3>
                      <a
                        href={`tel:${person.tel}`}
                        className="mt-3.5 inline-flex items-center gap-2 rounded-full spatial-card spatial-card-hover px-4 py-1.5 text-sm font-medium text-slate-800 dark:text-[#F8FAFC] tabular-nums"
                      >
                        <Phone className="h-3.5 w-3.5 shrink-0 text-slate-500 dark:text-slate-300" />
                        <span>{person.phone}</span>
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Student Coordinators — 3-up, 2-down Centered Layout */}
          <div className="mt-10">
            <div className="mb-5 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-[#94A3B8]">
              <Users className="h-4 w-4" />
              <span>Student Coordinators</span>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              {STUDENT_COORDINATORS.map((student, idx) => (
                <motion.div
                  key={student.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.05,
                    ease: EASE_SPRING,
                  }}
                  className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc((100%-2rem)/3)] rounded-[20px] spatial-card dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-hover-glow hover:-translate-y-0.5 p-5"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full spatial-card text-xs font-bold text-slate-700 dark:text-slate-200">
                      {student.initials}
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-[#94A3B8]">
                        Student Coordinator
                      </div>
                      <h3 className="truncate font-heading text-base font-bold text-slate-900 dark:text-[#F8FAFC]">
                        {student.name}
                      </h3>
                    </div>
                  </div>

                  <a
                    href={`tel:${student.tel}`}
                    className="mt-4 inline-flex items-center gap-2 rounded-full spatial-card px-3.5 py-1.5 text-sm font-medium text-slate-800 dark:text-[#F8FAFC] hover:bg-white/10 transition-colors tabular-nums"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-slate-500 dark:text-slate-300" />
                    <span>{student.phone}</span>
                  </a>
                </motion.div>
              ))}
            </div>
          </div>

          <p className="mt-8 text-center text-xs font-medium text-slate-500 dark:text-[#94A3B8]">
            Note: Coordinator numbers are strictly for event queries only.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
