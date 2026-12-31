import type { SkillCategory } from "@/config/portfolio";
import { CategoryIcon } from "./SkillIcons";
import { SkillTile } from "./SkillTile";

interface SkillCategoryCardProps {
  category: SkillCategory;
}

export function SkillCategoryCard({ category }: SkillCategoryCardProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl p-5 sm:p-6 border transition-all duration-300 bg-card border-slate-900/10 shadow-md hover:border-brand/40 dark:border-slate-200/10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-3 -right-3 opacity-[0.05] text-brand"
      >
        <CategoryIcon id={category.id} className="w-36 h-36" />
      </div>

      <div className="relative z-10 flex items-center gap-3 mb-5">
        <span className="w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 bg-brand/12 text-brand-strong border-brand/25">
          <CategoryIcon id={category.id} className="w-[18px] h-[18px]" />
        </span>
        <h3 className="font-display text-[17px] font-bold tracking-[-0.015em] m-0 text-slate-900 dark:text-slate-100">
          {category.title}
        </h3>
      </div>

      <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3">
        {category.items.map((skill) => (
          <SkillTile key={skill.id} skill={skill} />
        ))}
      </div>
    </div>
  );
}
