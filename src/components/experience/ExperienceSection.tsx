"use client";

import type { PortfolioData } from "@/config/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { ExperienceVisualCard } from "./ExperienceVisualCard";
import { ExperienceDetails } from "./ExperienceDetails";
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
        {/* Centered Career Journey / Work Experience Header */}
        <Reveal className="text-center max-w-[640px] mx-auto">
          <p className="inline-flex items-center gap-1.5 px-3 py-1 mb-2.5 rounded-full text-[13px] font-medium tracking-[0.01em] bg-teal-600/10 text-teal-700 border border-teal-600/25 dark:bg-[#2dd4bf]/10 dark:text-[#5eead4] dark:border-teal-400/25">
            {experience.label}
          </p>
          <h2 className="font-display font-extrabold text-[clamp(32px,4.4vw,56px)] leading-[1.06] tracking-[-0.035em] mb-3 text-slate-900 dark:text-slate-100">
            {experience.headingPrefix}{" "}
            <span className="bg-gradient-to-r from-teal-600 to-sky-600 dark:from-[#2dd4bf] dark:to-[#38bdf8] bg-clip-text text-transparent">
              {experience.headingHighlight}
            </span>
          </h2>
          <div
            aria-hidden="true"
            className="w-16 h-1 mx-auto mb-3.5 rounded-full bg-gradient-to-r from-teal-600 to-sky-600 dark:from-[#2dd4bf] dark:to-[#38bdf8]"
          />
          <p className="text-[15.5px] leading-[1.7] m-0 text-slate-600 dark:text-slate-200/75">
            {experience.subtitle}
          </p>
        </Reveal>

        {/* 2-Column Work Experience Showcase */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-[0.92fr_1.15fr] gap-8 lg:gap-12 items-center mt-12">
          <ExperienceVisualCard experience={experience.featured} />
          <ExperienceDetails experience={experience.featured} />
        </Reveal>

        {/* Education Timeline below */}
        <Reveal className="mt-[clamp(72px,9vw,112px)]">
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
