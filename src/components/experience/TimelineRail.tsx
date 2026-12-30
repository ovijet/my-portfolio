"use client";

import { useEffect, useRef } from "react";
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

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    let ticking = false;

    const update = () => {
      ticking = false;
      const mid = window.innerHeight * 0.65;
      const rect = rail.getBoundingClientRect();
      const progress = Math.min(
        Math.max((mid - rect.top) / Math.max(rect.height, 1), 0),
        1
      );
      rail.style.setProperty("--p", progress.toFixed(3));

      rail.querySelectorAll<HTMLElement>(".job-row").forEach((row) => {
        row.classList.toggle("is-on", row.getBoundingClientRect().top < mid);
      });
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
    <div ref={railRef} className="jobs">
      {items.map((entry, idx) => (
        <div key={entry.id} className="job-row">
          <p className="job-when">
            <strong>{entry.start}</strong>
            <span>to {entry.end}</span>
          </p>
          <span className="job-dot" aria-hidden="true" />
          <TimelineCard
            entry={entry}
            defaultOpen={openFirst && idx === 0}
            coursesHeading={coursesHeading}
          />
        </div>
      ))}
    </div>
  );
}

