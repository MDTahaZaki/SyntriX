import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Calendar, MapPin, ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-slate-200/80 dark:border-white/10 bg-white/60 dark:bg-[#07080c]/90 backdrop-blur-xl">
      {/* Top neon accent line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#00e5ff]/60 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link
              href="/"
              className="group inline-flex items-center"
            >
              <Image
                src="/logo.png"
                alt="SYNTRIX Logo"
                width={120}
                height={80}
                className="h-10 w-auto rounded-lg border border-cyan-500/30 dark:border-[#00e5ff]/30 object-contain shadow-[0_0_18px_-4px_rgba(0,229,255,0.4)] transition-transform duration-200 group-hover:scale-105"
              />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              National-Level 24-Hour Hackathon uniting builders in{" "}
              <span className="text-cyan-700 dark:text-[#00e5ff] font-medium">
                Cybersecurity &amp; Blockchain
              </span>{" "}
              and{" "}
              <span className="text-purple-700 dark:text-[#b100ff] font-medium">
                Agentic AI
              </span>
              .
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-700 dark:text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              SYSTEM_ONLINE // 2027 EDITION
            </div>
          </div>

          {/* Event Logistics */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Event Coordinates
            </h3>
            <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
              <li className="flex items-start gap-2.5">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600 dark:text-[#00e5ff]" />
                <span>1–2 April 2027 (24 Hours Non-Stop)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-purple-600 dark:text-[#b100ff]" />
                <span>Yenepoya Institute of Technology, Moodbidri</span>
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600 dark:text-[#00e5ff]" />
                <span>50 Shortlisted Teams • 25 Per Domain</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Navigation
            </h3>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <Link
                href="/#about"
                className="text-slate-600 dark:text-slate-400 hover:text-cyan-700 dark:hover:text-[#00e5ff] transition-colors"
              >
                About
              </Link>
              <Link
                href="/#domains"
                className="text-slate-600 dark:text-slate-400 hover:text-cyan-700 dark:hover:text-[#00e5ff] transition-colors"
              >
                Domains
              </Link>
              <Link
                href="/#timeline"
                className="text-slate-600 dark:text-slate-400 hover:text-cyan-700 dark:hover:text-[#00e5ff] transition-colors"
              >
                Timeline
              </Link>
              <Link
                href="/#prizes"
                className="text-slate-600 dark:text-slate-400 hover:text-cyan-700 dark:hover:text-[#00e5ff] transition-colors"
              >
                Prizes
              </Link>
              <Link
                href="/#contact"
                className="text-slate-600 dark:text-slate-400 hover:text-cyan-700 dark:hover:text-[#00e5ff] transition-colors"
              >
                Contact Us
              </Link>
              <Link
                href="/#location"
                className="text-slate-600 dark:text-slate-400 hover:text-cyan-700 dark:hover:text-[#00e5ff] transition-colors"
              >
                Location
              </Link>
              <Link
                href="/register"
                className="inline-flex items-center gap-1.5 font-mono text-cyan-700 dark:text-[#00e5ff] hover:underline"
              >
                <Image
                  src="/logo.png"
                  alt=""
                  width={40}
                  height={40}
                  className="h-4 w-auto rounded-sm object-contain"
                />
                Register
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200/80 dark:border-white/10 pt-6 text-xs text-slate-500 dark:text-slate-400 sm:flex-row">
          <p className="font-mono">
            &copy; 2027 SYNTRIX National Hackathon. All rights reserved.
          </p>
          <p className="font-mono text-slate-400 dark:text-slate-500">
            Secure. Automate. Innovate.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
