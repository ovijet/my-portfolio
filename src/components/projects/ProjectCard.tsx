"use client";

import type { ProjectItem } from "@/config/portfolio";
import { ExternalLinkIcon, SocialIcon } from "@/components/icons/Icons";
import { ProjectPreview } from "./ProjectPreview";

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <li data-card className="group relative flex flex-col snap-start min-w-0">
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open live preview of ${project.title}`}
        className="block no-underline mb-3.5 rounded-2xl overflow-hidden border transition-all duration-300 bg-white border-slate-900/10 shadow-[0_10px_26px_-18px_rgba(15,23,42,0.14)] group-hover:-translate-y-1 group-hover:border-teal-600 group-hover:shadow-[0_20px_40px_-20px_rgba(15,23,42,0.22)] dark:bg-[#131c2e] dark:border-slate-200/10 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] dark:group-hover:border-[#2dd4bf] dark:group-hover:shadow-[0_20px_40px_-20px_rgba(2,6,23,0.85)]"
      >
        <div className="flex items-center gap-2.5 px-3 py-2 border-b border-slate-900/10 dark:border-slate-200/10">
          <span className="flex gap-[5px] shrink-0" aria-hidden="true">
            <i className="w-2 h-2 rounded-full bg-[#ff5f57]" />
            <i className="w-2 h-2 rounded-full bg-[#febc2e]" />
            <i className="w-2 h-2 rounded-full bg-[#28c840]" />
          </span>
          <span className="flex-1 min-w-0 px-2.5 py-0.5 text-[11.5px] leading-[1.6] rounded-full truncate bg-[#f6f9fc] text-slate-500 dark:bg-[#0b111e] dark:text-slate-400">
            {project.urlLabel}
          </span>
        </div>

        <div className="relative aspect-[16/10] overflow-hidden bg-[#080d19]">
          <ProjectPreview
            src={project.image}
            alt={project.title}
            badge={project.metricBadge}
          />
        </div>
      </a>

      <div className="flex-1 flex flex-col">
        <p className="font-display text-[16.5px] leading-[1.3] font-bold m-0 mb-1.5 text-slate-900 dark:text-slate-100">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="no-underline transition-colors group-hover:text-teal-700 dark:group-hover:text-[#5eead4]"
          >
            {project.title}
          </a>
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

        {/* Action links: Live Demo + GitHub */}
        <div className="flex flex-wrap items-center gap-2 pt-4 mt-auto">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold no-underline transition-all duration-200 bg-teal-600 text-white hover:bg-teal-700 dark:bg-[#2dd4bf] dark:text-[#042f2e] dark:hover:bg-[#5eead4] active:scale-95"
          >
            <span>Live Demo</span>
            <ExternalLinkIcon className="w-3.5 h-3.5" />
          </a>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold no-underline border transition-all duration-200 border-slate-900/12 text-slate-700 hover:border-teal-600 hover:text-teal-700 dark:border-slate-200/12 dark:text-slate-300 dark:hover:border-[#2dd4bf] dark:hover:text-[#5eead4] active:scale-95"
          >
            <SocialIcon id="github" className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </li>
  );
}
