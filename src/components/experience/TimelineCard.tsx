"use client";

import type { TimelineEntry } from "@/config/portfolio";

interface TimelineCardProps {
  entry: TimelineEntry;
  defaultOpen?: boolean;
  coursesHeading?: string;
}

export function TimelineCard({
  entry,
  defaultOpen = false,
  coursesHeading,
}: TimelineCardProps) {
  if (entry.plain) {
    return (
      <div className="rounded-[20px] border bg-white border-slate-900/10 shadow-[0_10px_26px_-18px_rgba(15,23,42,0.14)] dark:bg-[#131c2e] dark:border-slate-200/10 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
        <div className="px-[22px] py-[18px]">
          <span className="block font-display text-[19px] leading-[1.25] font-semibold tracking-[-0.02em] text-slate-900 dark:text-slate-100">
            {entry.title}
            <small className="block mt-[3px] font-sans text-[14.5px] font-normal tracking-normal text-slate-600 dark:text-slate-300/75">
              {entry.org}
            </small>
          </span>
        </div>
      </div>
    );
  }

  return (
    <details
      open={defaultOpen}
      className="group rounded-[20px] border transition-all duration-300 bg-white border-slate-900/10 shadow-[0_10px_26px_-18px_rgba(15,23,42,0.14)] hover:border-teal-600/40 open:bg-gradient-to-b open:from-teal-600/[0.06] open:to-white dark:bg-[#131c2e] dark:border-slate-200/10 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] dark:hover:border-teal-400/40 dark:open:from-[#2dd4bf]/[0.07] dark:open:to-[#131c2e]"
    >
      <summary className="grid grid-cols-[minmax(0,1fr)_28px] gap-4 items-center px-[22px] py-[18px] list-none cursor-pointer">
        <span className="font-display text-[19px] leading-[1.25] font-semibold tracking-[-0.02em] text-slate-900 dark:text-slate-100">
          {entry.title}
          <small className="block mt-[3px] font-sans text-[14.5px] font-normal tracking-normal text-slate-600 dark:text-slate-300/75">
            {entry.org}
          </small>
        </span>

        <span
          aria-hidden="true"
          className="relative w-7 h-7 rounded-full bg-slate-200 group-hover:bg-slate-300 group-open:rotate-180 group-open:bg-teal-600 dark:bg-[#2a3752] dark:group-hover:bg-slate-500/40 dark:group-open:bg-[#2dd4bf] transition-all duration-300 before:content-[''] before:absolute before:left-1/2 before:top-[46%] before:w-[7px] before:h-[7px] before:border-r-2 before:border-b-2 before:border-slate-800 group-open:before:border-white dark:before:border-slate-100 dark:group-open:before:border-[#042f2e] before:-translate-x-1/2 before:-translate-y-1/2 before:rotate-45"
        />
      </summary>

      <div className="px-[22px] pb-[22px] pt-0.5 text-[14.5px] leading-[1.62] text-slate-600 dark:text-slate-300/75">
        {entry.summary && <p className="mt-0 mb-3">{entry.summary}</p>}

        {entry.bullets && entry.bullets.length > 0 && (
          <ul className="grid gap-2 max-w-[66ch] list-none p-0 m-0">
            {entry.bullets.map((bullet, idx) => (
              <li
                key={idx}
                className="relative pl-[18px] before:content-[''] before:absolute before:left-[2px] before:top-[0.68em] before:w-1.5 before:h-1.5 before:rounded-full before:bg-teal-600 dark:before:bg-[#2dd4bf]"
              >
                {bullet}
              </li>
            ))}
          </ul>
        )}

        {entry.courses && entry.courses.length > 0 && (
          <>
            {coursesHeading && (
              <h3 className="mt-4 mb-2 font-sans text-[13px] font-semibold tracking-[0.02em] text-slate-500 dark:text-slate-400">
                {coursesHeading}
              </h3>
            )}
            <ul className="flex flex-wrap gap-1.5 list-none p-0 m-0">
              {entry.courses.map((course) => (
                <li
                  key={course}
                  className="px-3 py-1 rounded-full text-[13px] leading-[1.4] bg-[#f6f9fc] border border-slate-900/10 text-slate-700 dark:bg-[#0b111e] dark:border-slate-200/10 dark:text-slate-300"
                >
                  {course}
                </li>
              ))}
            </ul>
          </>
        )}

        {entry.highlightTitle && (
          <>
            <h3 className="mt-4 mb-2 font-sans text-[13px] font-semibold tracking-[0.02em] text-slate-500 dark:text-slate-400">
              {entry.highlightTitle}
            </h3>
            {entry.highlightBody && (
              <p className="m-0 font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                {entry.highlightBody}
              </p>
            )}
          </>
        )}
      </div>
    </details>
  );
}
