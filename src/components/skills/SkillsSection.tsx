"use client";

import type { PortfolioData } from "@/config/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SkillCategoryCard } from "./SkillCategoryCard";

interface SkillsSectionProps {
  skills: PortfolioData["skills"];
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  return (
    <section
      id="skills"
      className="relative scroll-mt-[72px] py-[clamp(68px,8vw,96px)] bg-[#edf3f8] dark:bg-[#0f1729] border-y border-slate-900/6 dark:border-slate-200/5"
    >
      <div className="w-full max-w-[1200px] mx-auto px-[clamp(20px,4vw,72px)]">
        <Reveal>
          <p className="inline-block px-3 py-1 mb-2.5 rounded-full text-[13px] font-medium tracking-[0.01em] bg-teal-600/10 text-teal-700 border border-teal-600/25 dark:bg-[#2dd4bf]/10 dark:text-[#5eead4] dark:border-teal-400/25">
            {skills.label}
          </p>
          <h2 className="font-display font-extrabold text-[clamp(32px,4.4vw,56px)] leading-[1.04] tracking-[-0.035em] mb-3 text-slate-900 dark:text-slate-100">
            {skills.heading}
          </h2>
          <p className="text-[15.5px] leading-[1.75] max-w-[640px] m-0 text-slate-600 dark:text-slate-200/75">
            {skills.subtitle}
          </p>
        </Reveal>

        <Reveal className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-9">
          {skills.categories.map((category) => (
            <SkillCategoryCard key={category.id} category={category} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
