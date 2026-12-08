import React from "react";
import { Hero } from "@/components/landing/Hero";
import { About } from "@/components/landing/About";
import { Domains } from "@/components/landing/Domains";
import { Timeline } from "@/components/landing/Timeline";
import { Prizes } from "@/components/landing/Prizes";
import { Location } from "@/components/landing/Location";

export default function HomePage() {
  return (
    <div className="relative">
      <Hero />
      <About />
      <Domains />
      <Timeline />
      <Prizes />
      <Location />
    </div>
  );
}
