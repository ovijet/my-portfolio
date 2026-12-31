"use client";

import { useCallback, useEffect, useState } from "react";
import type { GitHubActivityResponse } from "@/app/api/github/route";
import type { Locale } from "@/config/site";
import { SocialIcon } from "@/components/icons/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { GitHubHeatmap } from "./GitHubHeatmap";

interface GitHubActivitySectionProps {
  locale: Locale;
}

function formatUpdatedTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(new Date(iso));
  } catch {
    return "";
  }
}

export function GitHubActivitySection({ locale }: GitHubActivitySectionProps) {
  const [data, setData] = useState<GitHubActivityResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      const res = await fetch("/api/github", { cache: "no-store" });
      if (res.ok) {
        const json = (await res.json()) as GitHubActivityResponse;
        setData(json);
      }
    } catch {
      // Keep previous data on transient error
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    fetch("/api/github", { cache: "no-store" })
      .then((res) => (res.ok ? (res.json() as Promise<GitHubActivityResponse>) : null))
      .then((json) => {
        if (active && json) setData(json);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const updatedLabel = data?.updatedAt
    ? formatUpdatedTime(data.updatedAt)
    : "";

  return (
    <section
      id="github"
      className="relative scroll-mt-[72px] py-[clamp(56px,7vw,84px)]"
    >
      <div className="w-full max-w-[1200px] mx-auto px-[clamp(20px,4vw,72px)]">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl p-5 sm:p-8 border transition-colors bg-white border-slate-900/10 shadow-[0_20px_50px_-24px_rgba(15,23,42,0.16)] dark:bg-[#0d1424] dark:border-slate-200/10 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_28px_60px_-28px_rgba(2,6,23,0.9)]">
            {/* Subtle cyan-teal top-right ambient glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-16 w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(13,148,136,0.1),transparent_70%)] dark:bg-[radial-gradient(circle,rgba(45,212,191,0.15),transparent_70%)]"
            />

            {/* Browser Header Bar */}
            <div className="relative z-10 flex flex-wrap items-center gap-3 sm:gap-4">
              {/* macOS traffic light dots */}
              <div className="flex items-center gap-2 shrink-0" aria-hidden="true">
                <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <span className="w-3 h-3 rounded-full bg-[#28c840]" />
              </div>

              {/* Address pill */}
              <div className="flex-1 min-w-[170px] px-4 py-2 rounded-full border text-xs sm:text-[13.5px] font-mono truncate bg-[#f6f9fc] border-slate-900/10 text-slate-600 dark:bg-[#080d19]/80 dark:border-slate-200/10 dark:text-slate-400">
                github.com/ovijet
              </div>

              {/* Refresh button */}
              <button
                type="button"
                onClick={handleRefresh}
                disabled={refreshing}
                aria-label="Refresh live GitHub activity"
                title="Refresh live activity"
                className="w-9 h-9 rounded-full border inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors bg-[#f6f9fc] border-slate-900/10 text-slate-600 hover:border-teal-600 hover:text-teal-700 dark:bg-[#131c2e] dark:border-slate-200/12 dark:text-slate-300 dark:hover:border-[#2dd4bf] dark:hover:text-[#5eead4] disabled:opacity-60"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`}
                  aria-hidden="true"
                >
                  <path d="M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4" />
                  <path d="M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4" />
                </svg>
              </button>

              {/* View Profile CTA */}
              <a
                href="https://github.com/ovijet"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-semibold no-underline shrink-0 transition-all duration-200 bg-teal-600 text-white hover:bg-teal-700 shadow-[0_8px_22px_-8px_rgba(13,148,136,0.55)] dark:bg-[#2dd4bf] dark:text-[#042f2e] dark:hover:bg-[#5eead4] dark:shadow-[0_8px_22px_-8px_rgba(45,212,191,0.55)] active:scale-95"
              >
                <SocialIcon id="github" className="w-4 h-4" />
                <span>{locale === "en" ? "View Profile" : "প্রোফাইল দেখুন"}</span>
              </a>
            </div>

            {/* Live indicator */}
            <div className="relative z-10 mt-4 mb-6 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>
                {refreshing
                  ? locale === "en"
                    ? "Syncing live data..."
                    : "লাইভ ডাটা সিঙ্ক হচ্ছে..."
                  : updatedLabel
                    ? `Live · Updated ${updatedLabel}`
                    : "Live GitHub Activity"}
              </span>
            </div>

            {/* Heatmap Grid */}
            <div className="relative z-10 flex justify-center">
              <GitHubHeatmap
                contributions={data?.contributions ?? []}
                total={data?.total ?? 0}
                loading={loading}
                locale={locale}
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

