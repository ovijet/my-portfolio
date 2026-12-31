import type { FeaturedExperience } from "@/config/portfolio";
import { SkillIcon } from "@/components/skills/SkillIcons";

interface ExperienceDetailsProps {
  experience: FeaturedExperience;
}

export function ExperienceDetails({ experience }: ExperienceDetailsProps) {
  return (
    <div className="lg:border-l lg:border-slate-900/10 dark:lg:border-slate-200/10 lg:pl-10 flex flex-col">
      {/* Journey pill */}
      <div className="mb-5">
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-[0.1em] border bg-teal-600/10 text-teal-700 border-teal-600/25 dark:bg-[#2dd4bf]/10 dark:text-[#5eead4] dark:border-teal-400/25">
          <span className="w-1.5 h-1.5 rounded-full bg-teal-600 dark:bg-[#2dd4bf]" />
          {experience.journeyBadge}
        </span>
      </div>

      {/* Role + Company header */}
      <div className="flex items-start gap-4 pb-6 border-b border-slate-900/10 dark:border-slate-200/10">
        <div
          aria-hidden="true"
          className="w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 bg-teal-600/12 text-teal-700 border-teal-600/25 dark:bg-[#2dd4bf]/12 dark:text-[#5eead4] dark:border-teal-400/25"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.9}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5"
          >
            <rect x="3" y="7" width="18" height="13" rx="2" />
            <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            <path d="M3 12h18" />
          </svg>
        </div>

        <div className="min-w-0">
          <h3 className="font-display text-2xl sm:text-[28px] font-extrabold leading-tight tracking-[-0.025em] m-0 text-slate-900 dark:text-slate-100">
            {experience.role}
          </h3>
          <p className="mt-1 mb-1.5 text-base font-semibold text-teal-700 dark:text-[#5eead4]">
            {experience.company}
          </p>
          <div className="inline-flex items-center gap-1.5 text-[13px] text-slate-500 dark:text-slate-400">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.9}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-3.5 h-3.5 text-teal-600 dark:text-[#2dd4bf]"
              aria-hidden="true"
            >
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M16 3v4M8 3v4M3 11h18" />
            </svg>
            <span>{experience.employmentType}</span>
          </div>
        </div>
      </div>

      {/* Roles & Responsibilities */}
      <div className="mt-6">
        <h4 className="font-display text-[15px] font-bold m-0 mb-3.5 text-slate-900 dark:text-slate-100">
          {experience.responsibilitiesHeading}
        </h4>

        <ul className="grid gap-2.5 list-none p-0 m-0">
          {experience.responsibilities.map((item, idx) => (
            <li
              key={idx}
              className="flex items-center gap-3 px-4 py-3 rounded-xl border text-[14px] leading-snug transition-colors bg-white border-slate-900/10 text-slate-700 hover:border-teal-600/35 dark:bg-[#131c2e]/75 dark:border-slate-200/8 dark:text-slate-200/85 dark:hover:border-teal-400/35"
            >
              <span
                aria-hidden="true"
                className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 bg-teal-600/15 text-teal-700 dark:bg-[#2dd4bf]/15 dark:text-[#5eead4]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-3 h-3"
                >
                  <path d="M5 12l5 5l10 -10" />
                </svg>
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Technologies Used */}
      <div className="mt-7">
        <h4 className="font-display text-[15px] font-bold m-0 mb-3 text-slate-900 dark:text-slate-100">
          {experience.technologiesHeading}
        </h4>

        <div className="flex flex-wrap gap-2">
          {experience.technologies.map((tech) => (
            <span
              key={tech.id}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-[12.5px] font-medium transition-colors bg-white border-slate-900/10 text-slate-700 hover:border-teal-600/40 dark:bg-[#131c2e]/85 dark:border-slate-200/10 dark:text-slate-200 dark:hover:border-teal-400/40"
            >
              <SkillIcon id={tech.id} className="w-4 h-4 shrink-0" />
              <span>{tech.name}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

