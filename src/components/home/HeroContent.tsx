"use client";

import { CV_URL, type SiteContent } from "@/config/site";
import { ArrowRightIcon, FileCvIcon } from "@/components/icons/Icons";

interface HeroContentProps {
  content: SiteContent;
  onSelectProjects?: () => void;
}

export function HeroContent({ content, onSelectProjects }: HeroContentProps) {
  return (
    <div className="flex-[1.15]">
      <h1 className="font-display font-extrabold text-[clamp(44px,6.4vw,88px)] leading-none tracking-[-0.045em] mb-5 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-600 dark:from-slate-50 dark:via-slate-100 dark:to-slate-300 bg-clip-text text-transparent animate-[rise_0.9s_ease-out_0.05s_both] motion-reduce:animate-none">
        {content.name} <span className="sr-only">— {content.role}</span>
      </h1>

      <p className="font-sans text-[14.5px] leading-[1.65] max-w-[560px] mb-[18px] text-slate-500 dark:text-slate-300/60 max-md:max-w-none max-md:mx-auto animate-[rise_0.9s_ease-out_0.14s_both] motion-reduce:animate-none">
        <strong className="font-semibold text-teal-700 dark:text-[#5eead4]">
          {content.role}
        </strong>{" "}
        | {content.taglineSuffix}
      </p>

      <p className="text-[clamp(16px,1.4vw,18px)] max-w-[520px] mb-8 text-slate-600 dark:text-slate-200/75 max-md:max-w-none max-md:mx-auto animate-[rise_0.9s_ease-out_0.23s_both] motion-reduce:animate-none">
        {content.description}
      </p>

      <div className="flex flex-wrap gap-3 max-md:justify-center animate-[rise_0.9s_ease-out_0.32s_both] motion-reduce:animate-none">
        <a
          href={CV_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-[26px] py-3 rounded-full text-sm font-semibold no-underline border transition-all duration-200 border-teal-600/40 bg-teal-600/10 text-slate-900 hover:bg-teal-600/15 hover:border-teal-600 dark:border-teal-400/40 dark:bg-[#2dd4bf]/10 dark:text-slate-100 dark:hover:bg-[#2dd4bf]/15 dark:hover:border-[#2dd4bf] active:scale-95"
        >
          <FileCvIcon className="w-4 h-4 shrink-0" />
          <span>{content.ctaCv}</span>
        </a>

        <a
          href="#projects"
          onClick={(e) => {
            e.preventDefault();
            onSelectProjects?.();
          }}
          className="inline-flex items-center justify-center gap-2 px-[26px] py-3 rounded-full text-sm font-semibold no-underline border transition-all duration-200 border-slate-900/12 text-slate-700 hover:text-slate-950 hover:border-teal-600/45 dark:border-slate-200/12 dark:text-slate-300/80 dark:hover:text-slate-50 dark:hover:border-teal-400/45 active:scale-95"
        >
          <span>{content.ctaProjects}</span>
          <ArrowRightIcon className="w-4 h-4 shrink-0" />
        </a>
      </div>
    </div>
  );
}
