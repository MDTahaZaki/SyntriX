import React from "react";
import { RegistrationFlow } from "@/components/registration/RegistrationFlow";

export default function RegisterPage() {
  return (
    <section className="relative min-h-[calc(100vh-14rem)] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Background ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00e5ff]/12 blur-3xl" />
        <div className="absolute left-1/3 top-1/2 h-64 w-64 rounded-full bg-[#b100ff]/12 blur-3xl" />
      </div>

      <div className="relative">
        <RegistrationFlow />
      </div>
    </section>
  );
}
