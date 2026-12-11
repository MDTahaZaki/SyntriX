"use client";

import React, { useMemo } from "react";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import type { Engine, ISourceOptions } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";

const initParticles = async (engine: Engine) => {
  await loadSlim(engine);
};

export function StarBackground() {
  const options: ISourceOptions = useMemo(
    () => ({
      fullScreen: {
        enable: false,
      },
      background: {
        color: {
          value: "transparent",
        },
      },
      fpsLimit: 60,
      detectRetina: true,
      interactivity: {
        detectsOn: "window",
        events: {
          onHover: {
            enable: true,
            mode: "repulse",
          },
          resize: {
            enable: true,
          },
        },
        modes: {
          repulse: {
            distance: 165,
            duration: 0.45,
            factor: 120,
            speed: 1,
          },
        },
      },
      particles: {
        number: {
          value: 95,
          density: {
            enable: true,
          },
        },
        paint: {
          fill: {
            enable: true,
            color: {
              value: ["#f8fafc", "#cbd5e1", "#38bdf8", "#a855f7"],
            },
            opacity: 0.62,
          },
        },
        opacity: {
          value: { min: 0.25, max: 0.7 },
        },
        size: {
          value: { min: 1, max: 2.4 },
        },
        shape: {
          type: "circle",
        },
        links: {
          enable: true,
          distance: 145,
          color: "#94a3b8",
          opacity: 0.22,
          width: 1,
        },
        move: {
          enable: true,
          speed: 0.55,
          direction: "none",
          random: true,
          straight: false,
          outModes: {
            default: "out",
          },
        },
      },
    }),
    []
  );

  return (
    <div
      aria-hidden="true"
      style={{ position: "fixed", inset: 0, zIndex: -1, pointerEvents: "none" }}
      className="overflow-hidden opacity-75 dark:opacity-100"
    >
      <ParticlesProvider init={initParticles}>
        <Particles
          id="tsparticles-constellation"
          className="h-full w-full"
          options={options}
        />
      </ParticlesProvider>
    </div>
  );
}

export default StarBackground;
