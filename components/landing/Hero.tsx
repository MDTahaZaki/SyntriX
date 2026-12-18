"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, MapPin, Shield, Sparkles } from "lucide-react";

const EASE_SPRING = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section className="relative px-4 pb-14 pt-12 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, ease: EASE_SPRING }}
          className="relative overflow-hidden rounded-[32px] spatial-window dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-border-glow px-6 py-12 text-center sm:px-12 sm:py-16"
        >
          <div className="relative flex flex-col items-center">
            {/* Official Institute & Department Proposal Header */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: EASE_SPRING }}
              className="mb-7 flex flex-col items-center text-center"
            >
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-700 dark:text-[#00e5ff] dark:drop-shadow-[0_0_12px_rgba(0,229,255,0.45)] sm:text-sm">
                YENEPOYA INSTITUTE OF TECHNOLOGY
              </p>
              <p className="mt-1 text-[11px] font-medium text-slate-600 dark:text-slate-300 sm:text-xs">
                Department of Information Science and Engineering
              </p>
              <div className="mt-3.5 inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-cyan-500/25 dark:border-cyan-400/25 bg-cyan-500/10 px-4 py-1.5 text-[11px] font-medium tracking-wide text-cyan-800 dark:text-cyan-200 backdrop-blur-md shadow-[0_0_18px_-6px_rgba(0,229,255,0.35)] sm:text-xs">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-cyan-600 dark:text-cyan-300" />
                <span>ORGANIZING • NATIONAL-LEVEL 24-HOUR HACKATHON – 2027</span>
              </div>
            </motion.div>

            {/* Official Logo in Translucent Glass Medallion */}
            <h1 className="sr-only">SYNTRIX</h1>
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.14, ease: EASE_SPRING }}
              className="relative"
            >
              {/* Animated Cyan & Purple Neon Halo Behind Emblem & Headline */}
              <div
                aria-hidden="true"
                className="animate-spatial-drift-a pointer-events-none absolute -inset-8 rounded-[40px] bg-[radial-gradient(circle_at_30%_45%,rgba(0,229,255,0.28),transparent_58%),radial-gradient(circle_at_70%_55%,rgba(177,0,255,0.28),transparent_58%)] blur-2xl"
              />
              <div className="relative rounded-[26px] border border-cyan-400/25 bg-white/[0.06] p-2.5 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_20px_44px_-14px_rgba(0,0,0,0.68),0_0_32px_-10px_rgba(0,229,255,0.3)]">
                <div className="overflow-hidden rounded-[18px] bg-[#09090B]/95">
                  <Image
                    src="/logo.png"
                    alt="SYNTRIX — National Level Hackathon"
                    width={1536}
                    height={1024}
                    sizes="250px"
                    priority
                    className="max-w-[250px] w-full h-auto object-contain drop-shadow-[0_0_20px_rgba(0,229,255,0.24)]"
                  />
                </div>
              </div>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: EASE_SPRING }}
              className="mt-7 font-heading text-2xl font-semibold tracking-tight text-slate-900 dark:bg-gradient-to-r dark:from-[#00e5ff] dark:via-[#F8FAFC] dark:to-[#b100ff] dark:bg-clip-text dark:text-transparent dark:drop-shadow-[0_0_22px_rgba(0,229,255,0.32)] sm:text-3xl"
            >
              Secure. Automate. Innovate.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25, ease: EASE_SPRING }}
              className="mt-3.5 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8] sm:text-base"
            >
              Where India&apos;s sharpest student engineers, security
              researchers, and AI builders converge for 24 hours to architect
              resilient defenses and autonomous agentic systems.
            </motion.p>

            {/* Date & Venue Pills */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3, ease: EASE_SPRING }}
              className="mt-8 flex flex-wrap items-center justify-center gap-3"
            >
              <div className="inline-flex items-center gap-2 rounded-full spatial-card dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-hover-glow px-4 py-2 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 tabular-nums">
                <Calendar className="h-4 w-4 shrink-0 text-slate-500 dark:text-slate-300" />
                <span>1–2 April 2027</span>
              </div>
              <Link
                href="#location"
                className="inline-flex items-center gap-2 rounded-full spatial-card dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-hover-glow hover:-translate-y-0.5 px-4 py-2 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200"
              >
                <MapPin className="h-4 w-4 shrink-0 text-purple-600 dark:text-purple-300" />
                <span>Yenepoya Institute of Technology, Moodbidri</span>
              </Link>
            </motion.div>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.36, ease: EASE_SPRING }}
              className="mt-9 flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row"
            >
              <Link
                href="/register"
                className="group relative inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-slate-900 dark:bg-[#F8FAFC] px-8 py-3.5 text-sm font-semibold text-white dark:text-[#09090b] shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_12px_32px_-8px_rgba(0,229,255,0.38)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-800 dark:hover:bg-white hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_16px_40px_-6px_rgba(0,229,255,0.52),0_0_28px_-4px_rgba(177,0,255,0.45)]"
              >
                <span>Register Now</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <Link
                href="#domains"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full spatial-card dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-hover-glow hover:-translate-y-0.5 px-7 py-3.5 text-sm font-semibold text-slate-800 dark:text-slate-100"
              >
                <Shield className="h-4 w-4 text-cyan-600 dark:text-cyan-300" />
                <span>Explore Domains</span>
              </Link>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.42, ease: EASE_SPRING }}
              className="mt-4 text-xs sm:text-sm font-medium text-slate-600 dark:text-[#94A3B8] tabular-nums"
            >
              Round 1 is FREE. ₹1,250 registration fee applies only to shortlisted teams for Round 2.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
