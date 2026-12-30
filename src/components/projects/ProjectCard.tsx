"use client";

import type { ProjectItem } from "@/config/portfolio";
import { ProjectPreview } from "./ProjectPreview";

interface ProjectCardProps {
  project: ProjectItem;
  onJumpToBlog?: () => void;
}

export function ProjectCard({ project, onJumpToBlog }: ProjectCardProps) {
  return (
    <li data-card className="group relative flex flex-col snap-start min-w-0">
      <div className="mb-3.5 rounded-2xl overflow-hidden border transition-all duration-300 bg-white border-slate-900/10 shadow-[0_10px_26px_-18px_rgba(15,23,42,0.14)] group-hover:-translate-y-1 group-hover:border-teal-600 group-hover:shadow-[0_20px_40px_-20px_rgba(15,23,42,0.22)] dark:bg-[#131c2e] dark:border-slate-200/10 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] dark:group-hover:border-[#2dd4bf] dark:group-hover:shadow-[0_20px_40px_-20px_rgba(2,6,23,0.85)]">
        <div className="flex items-center gap-2.5 px-3 py-2 border-b border-slate-900/10 dark:border-slate-200/10">
          <span className="flex gap-[5px] shrink-0" aria-hidden="true">
            <i className="w-2 h-2 rounded-full bg-slate-300 dark:bg-[#2a3752]" />
            <i className="w-2 h-2 rounded-full bg-slate-300 dark:bg-[#2a3752]" />
            <i className="w-2 h-2 rounded-full bg-slate-300 dark:bg-[#2a3752]" />
          </span>
          <span className="flex-1 min-w-0 px-2.5 py-0.5 text-[11.5px] leading-[1.6] rounded-full truncate bg-[#f6f9fc] text-slate-500 dark:bg-[#0b111e] dark:text-slate-400">
            {project.urlLabel}
          </span>
        </div>

        <div className="relative aspect-[16/10] overflow-hidden bg-[#080d19]">
          <ProjectPreview
            variant={project.previewVariant}
            badge={project.metricBadge}
          />
        </div>
      </div>

      <div>
        <p className="font-display text-[16.5px] leading-[1.3] font-bold m-0 mb-1.5 text-slate-900 dark:text-slate-100">
          {project.href ? (
            <a
              href={project.href}
              onClick={(e) => {
                if (project.href === "#blog" && onJumpToBlog) {
                  e.preventDefault();
                  onJumpToBlog();
                }
              }}
              className="no-underline transition-colors group-hover:text-teal-700 dark:group-hover:text-[#5eead4]"
            >
              {project.title}
            </a>
          ) : (
            project.title
          )}
        </p>

        <p className="m-0 text-[13.5px] leading-[1.55] text-slate-600 dark:text-slate-300/75">
          {project.description}
        </p>

        <ul className="flex flex-wrap gap-1.5 pt-3.5 list-none m-0 p-0">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="px-2.5 py-0.5 text-xs rounded-full whitespace-nowrap bg-white border border-slate-900/10 text-slate-700 dark:bg-[#131c2e] dark:border-slate-200/8 dark:text-slate-300/80"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
