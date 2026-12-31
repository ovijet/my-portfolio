import type { SkillCategory } from "@/config/portfolio";
import { CategoryIcon } from "./SkillIcons";
import { SkillTile } from "./SkillTile";

interface SkillCategoryCardProps {
  category: SkillCategory;
}

const ACCENT_BADGE: Record<SkillCategory["accent"], string> = {
  teal: "bg-teal-600/12 text-teal-700 border-teal-600/25 dark:bg-[#2dd4bf]/14 dark:text-[#5eead4] dark:border-teal-400/25",
  emerald:
    "bg-emerald-600/12 text-emerald-700 border-emerald-600/25 dark:bg-emerald-400/14 dark:text-emerald-300 dark:border-emerald-400/25",
  sky: "bg-sky-600/12 text-sky-700 border-sky-600/25 dark:bg-sky-400/14 dark:text-sky-300 dark:border-sky-400/25",
  cyan: "bg-cyan-600/12 text-cyan-700 border-cyan-600/25 dark:bg-cyan-400/14 dark:text-cyan-300 dark:border-cyan-400/25",
};

export function SkillCategoryCard({ category }: SkillCategoryCardProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl p-5 sm:p-6 border transition-all duration-300 bg-white border-slate-900/10 shadow-[0_14px_34px_-22px_rgba(15,23,42,0.16)] hover:border-teal-600/35 dark:bg-[#131c2e]/85 dark:border-slate-200/10 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_20px_44px_-26px_rgba(2,6,23,0.85)] dark:hover:border-teal-400/35">
      {/* Subtle decorative corner watermark icon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-3 -right-3 opacity-[0.045] dark:opacity-[0.055] text-teal-700 dark:text-[#2dd4bf]"
      >
        <CategoryIcon id={category.id} className="w-36 h-36" />
      </div>

      {/* Category title row */}
      <div className="relative z-10 flex items-center gap-3 mb-5">
        <span
          className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${ACCENT_BADGE[category.accent]}`}
        >
          <CategoryIcon id={category.id} className="w-[18px] h-[18px]" />
        </span>
        <h3 className="font-display text-[17px] font-bold tracking-[-0.015em] m-0 text-slate-900 dark:text-slate-100">
          {category.title}
        </h3>
      </div>

      {/* 4-column inner skill tiles grid */}
      <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3">
        {category.items.map((skill) => (
          <SkillTile key={skill.id} skill={skill} />
        ))}
      </div>
    </div>
  );
}

