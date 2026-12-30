"use client";

import { useEffect, useRef, useState } from "react";
import type { TimelineEntry } from "@/config/portfolio";
import { TimelineCard } from "./TimelineCard";

interface TimelineRailProps {
  items: TimelineEntry[];
  coursesHeading?: string;
  openFirst?: boolean;
}

export function TimelineRail({
  items,
  coursesHeading,
  openFirst = false,
}: TimelineRailProps) {
  const railRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [activeRows, setActiveRows] = useState<boolean[]>(() =>
    items.map((_, i) => i === 0)
  );

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    let ticking = false;

    const update = () => {
      ticking = false;
      const mid = window.innerHeight * 0.65;
      const rect = rail.getBoundingClientRect();
      const nextProgress = Math.min(
        Math.max((mid - rect.top) / Math.max(rect.height, 1), 0),
        1
      );
      setProgress(nextProgress);

      const rows = Array.from(rail.querySelectorAll<HTMLElement>("[data-row]"));
      setActiveRows(rows.map((row) => row.getBoundingClientRect().top < mid));
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  return (
    <div ref={railRef} className="relative grid gap-3.5 max-w-[1000px] mt-9">
      {/* Background rail track */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-[169px] max-md:left-[6px] top-[26px] bottom-[26px] w-[2px] rounded-full bg-slate-300 dark:bg-[#2a3752]"
      />
      {/* Active scroll-filled gradient rail */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-[169px] max-md:left-[6px] top-[26px] w-[2px] rounded-full bg-gradient-to-b from-teal-600 to-sky-600 dark:from-[#2dd4bf] dark:to-[#38bdf8]"
        style={{ height: `calc((100% - 52px) * ${progress.toFixed(3)})` }}
      />

      {items.map((entry, idx) => {
        const isOn = activeRows[idx] ?? false;
        return (
          <div
            key={entry.id}
            data-row
            className="grid grid-cols-[156px_28px_minmax(0,1fr)] gap-x-5 items-start max-md:grid-cols-[28px_minmax(0,1fr)] max-md:gap-x-3"
          >
            <p className="pt-[18px] m-0 text-right leading-[1.25] max-md:col-start-2 max-md:pt-0 max-md:pb-2 max-md:text-left">
              <strong className="block font-display text-xl font-semibold tracking-[-0.02em] text-slate-900 dark:text-slate-100 max-md:inline max-md:text-lg">
                {entry.start}
              </strong>
              <span className="block mt-[3px] text-[13.5px] text-slate-500 dark:text-slate-400 max-md:inline max-md:ml-1.5">
                to {entry.end}
              </span>
            </p>

            <span
              aria-hidden="true"
              className={`relative z-[1] w-3.5 h-3.5 mt-6 ml-[7px] max-md:col-start-1 max-md:row-start-1 max-md:row-span-2 max-md:mt-1 max-md:ml-0 rounded-full ring-[5px] ring-[#f6f9fc] dark:ring-[#0b111e] transition-all duration-300 ${
                isOn
                  ? "bg-teal-600 dark:bg-[#2dd4bf] scale-125 shadow-[0_0_14px_rgba(13,148,136,0.5)] dark:shadow-[0_0_14px_rgba(45,212,191,0.55)]"
                  : "bg-slate-300 dark:bg-[#2a3752]"
              }`}
            />

            <div className="max-md:col-start-2">
              <TimelineCard
                entry={entry}
                defaultOpen={openFirst && idx === 0}
                coursesHeading={coursesHeading}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
