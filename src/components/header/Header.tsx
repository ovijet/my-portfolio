"use client";

import { useEffect, useState } from "react";
import type { Locale, SiteContent } from "@/config/site";
import { SearchIcon } from "@/components/icons/Icons";
import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";
import { LanguageMenu } from "./LanguageMenu";
import { ThemeToggle, type Theme } from "./ThemeToggle";

interface HeaderProps {
  content: SiteContent;
  locale: Locale;
  theme: Theme;
  activeSection: string;
  onSelectSection: (id: string) => void;
  onChangeLocale: (next: Locale) => void;
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
}

export function Header({
  content,
  locale,
  theme,
  activeSection,
  onSelectSection,
  onChangeLocale,
  onToggleTheme,
  onOpenCommandPalette,
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavSelect = (id: string) => {
    onSelectSection(id);
    setMobileOpen(false);
  };

  return (
    <header
      id="site-header"
      className={`sticky top-0 z-[100] border-t border-b backdrop-blur-2xl backdrop-saturate-[190%] transition-all duration-300 ${
        isScrolled
          ? "bg-[#f6f9fc]/92 border-t-white/80 border-b-slate-900/10 shadow-[0_12px_28px_-18px_rgba(15,23,42,0.18)] dark:bg-[#0b111e]/86 dark:border-t-slate-400/10 dark:border-b-teal-300/15 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_14px_32px_-18px_rgba(2,6,23,0.82)]"
          : "bg-[#f6f9fc]/78 border-t-white/80 border-b-transparent dark:bg-[#0b111e]/72 dark:border-t-slate-400/10 dark:border-b-transparent dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
      }`}
    >
      <div className="relative w-full max-w-[1200px] mx-auto px-[clamp(20px,4vw,72px)] py-[9px] min-h-[62px] flex items-center justify-between">
        <button
          type="button"
          id="navToggle"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="hidden max-[900px]:flex flex-col justify-center gap-[5px] w-9 h-9 rounded-xl border border-slate-900/12 dark:border-slate-200/12 bg-transparent cursor-pointer p-0"
        >
          <span
            className={`block w-4 h-0.5 mx-auto bg-slate-900 dark:bg-slate-100 transition-all duration-200 ${
              mobileOpen ? "translate-y-[7px] rotate-45" : ""
            }`}
          />
          <span
            className={`block w-4 h-0.5 mx-auto bg-slate-900 dark:bg-slate-100 transition-opacity duration-200 ${
              mobileOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-4 h-0.5 mx-auto bg-slate-900 dark:bg-slate-100 transition-all duration-200 ${
              mobileOpen ? "-translate-y-[7px] -rotate-45" : ""
            }`}
          />
        </button>

        <Logo
          name={content.name}
          initials={content.initials}
          onSelectHome={() => handleNavSelect("home")}
        />

        <NavLinks
          items={content.nav}
          activeId={activeSection}
          isOpen={mobileOpen}
          onSelect={handleNavSelect}
        />

        <div className="flex items-center gap-3.5 max-[900px]:gap-2">
          <button
            type="button"
            aria-label={content.searchLabel}
            title="Search (Ctrl+K)"
            onClick={onOpenCommandPalette}
            className="max-[900px]:hidden inline-flex items-center justify-center w-[38px] h-[38px] p-0 rounded-full border cursor-pointer transition-colors duration-200 text-slate-600 border-slate-900/12 hover:text-teal-700 hover:bg-slate-200/70 hover:border-teal-600 dark:text-slate-300/80 dark:border-slate-200/12 dark:hover:text-[#5eead4] dark:hover:bg-[#1b263d] dark:hover:border-[#2dd4bf]"
          >
            <SearchIcon className="w-[17px] h-[17px]" />
          </button>

          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          {/* <LanguageMenu locale={locale} onChange={onChangeLocale} /> */}

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavSelect("contact");
            }}
            className="max-[900px]:hidden inline-flex items-center justify-center px-[18px] py-[9px] rounded-full text-[13px] font-semibold no-underline transition-all duration-200 bg-teal-600 text-white hover:bg-teal-700 shadow-[0_8px_24px_-10px_rgba(13,148,136,0.55)] dark:bg-[#2dd4bf] dark:text-[#042f2e] dark:hover:bg-[#5eead4] dark:shadow-[0_8px_24px_-10px_rgba(45,212,191,0.55)] active:scale-95"
          >
            {content.ctaHeader}
          </a>
        </div>
      </div>
    </header>
  );
}
