"use client";

import { useEffect, useRef, useState } from "react";
import {
  BRAND_PALETTES,
  type BrandPalette,
  type ThemeMode,
} from "@/lib/theme";
import {
  MonitorIcon,
  MoonIcon,
  SunIcon,
  TickIcon,
} from "@/components/icons/Icons";

interface ThemeToggleProps {
  mode: ThemeMode;
  palette: BrandPalette;
  onChangeMode: (next: ThemeMode) => void;
  onChangePalette: (next: BrandPalette) => void;
}

const MODE_OPTIONS: { id: ThemeMode; label: string }[] = [
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
  { id: "system", label: "System" },
];

export function ThemeToggle({
  mode,
  palette,
  onChangeMode,
  onChangePalette,
}: ThemeToggleProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("click", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("click", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="true"
        aria-expanded={open}
        aria-label="Theme and brand palette settings"
        title="Theme & Brand Palette"
        className={`inline-flex items-center justify-center w-[38px] h-[38px] p-0 rounded-full border cursor-pointer transition-all duration-200 active:scale-90 ${
          open
            ? "bg-elevated border-brand text-brand-strong"
            : "bg-transparent text-slate-600 border-slate-900/12 hover:text-brand-strong hover:bg-elevated hover:border-brand dark:text-slate-300/85 dark:border-slate-200/12"
        }`}
      >
        {mode === "light" ? (
          <SunIcon className="w-[18px] h-[18px]" />
        ) : mode === "dark" ? (
          <MoonIcon className="w-[17px] h-[17px]" />
        ) : (
          <MonitorIcon className="w-[18px] h-[18px]" />
        )}
      </button>

      {/* Dropdown Popover matching THEME + BRAND PALETTE card */}
      <div
        role="dialog"
        aria-label="Appearance settings"
        className={`absolute right-0 top-[calc(100%+12px)] z-[140] w-[256px] p-4 rounded-2xl border backdrop-blur-2xl transition-all duration-200 bg-card/95 border-slate-900/12 shadow-[0_22px_54px_-16px_rgba(15,23,42,0.22)] dark:bg-page-alt/95 dark:border-slate-200/12 dark:shadow-[0_24px_60px_-14px_rgba(0,0,0,0.75)] ${
          open
            ? "opacity-100 visible translate-y-0 scale-100"
            : "opacity-0 invisible -translate-y-1.5 scale-95 pointer-events-none"
        }`}
      >
        {/* THEME Section */}
        <p className="m-0 mb-2 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
          Theme
        </p>

        <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl border bg-page border-slate-900/10 dark:bg-page dark:border-slate-200/10">
          {MODE_OPTIONS.map((opt) => {
            const active = mode === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeMode(opt.id)}
                className={`flex flex-col items-center justify-center gap-1.5 py-2.5 px-1 rounded-lg text-[11.5px] font-medium border cursor-pointer transition-all duration-200 ${
                  active
                    ? "bg-brand/14 border-brand/45 text-brand-strong shadow-xs"
                    : "bg-transparent border-transparent text-slate-600 hover:text-slate-950 hover:bg-slate-900/5 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-white/5"
                }`}
              >
                {opt.id === "light" ? (
                  <SunIcon className="w-4 h-4" />
                ) : opt.id === "dark" ? (
                  <MoonIcon className="w-4 h-4" />
                ) : (
                  <MonitorIcon className="w-4 h-4" />
                )}
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>

        {/* BRAND PALETTE Section */}
        <p className="m-0 mt-4 mb-2 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
          Brand Palette
        </p>

        <div className="grid gap-1">
          {BRAND_PALETTES.map((item) => {
            const active = palette === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangePalette(item.id)}
                className={`w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-xl text-[13px] font-medium border cursor-pointer transition-all duration-150 ${
                  active
                    ? "bg-brand/14 border-brand/35 text-slate-950 dark:text-white"
                    : "bg-transparent border-transparent text-slate-600 hover:text-slate-950 hover:bg-slate-900/5 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/5"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="w-5 h-5 rounded-full shrink-0 ring-1 ring-black/15 dark:ring-white/20"
                    style={{
                      background: `linear-gradient(90deg, ${item.swatchLeft} 50%, ${item.swatchRight} 50%)`,
                    }}
                  />
                  <span>{item.label}</span>
                </span>

                {active && (
                  <TickIcon className="w-3.5 h-3.5 text-brand-strong shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
