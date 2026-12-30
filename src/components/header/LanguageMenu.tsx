"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/config/site";
import { BdFlagIcon, ChevronDownIcon, UsFlagIcon } from "@/components/icons/Icons";

interface LanguageMenuProps {
  locale: Locale;
  onChange: (next: Locale) => void;
}

export function LanguageMenu({ locale, onChange }: LanguageMenuProps) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("click", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("click", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const selectLocale = (next: Locale) => {
    onChange(next);
    setOpen(false);
  };

  return (
    <div ref={menuRef} className="relative" id="langMenu">
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="langList"
        aria-label={locale === "en" ? "Language: English" : "Language: Bangla"}
        onClick={() => setOpen((prev) => !prev)}
        className={`inline-flex items-center gap-[7px] h-[38px] pl-1.5 pr-[11px] rounded-full border cursor-pointer transition-colors duration-200 text-slate-900 dark:text-slate-100 ${
          open
            ? "bg-slate-200/70 border-teal-600 dark:bg-[#1b263d] dark:border-[#2dd4bf]"
            : "bg-transparent border-slate-900/12 hover:bg-slate-200/60 hover:border-teal-600 dark:border-slate-200/12 dark:hover:bg-[#1b263d] dark:hover:border-[#2dd4bf]"
        }`}
      >
        {locale === "en" ? (
          <UsFlagIcon className="w-[26px] h-[26px]" />
        ) : (
          <BdFlagIcon className="w-[26px] h-[26px]" />
        )}
        <ChevronDownIcon
          className={`w-3 h-3 transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        id="langList"
        role="menu"
        className={`absolute right-0 top-[calc(100%+10px)] z-[120] min-w-[154px] p-1.5 rounded-[14px] border bg-white border-teal-600/30 shadow-[0_18px_40px_-12px_rgba(15,23,42,0.16)] dark:bg-[#1b263d] dark:border-teal-400/35 dark:shadow-[0_16px_40px_rgba(2,6,23,0.55)] transition-all duration-200 ${
          open
            ? "opacity-100 visible translate-y-0"
            : "opacity-0 invisible -translate-y-1.5 pointer-events-none"
        }`}
      >
        <button
          type="button"
          role="menuitem"
          onClick={() => selectLocale("en")}
          className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-[10px] text-sm font-medium text-left border-0 cursor-pointer transition-colors ${
            locale === "en"
              ? "text-teal-700 bg-teal-600/10 dark:text-[#5eead4] dark:bg-[#2dd4bf]/10"
              : "text-slate-600 hover:text-slate-950 hover:bg-slate-900/5 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/5"
          }`}
        >
          <UsFlagIcon className="w-6 h-6" />
          <span>English</span>
        </button>
        <button
          type="button"
          role="menuitem"
          onClick={() => selectLocale("bn")}
          className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-[10px] text-sm font-medium text-left border-0 cursor-pointer transition-colors ${
            locale === "bn"
              ? "text-teal-700 bg-teal-600/10 dark:text-[#5eead4] dark:bg-[#2dd4bf]/10"
              : "text-slate-600 hover:text-slate-950 hover:bg-slate-900/5 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/5"
          }`}
        >
          <BdFlagIcon className="w-6 h-6" />
          <span>বাংলা</span>
        </button>
      </div>
    </div>
  );
}
