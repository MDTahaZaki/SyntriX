import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, MapPin } from "lucide-react";

export default function RegisterPage() {
  return (
    <section className="relative flex min-h-[calc(100vh-14rem)] items-center justify-center px-4 py-20 sm:px-6 lg:px-8">
      {/* Background ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00e5ff]/15 blur-3xl" />
        <div className="absolute left-1/3 top-1/3 h-56 w-56 rounded-full bg-[#b100ff]/15 blur-3xl" />
      </div>

      <div className="relative w-full max-w-xl rounded-3xl glass-panel-elevated glow-dual p-8 sm:p-12 text-center">
        <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/35 dark:border-[#00e5ff]/35 bg-cyan-500/10 dark:bg-[#00e5ff]/10 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-cyan-700 dark:text-[#00e5ff]">
          <span className="h-2 w-2 rounded-full bg-[#00e5ff] animate-pulse" />
          Portal Standby
        </div>

        <div className="mx-auto mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-purple-500/40 dark:border-[#b100ff]/50 bg-[#0a0b10] p-2 shadow-[0_0_28px_-6px_rgba(177,0,255,0.55)]">
          <Image
            src="/logo.png"
            alt="SYNTRIX Logo"
            width={40}
            height={40}
            priority
            className="h-10 w-auto rounded-lg object-contain"
          />
        </div>

        <h1 className="font-mono text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Registration will open soon
        </h1>

        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
          Team applications for <span className="font-mono font-semibold text-cyan-700 dark:text-[#00e5ff]">SYNTRIX 2027</span> are
          currently being initialized. Prepare your squad of builders for the
          24-hour Cybersecurity &amp; Agentic AI showdown.
        </p>

        <div className="mt-8 grid gap-3 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-900/[0.03] dark:bg-white/[0.03] p-4 text-left text-xs sm:grid-cols-3 sm:text-center">
          <div className="flex items-center gap-2 sm:flex-col sm:gap-1">
            <Calendar className="h-4 w-4 text-cyan-600 dark:text-[#00e5ff]" />
            <span className="font-mono text-slate-700 dark:text-slate-200">
              1–2 April 2027
            </span>
          </div>
          <div className="flex items-center gap-2 sm:flex-col sm:gap-1">
            <Clock className="h-4 w-4 text-purple-600 dark:text-[#b100ff]" />
            <span className="font-mono text-slate-700 dark:text-slate-200">
              24 Hours
            </span>
          </div>
          <div className="flex items-center gap-2 sm:flex-col sm:gap-1">
            <MapPin className="h-4 w-4 text-cyan-600 dark:text-[#00e5ff]" />
            <span className="font-mono text-slate-700 dark:text-slate-200">
              National Tech Campus
            </span>
          </div>
        </div>

        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00e5ff] to-[#b100ff] px-6 py-3 font-mono text-sm font-semibold text-white shadow-[0_0_24px_-6px_rgba(0,229,255,0.55)] transition-transform duration-200 hover:scale-[1.02]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
