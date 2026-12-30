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
    <div
      ref={menuRef}
      className={`lang-menu${open ? " is-open" : ""}`}
      id="langMenu"
    >
      <button
        type="button"
        className="lang-btn"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="langList"
        aria-label={locale === "en" ? "Language: English" : "Language: Bangla"}
        onClick={() => setOpen((prev) => !prev)}
      >
        {locale === "en" ? (
          <UsFlagIcon className="w-[26px] h-[26px]" />
        ) : (
          <BdFlagIcon className="w-[26px] h-[26px]" />
        )}
        <ChevronDownIcon className="lang-caret w-3 h-3" />
      </button>

      <div className="lang-list" id="langList" role="menu">
        <button
          type="button"
          role="menuitem"
          className={locale === "en" ? "is-current" : undefined}
          onClick={() => selectLocale("en")}
        >
          <UsFlagIcon className="w-6 h-6" />
          <span>English</span>
        </button>
        <button
          type="button"
          role="menuitem"
          className={locale === "bn" ? "is-current" : undefined}
          onClick={() => selectLocale("bn")}
        >
          <BdFlagIcon className="w-6 h-6" />
          <span>বাংলা</span>
        </button>
      </div>
    </div>
  );
}

