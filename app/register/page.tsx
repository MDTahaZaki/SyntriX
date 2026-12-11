import React from "react";
import { RegistrationFlow } from "@/components/registration/RegistrationFlow";

export default function RegisterPage() {
  return (
    <section className="relative min-h-[calc(100vh-12rem)] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="relative">
        <RegistrationFlow />
      </div>
    </section>
  );
}
