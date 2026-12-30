"use client";

import { MoonIcon, SunIcon } from "@/components/icons/Icons";

export type Theme = "dark" | "light";

interface ThemeToggleProps {
  theme: Theme;
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="inline-flex items-center justify-center w-[38px] h-[38px] p-0 rounded-full border cursor-pointer transition-all duration-300 text-slate-600 border-slate-900/12 hover:text-teal-700 hover:bg-slate-200/70 hover:border-teal-600 hover:rotate-12 dark:text-slate-300/80 dark:border-slate-200/12 dark:hover:text-[#5eead4] dark:hover:bg-[#1b263d] dark:hover:border-[#2dd4bf] active:scale-90"
    >
      {isDark ? (
        <SunIcon className="w-[18px] h-[18px]" />
      ) : (
        <MoonIcon className="w-[17px] h-[17px]" />
      )}
    </button>
  );
}
