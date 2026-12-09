"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

const NAV_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Domains", href: "/#domains" },
  { label: "Timeline", href: "/#timeline" },
  { label: "Prizes", href: "/#prizes" },
  { label: "Contact Us", href: "/#contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 dark:border-white/10 bg-white/75 dark:bg-[#0a0b10]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logos */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-2.5 sm:gap-3"
        >
          <Image
            src="/yit logo.png"
            alt="Yenepoya Institute of Technology Logo"
            width={225}
            height={225}
            priority
            className="h-8 w-auto rounded-lg border border-slate-200/80 dark:border-white/20 bg-white p-0.5 object-contain transition-transform duration-200 group-hover:scale-105"
          />
          <span
            aria-hidden="true"
            className="h-6 w-px bg-slate-300/80 dark:bg-white/20"
          />
          <Image
            src="/logo.png"
            alt="SYNTRIX Logo"
            width={1536}
            height={1024}
            priority
            className="h-8 w-auto rounded-lg border border-cyan-500/30 dark:border-[#00e5ff]/30 object-contain shadow-[0_0_15px_-4px_rgba(0,229,255,0.35)] transition-transform duration-200 group-hover:scale-105"
          />
        </Link>

        {/* Desktop Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-1"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-[#00e5ff] hover:bg-slate-900/5 dark:hover:bg-white/5 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <Link
            href="/register"
            className="group relative inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#00e5ff] to-[#b100ff] p-[1px] font-mono text-sm font-semibold shadow-[0_0_22px_-6px_rgba(0,229,255,0.5)] transition-all duration-200 hover:shadow-[0_0_28px_-4px_rgba(177,0,255,0.65)]"
          >
            <span className="inline-flex items-center gap-1.5 rounded-[11px] bg-white dark:bg-[#0a0b10] px-4 py-2 text-slate-900 dark:text-white transition-colors group-hover:bg-transparent group-hover:text-white">
              Register
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl glass-panel text-slate-700 dark:text-slate-200 hover:border-cyan-500/50 dark:hover:border-[#00e5ff]/50 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-t border-slate-200/80 dark:border-white/10 bg-white/95 dark:bg-[#0a0b10]/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 font-mono text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-cyan-500/10 dark:hover:bg-[#00e5ff]/10 hover:text-cyan-700 dark:hover:text-[#00e5ff] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/register"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00e5ff] to-[#b100ff] px-4 py-3 font-mono text-sm font-semibold text-white shadow-[0_0_24px_-6px_rgba(0,229,255,0.6)]"
              >
                Register Now
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
