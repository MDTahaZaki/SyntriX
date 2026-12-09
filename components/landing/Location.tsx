"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const MAPS_DIRECT_LINK = "https://maps.app.goo.gl/8GekezWTXwMaxFk59?g_st=ac";
const MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=Yenepoya%20Institute%20of%20Technology%2C%20Moodbidri&t=&z=15&ie=UTF8&iwloc=&output=embed";

export function Location() {
  return (
    <section id="location" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-block font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-700 dark:text-[#00e5ff]">
            {"// 07. VENUE & COORDINATES"}
          </span>
          <h2 className="mt-3 font-mono text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Yenepoya Institute of Technology
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-300">
            Moodbidri, Karnataka — navigate directly to the SYNTRIX hackathon
            arena.
          </p>
        </motion.div>

        {/* Glowing Glassmorphic Map Container */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="mt-10 rounded-3xl bg-gradient-to-r from-[#00e5ff]/60 via-[#6e6bff]/50 to-[#b100ff]/60 p-[1.5px] shadow-[0_0_45px_-10px_rgba(0,229,255,0.4)]"
        >
          <div className="overflow-hidden rounded-[22px] glass-panel-elevated p-2 sm:p-3">
            <div className="overflow-hidden rounded-2xl border border-slate-200/70 dark:border-white/10">
              <iframe
                title="Yenepoya Institute of Technology, Moodbidri Location Map"
                src={MAPS_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-[320px] w-full border-0 sm:h-[420px]"
              />
            </div>

            <div className="mt-3 flex flex-col items-center justify-between gap-4 px-2 py-2 sm:flex-row">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                <MapPin className="h-4 w-4 shrink-0 text-cyan-600 dark:text-[#00e5ff]" />
                <span className="font-mono">
                  Yenepoya Institute of Technology, Moodbidri
                </span>
              </div>

              <a
                href={MAPS_DIRECT_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00e5ff] to-[#b100ff] px-5 py-2.5 font-mono text-xs sm:text-sm font-semibold text-white shadow-[0_0_24px_-6px_rgba(0,229,255,0.55)] transition-transform duration-200 hover:scale-[1.02]"
              >
                Get Directions ↗
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Location;
