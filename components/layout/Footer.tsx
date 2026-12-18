import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Calendar, MapPin, ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative px-4 pb-10 pt-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl rounded-[32px] spatial-window dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-border-glow p-8 sm:p-10">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="group inline-flex items-center">
              <Image
                src="/logo.png"
                alt="SYNTRIX Logo"
                width={120}
                height={80}
                className="h-10 w-auto rounded-2xl border border-black/10 dark:border-white/15 object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
              National-level 24-hour hackathon uniting builders across{" "}
              <span className="font-medium text-slate-900 dark:text-[#F8FAFC]">
                Cybersecurity &amp; Blockchain
              </span>{" "}
              and{" "}
              <span className="font-medium text-slate-900 dark:text-[#F8FAFC]">
                Agentic AI
              </span>
              .
            </p>
            <div className="inline-flex items-center gap-2 rounded-full spatial-card px-3.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              2027 Edition
            </div>
          </div>

          {/* Event Logistics */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-[#94A3B8]">
              Event Details
            </h3>
            <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
              <li className="flex items-start gap-2.5">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400" />
                <span className="tabular-nums">
                  1–2 April 2027 (24 Hours Non-Stop)
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400" />
                <span>Yenepoya Institute of Technology, Moodbidri</span>
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400" />
                <span className="tabular-nums">
                  40 Shortlisted Teams • 20 Per Domain (18 Outside + 2 In-House)
                </span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-[#94A3B8]">
              Navigation
            </h3>
            <div className="grid grid-cols-2 gap-2.5 text-sm">
              <Link
                href="/#about"
                className="text-slate-600 dark:text-[#94A3B8] hover:text-slate-950 dark:hover:text-white transition-colors"
              >
                About
              </Link>
              <Link
                href="/#domains"
                className="text-slate-600 dark:text-[#94A3B8] hover:text-slate-950 dark:hover:text-white transition-colors"
              >
                Domains
              </Link>
              <Link
                href="/#timeline"
                className="text-slate-600 dark:text-[#94A3B8] hover:text-slate-950 dark:hover:text-white transition-colors"
              >
                Timeline
              </Link>
              <Link
                href="/#prizes"
                className="text-slate-600 dark:text-[#94A3B8] hover:text-slate-950 dark:hover:text-white transition-colors"
              >
                Prizes
              </Link>
              <Link
                href="/#contact"
                className="text-slate-600 dark:text-[#94A3B8] hover:text-slate-950 dark:hover:text-white transition-colors"
              >
                Contact Us
              </Link>
              <Link
                href="/#location"
                className="text-slate-600 dark:text-[#94A3B8] hover:text-slate-950 dark:hover:text-white transition-colors"
              >
                Location
              </Link>
              <Link
                href="/register"
                className="inline-flex items-center gap-1.5 font-medium text-slate-900 dark:text-white hover:underline"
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
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-black/10 dark:border-white/10 pt-6 text-xs text-slate-500 dark:text-[#94A3B8] sm:flex-row">
          <p className="tabular-nums">
            &copy; 2027 SYNTRIX National Hackathon. All rights reserved.
          </p>
          <p>Secure. Automate. Innovate.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
