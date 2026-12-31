"use client";

import { useEffect, useState } from "react";
import type { SiteContent } from "@/config/site";
import type { BrandPalette, ThemeMode } from "@/lib/theme";
import { SearchIcon } from "@/components/icons/Icons";
import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";
import { ThemeToggle } from "./ThemeToggle";

interface HeaderProps {
  content: SiteContent;
  themeMode: ThemeMode;
  palette: BrandPalette;
  activeSection: string;
  onSelectSection: (id: string) => void;
  onChangeThemeMode: (next: ThemeMode) => void;
  onChangePalette: (next: BrandPalette) => void;
  onOpenCommandPalette: () => void;
}

export function Header({
  content,
  themeMode,
  palette,
  activeSection,
  onSelectSection,
  onChangeThemeMode,
  onChangePalette,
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
          ? "bg-page/90 border-t-white/60 border-b-slate-900/10 shadow-[0_12px_28px_-18px_rgba(15,23,42,0.18)] dark:border-t-slate-400/10 dark:border-b-brand/20 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_14px_32px_-18px_rgba(2,6,23,0.82)]"
          : "bg-page/75 border-t-white/60 border-b-transparent dark:border-t-slate-400/10 dark:border-b-transparent dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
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
          onSelectHome={() => handleNavSelect("home")}
        />

        <NavLinks
          items={content.nav}
          activeId={activeSection}
          isOpen={mobileOpen}
          onSelect={handleNavSelect}
        />

        <div className="flex items-center gap-3 max-[900px]:gap-2">
          <button
            type="button"
            aria-label={content.searchLabel}
            title="Search (Ctrl+K)"
            onClick={onOpenCommandPalette}
            className="max-[900px]:hidden inline-flex items-center justify-center w-[38px] h-[38px] p-0 rounded-full border cursor-pointer transition-colors duration-200 text-slate-600 border-slate-900/12 hover:text-brand-strong hover:bg-elevated hover:border-brand dark:text-slate-300/80 dark:border-slate-200/12"
          >
            <SearchIcon className="w-[17px] h-[17px]" />
          </button>

          <ThemeToggle
            mode={themeMode}
            palette={palette}
            onChangeMode={onChangeThemeMode}
            onChangePalette={onChangePalette}
          />

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavSelect("contact");
            }}
            className="max-[900px]:hidden inline-flex items-center justify-center px-[18px] py-[9px] rounded-full text-[13px] font-semibold no-underline transition-all duration-200 bg-brand text-brand-ink hover:opacity-90 shadow-md active:scale-95"
          >
            {content.ctaHeader}
          </a>
        </div>
      </div>
    </header>
  );
}
