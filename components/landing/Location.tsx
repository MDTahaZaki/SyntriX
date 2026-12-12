"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";

const EASE_SPRING = [0.22, 1, 0.36, 1] as const;

const MAPS_DIRECT_LINK = "https://maps.app.goo.gl/8GekezWTXwMaxFk59?g_st=ac";
const MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=Yenepoya%20Institute%20of%20Technology%2C%20Moodbidri&t=&z=15&ie=UTF8&iwloc=&output=embed";

export function Location() {
  return (
    <section
      id="location"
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
              Venue &amp; Coordinates
            </span>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC] sm:text-4xl">
              Yenepoya Institute of Technology
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-[#94A3B8]">
              Moodbidri, Karnataka — navigate directly to the SYNTRIX hackathon
              arena.
            </p>
          </div>

          <div className="mt-9 rounded-[24px] spatial-card dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-hover-glow p-2.5 sm:p-3.5">
            <div className="overflow-hidden rounded-[18px] border border-black/10 dark:border-white/10">
              <iframe
                title="Yenepoya Institute of Technology, Moodbidri Location Map"
                src={MAPS_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-[320px] w-full border-0 sm:h-[420px]"
              />
            </div>

            <div className="mt-3 flex flex-col items-center justify-between gap-4 px-2 py-1.5 sm:flex-row">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200">
                <MapPin className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-300" />
                <span>
                  Yenepoya Institute of Technology, Moodbidri, Karnataka
                </span>
              </div>

              <a
                href={MAPS_DIRECT_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-1.5 rounded-full bg-slate-900 dark:bg-[#F8FAFC] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white dark:text-[#090A0F] shadow-[inset_0_1px_0_rgba(255,255,255,0.65),0_10px_24px_-8px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-800 dark:hover:bg-white"
              >
                <span>Get Directions</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Location;
