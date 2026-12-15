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
    <header className="sticky top-4 z-50 w-full px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex h-14 sm:h-16 items-center justify-between gap-2 rounded-full spatial-pill-dock dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-border-glow px-3.5 sm:px-5">
          {/* Brand Logos */}
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <Link
              href="https://yit.edu.in/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Yenepoya Institute of Technology Website"
              className="flex h-9 sm:h-11 shrink-0 items-center justify-center rounded-xl bg-white px-2 sm:px-2.5 py-1 transition-transform duration-300 hover:scale-[1.03]"
            >
              <Image
                src="/yit logo.png"
                alt="Yenepoya Institute of Technology Logo"
                width={225}
                height={225}
                priority
                className="h-full w-auto object-contain"
              />
            </Link>
            <span
              aria-hidden="true"
              className="h-6 w-px shrink-0 bg-slate-300/80 dark:bg-white/15"
            />
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              aria-label="SYNTRIX Home"
              className="group flex h-9 sm:h-11 shrink-0 items-center justify-center"
            >
              <Image
                src="/logo.png"
                alt="SYNTRIX Logo"
                width={1536}
                height={1024}
                priority
                className="h-9 sm:h-11 w-auto rounded-lg border border-black/10 dark:border-white/15 object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
          </div>

          {/* Desktop Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full px-3.5 py-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-2.5">
            <ThemeToggle />
            <Link
              href="/register"
              className="group inline-flex items-center gap-1.5 rounded-full bg-slate-900 dark:bg-[#F8FAFC] px-4 py-1.5 text-sm font-semibold text-white dark:text-[#06070B] shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_8px_22px_-6px_rgba(56,189,248,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-800 dark:hover:bg-white hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_10px_28px_-6px_rgba(6,182,212,0.42),0_0_20px_-6px_rgba(168,85,247,0.38)]"
            >
              <span>Register</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full spatial-card text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Floating Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2.5 overflow-hidden rounded-[28px] spatial-window dark:bg-[#0a0b10]/90 backdrop-blur-xl neon-border-glow p-3 md:hidden"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-2xl px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 dark:bg-[#F8FAFC] px-4 py-2.5 text-sm font-semibold text-white dark:text-[#06070B] shadow-[0_8px_24px_-6px_rgba(56,189,248,0.28)]"
                >
                  Register Now
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

export default Navbar;
