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
      className="theme-toggle"
      onClick={onToggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDark ? (
        <SunIcon className="w-[18px] h-[18px]" />
      ) : (
        <MoonIcon className="w-[17px] h-[17px]" />
      )}
    </button>
  );
}

