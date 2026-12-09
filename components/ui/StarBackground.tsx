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
            distance: 130,
            duration: 0.4,
            factor: 100,
            speed: 0.8,
          },
        },
      },
      particles: {
        number: {
          value: 70,
          density: {
            enable: true,
          },
        },
        paint: {
          fill: {
            enable: true,
            color: {
              value: ["#00e5ff", "#b100ff", "#94a3b8"],
            },
            opacity: 0.55,
          },
        },
        opacity: {
          value: { min: 0.2, max: 0.55 },
        },
        size: {
          value: { min: 1, max: 2.3 },
        },
        shape: {
          type: "circle",
        },
        links: {
          enable: true,
          distance: 140,
          color: "#00e5ff",
          opacity: 0.18,
          width: 1,
        },
        move: {
          enable: true,
          speed: 0.65,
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
      className="pointer-events-none fixed inset-0 z-[-1] overflow-hidden"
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
