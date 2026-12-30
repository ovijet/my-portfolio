"use client";

import type { PortfolioData } from "@/config/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { TimelineRail } from "./TimelineRail";

interface ExperienceSectionProps {
  experience: PortfolioData["experience"];
  education: PortfolioData["education"];
}

export function ExperienceSection({
  experience,
  education,
}: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="scroll-mt-[72px] py-[clamp(68px,8vw,96px)]"
    >
      <div className="w-full max-w-[1200px] mx-auto px-[clamp(20px,4vw,72px)]">
        <Reveal>
          <p className="inline-block px-3 py-1 mb-2.5 rounded-full text-[13px] font-medium tracking-[0.01em] bg-teal-600/10 text-teal-700 border border-teal-600/25 dark:bg-[#2dd4bf]/10 dark:text-[#5eead4] dark:border-teal-400/25">
            {experience.label}
          </p>
          <h2 className="font-display font-extrabold text-[clamp(32px,4.4vw,56px)] leading-[1.04] tracking-[-0.035em] mb-3.5 text-slate-900 dark:text-slate-100">
            {experience.heading}
          </h2>
        </Reveal>

        <TimelineRail items={experience.items} openFirst />

        <Reveal className="mt-[clamp(68px,8vw,108px)]">
          <p className="inline-block px-3 py-1 mb-2.5 rounded-full text-[13px] font-medium tracking-[0.01em] bg-teal-600/10 text-teal-700 border border-teal-600/25 dark:bg-[#2dd4bf]/10 dark:text-[#5eead4] dark:border-teal-400/25">
            {education.label}
          </p>
          <h2 className="font-display font-extrabold text-[clamp(32px,4.4vw,56px)] leading-[1.04] tracking-[-0.035em] mb-3.5 text-slate-900 dark:text-slate-100">
            {education.heading}
          </h2>
        </Reveal>

        <TimelineRail
          items={education.items}
          coursesHeading={education.coursesHeading}
        />
      </div>
    </section>
  );
}
