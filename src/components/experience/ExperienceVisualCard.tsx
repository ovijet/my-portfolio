import Image from "next/image";
import type { FeaturedExperience } from "@/config/portfolio";

interface ExperienceVisualCardProps {
  experience: FeaturedExperience;
}

export function ExperienceVisualCard({
  experience,
}: ExperienceVisualCardProps) {
  return (
    <div className="relative overflow-hidden rounded-3xl p-6 sm:p-8 border transition-all duration-300 bg-card border-slate-900/10 shadow-lg dark:border-slate-200/10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[58%] w-[300px] h-[300px] sm:w-[360px] sm:h-[360px] rounded-full border border-dashed border-brand/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-10 w-56 h-56 rounded-full"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--brand) 16%, transparent), transparent 70%)",
        }}
      />

      <div className="relative z-10 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
        <span className="w-1.5 h-1.5 rounded-full bg-brand" />
        <span>{experience.cardBadge}</span>
      </div>

      <div className="relative z-10 my-5 flex justify-center">
        <div className="relative w-full max-w-[320px] aspect-square rounded-2xl overflow-hidden border border-brand/20 shadow-lg bg-[#0f172a]">
          <Image
            src="/images/experience-dev.jpg"
            alt={`${experience.role} at ${experience.company}`}
            width={480}
            height={480}
            draggable={false}
            className="w-full h-full object-cover select-none"
          />
        </div>
      </div>

      <div className="relative z-10 rounded-2xl px-5 py-4 border flex items-center justify-center gap-4 bg-page border-slate-900/10 dark:border-slate-200/10">
        <span className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] bg-gradient-to-r from-brand to-brand-2 bg-clip-text text-transparent">
          {experience.highlightValue}
        </span>
        <div
          className="h-8 w-px bg-slate-900/10 dark:bg-slate-200/10"
          aria-hidden="true"
        />
        <div className="text-left">
          <div className="font-display text-sm sm:text-[15px] font-bold leading-tight text-slate-900 dark:text-slate-100">
            {experience.highlightTitle}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {experience.highlightSubtitle}
          </div>
        </div>
      </div>

      <p className="relative z-10 mt-5 mb-0 text-center text-[10.5px] font-medium uppercase tracking-[0.26em] text-slate-400 dark:text-slate-500">
        {experience.motto}
      </p>
    </div>
  );
}
