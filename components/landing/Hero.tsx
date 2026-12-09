"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  MapPin,
  Shield,
  Sparkles,
} from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28 lg:py-36">
      {/* Ambient Neon Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#00e5ff]/15 blur-[110px]" />
        <div className="absolute top-32 right-1/4 h-80 w-80 rounded-full bg-[#b100ff]/15 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          {/* Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/35 dark:border-[#00e5ff]/35 bg-cyan-500/10 dark:bg-[#00e5ff]/10 px-4 py-1.5 font-mono text-xs font-medium tracking-wider text-cyan-800 dark:text-[#00e5ff] shadow-[0_0_20px_-6px_rgba(0,229,255,0.45)]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>NATIONAL-LEVEL 24-HOUR HACKATHON</span>
          </motion.div>

          {/* Prominent Official Logo */}
          <h1 className="sr-only">SYNTRIX</h1>
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
            className="inline-block rounded-3xl bg-gradient-to-r from-[#00e5ff]/60 via-[#6e6bff]/50 to-[#b100ff]/60 p-[1.5px] shadow-[0_0_50px_-10px_rgba(0,229,255,0.45)]"
          >
            <div className="overflow-hidden rounded-[22px] bg-[#0a0b10] p-1">
              <Image
                src="/logo.png"
                alt="SYNTRIX — National Level Hackathon"
                width={1536}
                height={1024}
                sizes="250px"
                priority
                className="max-w-[250px] w-full h-auto rounded-[18px] object-contain"
              />
            </div>
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: "easeOut" }}
            className="mt-5 font-mono text-lg font-medium tracking-wide text-slate-700 dark:text-slate-200 sm:text-2xl"
          >
            <span className="text-cyan-700 dark:text-[#00e5ff]">Secure.</span>{" "}
            <span className="text-purple-700 dark:text-[#b100ff]">Automate.</span>{" "}
            <span>Innovate.</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: "easeOut" }}
            className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base"
          >
            Where India&apos;s sharpest student engineers, security researchers,
            and AI builders converge for 24 hours to architect resilient cyber
            defenses and autonomous agentic systems.
          </motion.p>

          {/* Event Date & Venue Pills */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28, ease: "easeOut" }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
          >
            <div className="inline-flex items-center gap-2.5 rounded-2xl glass-panel px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200">
              <Calendar className="h-4 w-4 shrink-0 text-cyan-600 dark:text-[#00e5ff]" />
              <span className="font-mono">1–2 April 2027</span>
            </div>
            <Link
              href="#location"
              className="inline-flex items-center gap-2.5 rounded-2xl glass-panel px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 hover:border-purple-500/50 dark:hover:border-[#b100ff]/50 transition-colors"
            >
              <MapPin className="h-4 w-4 shrink-0 text-purple-600 dark:text-[#b100ff]" />
              <span className="font-mono">
                Yenepoya Institute of Technology, Moodbidri
              </span>
            </Link>
          </motion.div>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.34, ease: "easeOut" }}
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
          >
            <Link
              href="/register"
              className="group relative inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#00e5ff] to-[#b100ff] px-8 py-4 font-mono text-sm font-bold tracking-wide text-white shadow-[0_0_32px_-6px_rgba(0,229,255,0.65)] transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_0_40px_-4px_rgba(177,0,255,0.75)]"
            >
              <span>Register Now</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

            <Link
              href="#domains"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl glass-panel px-7 py-4 font-mono text-sm font-semibold text-slate-800 dark:text-slate-200 hover:border-cyan-500/50 dark:hover:border-[#00e5ff]/50 hover:text-cyan-700 dark:hover:text-[#00e5ff] transition-all duration-200"
            >
              <Shield className="h-4 w-4 text-cyan-600 dark:text-[#00e5ff]" />
              <span>Explore Domains</span>
            </Link>
          </motion.div>

          {/* Terminal Status Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-14 inline-flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400"
          >
            <ChevronDown className="h-4 w-4 animate-bounce text-cyan-600 dark:text-[#00e5ff]" />
            <span>scroll_to_explore // 50 teams • 2 domains • 24h</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
