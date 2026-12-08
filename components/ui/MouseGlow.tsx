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
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div
        ref={glowRef}
        style={{ left: "50%", top: "35%" }}
        className="absolute h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,229,255,0.16)_0%,rgba(177,0,255,0.11)_45%,transparent_72%)] dark:bg-[radial-gradient(circle,rgba(0,229,255,0.14)_0%,rgba(177,0,255,0.1)_45%,transparent_72%)] blur-3xl transition-opacity duration-300"
      />
    </div>
  );
}

export default MouseGlow;
