import type { SkillItem } from "@/config/portfolio";
import { SkillIcon } from "./SkillIcons";

interface SkillTileProps {
  skill: SkillItem;
}

export function SkillTile({ skill }: SkillTileProps) {
  return (
    <div className="group flex flex-col items-center justify-center gap-2.5 px-3 py-4 rounded-xl border transition-all duration-200 bg-page border-slate-900/8 hover:-translate-y-0.5 hover:border-brand/45 hover:bg-card hover:shadow-md dark:border-slate-200/8">
      <div className="transition-transform duration-200 group-hover:scale-110">
        <SkillIcon id={skill.id} />
      </div>
      <span className="text-[12.5px] font-medium text-center leading-tight text-slate-700 group-hover:text-slate-950 dark:text-slate-300/90 dark:group-hover:text-white">
        {skill.name}
      </span>
    </div>
  );
}
