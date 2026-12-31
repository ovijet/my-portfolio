"use client";

import { useMemo, useState } from "react";
import type { GitHubContributionDay } from "@/app/api/github/route";

interface GitHubHeatmapProps {
  contributions: GitHubContributionDay[];
  total: number;
  loading: boolean;
  locale: "en" | "bn";
}

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const LEVEL_STYLES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-slate-200/80 dark:bg-[#1c2433]",
  1: "bg-[#9be9a8] dark:bg-[#0e4429]",
  2: "bg-[#40c463] dark:bg-[#006d32]",
  3: "bg-[#30a14e] dark:bg-[#26a641]",
  4: "bg-[#216e39] dark:bg-[#39d353]",
};

function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

export function GitHubHeatmap({
  contributions,
  total,
  loading,
  locale,
}: GitHubHeatmapProps) {
  const [hovered, setHovered] = useState<GitHubContributionDay | null>(null);

  const { weeks, monthLabels, yearLabel } = useMemo(() => {
    if (contributions.length === 0) {
      return {
        weeks: [] as Array<Array<GitHubContributionDay | null>>,
        monthLabels: [] as Array<{ col: number; label: string }>,
        yearLabel: "2026",
      };
    }

    const sorted = [...contributions].sort((a, b) =>
      a.date.localeCompare(b.date)
    );
    const firstDate = new Date(`${sorted[0].date}T00:00:00`);
    const leadingBlanks = Number.isNaN(firstDate.getTime())
      ? 0
      : firstDate.getDay();

    const padded: Array<GitHubContributionDay | null> = [
      ...Array.from({ length: leadingBlanks }, () => null),
      ...sorted,
    ];

    const cols: Array<Array<GitHubContributionDay | null>> = [];
    for (let i = 0; i < padded.length; i += 7) {
      const slice = padded.slice(i, i + 7);
      while (slice.length < 7) slice.push(null);
      cols.push(slice);
    }

    const labels: Array<{ col: number; label: string }> = [];
    let lastMonth = -1;

    cols.forEach((week, colIndex) => {
      const firstReal = week.find((d) => d !== null);
      if (!firstReal) return;
      const monthIdx = Number(firstReal.date.split("-")[1]) - 1;
      if (monthIdx !== lastMonth) {
        // Avoid crowded label at col 0 if a new month starts right after
        if (labels.length === 0 || colIndex - labels[labels.length - 1].col >= 3) {
          labels.push({ col: colIndex, label: MONTHS[monthIdx] ?? "" });
        }
        lastMonth = monthIdx;
      }
    });

    const latestYear = sorted[sorted.length - 1]?.date.slice(0, 4) || "2026";
    return { weeks: cols, monthLabels: labels, yearLabel: latestYear };
  }, [contributions]);

  if (loading && weeks.length === 0) {
    return (
      <div className="py-6">
        <div className="grid grid-flow-col auto-cols-[13px] gap-[4px] overflow-hidden opacity-50 animate-pulse">
          {Array.from({ length: 52 }).map((_, col) => (
            <div key={col} className="grid grid-rows-7 gap-[4px]">
              {Array.from({ length: 7 }).map((__, row) => (
                <span
                  key={row}
                  className="w-[13px] h-[13px] rounded-[3px] bg-slate-200 dark:bg-[#1c2433]"
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="overflow-x-auto pb-2 [scrollbar-width:thin]">
        <div className="inline-block min-w-max mx-auto">
          {/* Month headers */}
          <div
            className="relative h-5 mb-2 text-[12px] font-medium text-slate-600 dark:text-slate-300/80"
            style={{ width: `${weeks.length * 17}px` }}
          >
            {monthLabels.map((m) => (
              <span
                key={`${m.col}-${m.label}`}
                className="absolute top-0 whitespace-nowrap"
                style={{ left: `${m.col * 17}px` }}
              >
                {m.label}
              </span>
            ))}
          </div>

          {/* 7-row × ~53-col heatmap */}
          <div
            className="flex gap-[4px]"
            onMouseLeave={() => setHovered(null)}
          >
            {weeks.map((week, colIdx) => (
              <div key={colIdx} className="flex flex-col gap-[4px]">
                {week.map((day, rowIdx) => {
                  if (!day) {
                    return (
                      <span
                        key={rowIdx}
                        className="w-[13px] h-[13px] rounded-[3px] bg-transparent"
                      />
                    );
                  }

                  return (
                    <button
                      key={day.date}
                      type="button"
                      onMouseEnter={() => setHovered(day)}
                      onFocus={() => setHovered(day)}
                      aria-label={`${day.count} contributions on ${formatDate(day.date)}`}
                      className={`w-[13px] h-[13px] rounded-[3px] p-0 border-0 cursor-pointer transition-transform duration-150 hover:scale-125 hover:ring-1 hover:ring-teal-500 dark:hover:ring-[#5eead4] ${
                        LEVEL_STYLES[day.level]
                      }`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer stats + hover detail + Less/More legend */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[13px] text-slate-600 dark:text-slate-300/80">
        <p className="m-0 font-medium tabular-nums">
          {hovered ? (
            <span>
              <strong className="text-teal-700 dark:text-[#5eead4]">
                {hovered.count}{" "}
                {hovered.count === 1 ? "contribution" : "contributions"}
              </strong>{" "}
              on {formatDate(hovered.date)}
            </span>
          ) : locale === "en" ? (
            <span>
              <strong className="text-slate-900 dark:text-slate-100">
                {total.toLocaleString()}
              </strong>{" "}
              activities in {yearLabel}
            </span>
          ) : (
            <span>
              {yearLabel} সালে মোট{" "}
              <strong className="text-slate-900 dark:text-slate-100">
                {total.toLocaleString()}
              </strong>{" "}
              কন্ট্রিবিউশন
            </span>
          )}
        </p>

        <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
          <span>{locale === "en" ? "Less" : "কম"}</span>
          {([0, 1, 2, 3, 4] as const).map((level) => (
            <span
              key={level}
              className={`w-[12px] h-[12px] rounded-[3px] ${LEVEL_STYLES[level]}`}
            />
          ))}
          <span>{locale === "en" ? "More" : "বেশি"}</span>
        </div>
      </div>
    </div>
  );
}

