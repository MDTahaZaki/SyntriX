"use client";

import React, { useEffect, useRef } from "react";

export function MouseGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;

    let rafId: number | null = null;
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight * 0.35;

    const updatePosition = () => {
      el.style.left = `${targetX}px`;
      el.style.top = `${targetY}px`;
      rafId = null;
    };

    const handleMouseMove = (event: MouseEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updatePosition);
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[-2] overflow-hidden"
    >
      {/* Left / Cybersecurity electric cyan atmospheric backlight */}
      <div className="animate-spatial-drift-a absolute -left-40 top-[8%] h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.12)_0%,rgba(56,189,248,0.04)_45%,transparent_72%)] blur-3xl dark:bg-[radial-gradient(circle,rgba(6,182,212,0.16)_0%,rgba(56,189,248,0.05)_48%,transparent_72%)]" />

      {/* Right / Agentic AI ultraviolet atmospheric backlight */}
      <div className="animate-spatial-drift-b absolute -right-36 top-[22%] h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.11)_0%,rgba(192,132,252,0.035)_45%,transparent_72%)] blur-3xl dark:bg-[radial-gradient(circle,rgba(168,85,247,0.16)_0%,rgba(192,132,252,0.05)_48%,transparent_72%)]" />

      {/* Subtle deep bottom atmospheric horizon blend */}
      <div className="animate-spatial-drift-a absolute -bottom-32 left-1/3 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.06)_0%,rgba(168,85,247,0.05)_42%,transparent_72%)] blur-3xl dark:bg-[radial-gradient(circle,rgba(56,189,248,0.08)_0%,rgba(168,85,247,0.07)_45%,transparent_72%)]" />

      {/* Subtle cursor specular sheen */}
      <div
        ref={glowRef}
        style={{ left: "50%", top: "35%" }}
        className="absolute h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.07)_0%,rgba(56,189,248,0.03)_42%,transparent_72%)] blur-3xl transition-opacity duration-300 dark:bg-[radial-gradient(circle,rgba(248,250,252,0.05)_0%,rgba(56,189,248,0.035)_38%,rgba(168,85,247,0.025)_55%,transparent_75%)]"
      />
    </div>
  );
}

export default MouseGlow;
