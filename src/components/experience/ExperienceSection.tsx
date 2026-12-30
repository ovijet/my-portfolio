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
    <section className="experience" id="experience">
      <div className="wrapper">
        <Reveal>
          <p className="section-label">{experience.label}</p>
          <h2 className="section-heading">{experience.heading}</h2>
        </Reveal>

        <TimelineRail items={experience.items} openFirst />

        <Reveal className="timeline-divider">
          <p className="section-label">{education.label}</p>
          <h2 className="section-heading">{education.heading}</h2>
        </Reveal>

        <TimelineRail
          items={education.items}
          coursesHeading={education.coursesHeading}
        />
      </div>
    </section>
  );
}

