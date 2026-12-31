"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useSyncExternalStore } from "react";
import {
  getServerThemeSnapshot,
  getThemeSnapshot,
  setTheme,
  subscribeTheme,
} from "@/lib/theme";
import { ThemeToggle } from "@/components/header/ThemeToggle";
import { ArrowRightIcon, ChevronLeftIcon } from "@/components/icons/Icons";

export function NotFoundView() {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const handleToggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme]);

  return (
    <div className="relative z-10 min-h-dvh flex flex-col">
      {/* Minimal frosted top bar */}
      <header className="sticky top-0 z-50 border-b border-slate-900/10 dark:border-slate-200/10 bg-[#f6f9fc]/80 dark:bg-[#0b111e]/75 backdrop-blur-2xl">
        <div className="w-full max-w-[1200px] mx-auto px-[clamp(20px,4vw,72px)] py-3 flex items-center justify-between">
          <Link
            href="/"
            aria-label="Ovijit Halder — Home"
            className="inline-flex items-center gap-2.5 no-underline text-slate-900 dark:text-slate-100"
          >
            <svg
              width="38"
              height="38"
              viewBox="0 0 44 44"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="1"
                y="1"
                width="42"
                height="42"
                rx="12"
                className="fill-white stroke-teal-600/40 dark:fill-[#131c2e] dark:stroke-teal-400/40"
                strokeWidth="1.5"
              />
              <text
                x="22"
                y="27"
                textAnchor="middle"
                className="fill-teal-600 dark:fill-[#2dd4bf] font-display text-[16px] font-extrabold tracking-[-0.04em]"
              >
                OH
              </text>
            </svg>
            <span className="font-display font-bold text-[15px] tracking-[-0.02em]">
              Ovijit Halder
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <ThemeToggle theme={theme} onToggle={handleToggleTheme} />
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-semibold no-underline transition-all duration-200 bg-teal-600 text-white hover:bg-teal-700 dark:bg-[#2dd4bf] dark:text-[#042f2e] dark:hover:bg-[#5eead4] active:scale-95"
            >
              <ChevronLeftIcon className="w-4 h-4" />
              <span>Home</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main 404 showcase */}
      <main className="flex-1 flex items-center py-[clamp(48px,8vh,96px)]">
        <div className="w-full max-w-[1200px] mx-auto px-[clamp(20px,4vw,72px)] grid grid-cols-1 lg:grid-cols-[1.15fr_0.9fr] items-center gap-12 lg:gap-16">
          {/* Left column */}
          <div className="max-lg:text-center">
            <p className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full text-xs font-semibold uppercase tracking-[0.08em] border bg-teal-600/10 text-teal-700 border-teal-600/25 dark:bg-[#2dd4bf]/10 dark:text-[#5eead4] dark:border-teal-400/25 animate-[rise_0.75s_ease-out_0.04s_both] motion-reduce:animate-none">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-600 dark:bg-[#2dd4bf]" />
              Error 404 · Page Not Found
            </p>

            <h1 className="font-display font-extrabold text-[clamp(104px,20vw,232px)] leading-[0.86] tracking-[-0.06em] m-0 mb-5 pr-2 bg-gradient-to-b from-teal-600 via-teal-500 to-sky-600 dark:from-[#5eead4] dark:via-[#2dd4bf] dark:to-[#38bdf8] bg-clip-text text-transparent animate-[rise_0.85s_ease-out_0.12s_both] motion-reduce:animate-none">
              404
            </h1>

            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] m-0 mb-3 text-slate-900 dark:text-slate-100 animate-[rise_0.85s_ease-out_0.2s_both] motion-reduce:animate-none">
              Looks like this route doesn&apos;t exist.
            </h2>

            <p className="text-[15.5px] leading-[1.7] max-w-[46ch] max-lg:mx-auto m-0 mb-8 text-slate-600 dark:text-slate-300/75 animate-[rise_0.85s_ease-out_0.26s_both] motion-reduce:animate-none">
              The page you&apos;re looking for may have been moved, renamed, or
              never existed. Head back to the portfolio homepage or jump
              straight to my projects.
            </p>

            <div className="flex flex-wrap items-center gap-3 max-lg:justify-center animate-[rise_0.85s_ease-out_0.34s_both] motion-reduce:animate-none">
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold no-underline transition-all duration-200 bg-teal-600 text-white hover:bg-teal-700 shadow-[0_8px_24px_-10px_rgba(13,148,136,0.55)] dark:bg-[#2dd4bf] dark:text-[#042f2e] dark:hover:bg-[#5eead4] dark:shadow-[0_8px_24px_-10px_rgba(45,212,191,0.55)] active:scale-95"
              >
                <ChevronLeftIcon className="w-4 h-4" />
                <span>Back to Home</span>
              </Link>

              <Link
                href="/#projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold no-underline border transition-all duration-200 border-teal-600/35 bg-teal-600/10 text-slate-900 hover:bg-teal-600/15 hover:border-teal-600 dark:border-teal-400/35 dark:bg-[#2dd4bf]/10 dark:text-slate-100 dark:hover:bg-[#2dd4bf]/15 dark:hover:border-[#2dd4bf] active:scale-95"
              >
                <span>View Projects</span>
                <ArrowRightIcon className="w-4 h-4" />
              </Link>

              <Link
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold no-underline border transition-all duration-200 border-slate-900/12 text-slate-700 hover:text-slate-950 hover:border-teal-600/45 dark:border-slate-200/12 dark:text-slate-300 dark:hover:text-white dark:hover:border-teal-400/45 active:scale-95"
              >
                <span>Contact</span>
              </Link>
            </div>
          </div>

          {/* Right column: Studio avatar + 404 terminal status card */}
          <div className="max-w-[380px] w-full mx-auto animate-[pop_1s_ease-out_0.2s_both] motion-reduce:animate-none">
            <div className="relative rounded-3xl p-5 border bg-white border-slate-900/10 shadow-[0_20px_48px_-24px_rgba(15,23,42,0.18)] dark:bg-[#131c2e]/85 dark:border-slate-200/10 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_24px_56px_-26px_rgba(2,6,23,0.85)]">
              <div className="relative rounded-2xl overflow-hidden bg-[#0b111e] border border-teal-600/20 dark:border-teal-400/15 mb-4">
                <Image
                  src="/images/hero-avatar.jpg"
                  alt="Ovijit Halder"
                  width={420}
                  height={420}
                  priority
                  draggable={false}
                  className="w-full h-auto block select-none"
                />
              </div>

              <div className="rounded-xl bg-[#0f172a] dark:bg-[#070c17] border border-white/10 p-3.5 font-mono text-xs leading-relaxed text-slate-300">
                <div className="flex items-center gap-1.5 mb-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                  <span className="ml-2 text-[11px] text-slate-400">
                    http-response.log
                  </span>
                </div>
                <div>
                  <span className="text-[#5eead4]">GET</span> /unknown-route
                </div>
                <div className="text-rose-400">
                  → 404 Not Found · Redirecting you home
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

