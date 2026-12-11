"use client";

import React from "react";
import { motion } from "framer-motion";
import { Phone, ShieldCheck, UserCheck, Users } from "lucide-react";

const FACULTY_COORDINATORS = [
  {
    role: "Head of the Department & Chief Coordinator",
    name: "Prof. Deeksha K R",
    phone: "+91 8217454877",
    tel: "+918217454877",
    accent: "cyan" as const,
    icon: ShieldCheck,
  },
  {
    role: "SPOC & Faculty Coordinator",
    name: "Prof. Hemanth N G",
    phone: "+91 9731752546",
    tel: "+919731752546",
    accent: "purple" as const,
    icon: UserCheck,
  },
];

const STUDENT_COORDINATORS = [
  {
    name: "Mohammed Thahazaki",
    phone: "+91 94814 11952",
    tel: "+919481411952",
  },
  {
    name: "Prem Gowda",
    phone: "+91 7204970418",
    tel: "+917204970418",
  },
  {
    name: "Anas Sharbeef Mohamed",
    phone: "+91 82961 27920",
    tel: "+918296127920",
  },
  {
    name: "Shreyas B Palan",
    phone: "+91 90353 51841",
    tel: "+919035351841",
  },
  {
    name: "Keshav Durgesh Marati",
    phone: "9480575267",
    tel: "+919480575267",
  },
];

export function Contact() {
  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-block font-mono text-xs font-semibold uppercase tracking-[0.2em] text-purple-700 dark:text-[#b100ff]">
            {"// 06. CONTACT US"}
          </span>
          <h2 className="mt-3 font-mono text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Reach the Organizing Team
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-300">
            Have questions about tracks, team approvals, or campus logistics?
            Connect directly with our faculty and student coordinators.
          </p>
        </motion.div>

        {/* Faculty Leadership */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {FACULTY_COORDINATORS.map((person, idx) => {
            const Icon = person.icon;
            const isCyan = person.accent === "cyan";

            return (
              <motion.div
                key={person.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className={`rounded-3xl glass-panel-elevated p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 ${
                  isCyan ? "glow-cyan" : "glow-purple"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${
                      isCyan
                        ? "border-cyan-500/40 dark:border-[#00e5ff]/40 bg-cyan-500/10 dark:bg-[#00e5ff]/10 text-cyan-700 dark:text-[#00e5ff]"
                        : "border-purple-500/40 dark:border-[#b100ff]/40 bg-purple-500/10 dark:bg-[#b100ff]/10 text-purple-700 dark:text-[#b100ff]"
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span
                      className={`font-mono text-xs font-semibold uppercase tracking-wider ${
                        isCyan
                          ? "text-cyan-700 dark:text-[#00e5ff]"
                          : "text-purple-700 dark:text-[#b100ff]"
                      }`}
                    >
                      {person.role}
                    </span>
                    <h3 className="mt-1 font-mono text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                      {person.name}
                    </h3>
                    <a
                      href={`tel:${person.tel}`}
                      className="mt-3 inline-flex items-center gap-2 rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-900/[0.03] dark:bg-white/[0.04] px-3.5 py-2 font-mono text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-cyan-500/50 dark:hover:border-[#00e5ff]/50 hover:text-cyan-700 dark:hover:text-[#00e5ff] transition-colors"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-cyan-600 dark:text-[#00e5ff]" />
                      <span>{person.phone}</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Student Coordinators */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="mt-10"
        >
          <div className="mb-5 flex items-center justify-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
            <Users className="h-4 w-4 text-cyan-600 dark:text-[#00e5ff]" />
            <span>Student Coordinators</span>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {STUDENT_COORDINATORS.map((student, idx) => {
              const isCyan = idx % 2 === 0;
              return (
                <div
                  key={student.name}
                  className={`w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc((100%-2rem)/3)] rounded-2xl glass-panel p-5 transition-all duration-300 hover:-translate-y-1 ${
                    isCyan ? "hover:glow-cyan" : "hover:glow-purple"
                  }`}
                >
                  <div className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Student Coordinator
                  </div>
                  <h3 className="mt-1.5 font-mono text-base font-bold text-slate-900 dark:text-white">
                    {student.name}
                  </h3>
                  <a
                    href={`tel:${student.tel}`}
                    className={`mt-3 inline-flex items-center gap-2 font-mono text-sm font-medium transition-colors ${
                      isCyan
                        ? "text-cyan-700 dark:text-[#00e5ff] hover:underline"
                        : "text-purple-700 dark:text-[#b100ff] hover:underline"
                    }`}
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0" />
                    <span>{student.phone}</span>
                  </a>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
