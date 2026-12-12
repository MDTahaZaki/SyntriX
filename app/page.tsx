import React from "react";
import { Hero } from "@/components/landing/Hero";
import { About } from "@/components/landing/About";
import { Domains } from "@/components/landing/Domains";
import { Guidelines } from "@/components/landing/Guidelines";
import { SelectionProcess } from "@/components/landing/SelectionProcess";
import { Timeline } from "@/components/landing/Timeline";
import { Prizes } from "@/components/landing/Prizes";
import { Contact } from "@/components/landing/Contact";
import { Location } from "@/components/landing/Location";

export default function HomePage() {
  return (
    <div className="relative">
      <Hero />
      <About />
      <Domains />
      <Guidelines />
      <SelectionProcess />
      <Timeline />
      <Prizes />
      <Contact />
      <Location />
    </div>
  );
}
