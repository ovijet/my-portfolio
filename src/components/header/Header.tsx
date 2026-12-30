"use client";

import { useEffect, useState } from "react";
import type { Locale, SiteContent } from "@/config/site";
import { SearchIcon } from "@/components/icons/Icons";
import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";
import { LanguageMenu } from "./LanguageMenu";

interface HeaderProps {
  content: SiteContent;
  locale: Locale;
  activeSection: string;
  onSelectSection: (id: string) => void;
  onChangeLocale: (next: Locale) => void;
  onOpenCommandPalette: () => void;
}

export function Header({
  content,
  locale,
  activeSection,
  onSelectSection,
  onChangeLocale,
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
      className={`site-header${isScrolled ? " is-scrolled" : ""}`}
      id="site-header"
    >
      <div className="wrapper header-bar">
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

        <div className="header-actions">
          <button
            type="button"
            className="cmd-trigger"
            aria-label={content.searchLabel}
            title="Search (Ctrl+K)"
            onClick={onOpenCommandPalette}
          >
            <SearchIcon className="w-[17px] h-[17px]" />
          </button>

          <LanguageMenu locale={locale} onChange={onChangeLocale} />

          <a
            href="#contact"
            className="btn btn-primary btn-sm"
            onClick={(e) => {
              e.preventDefault();
              handleNavSelect("contact");
            }}
          >
            {content.ctaHeader}
          </a>

          <button
            type="button"
            className={`nav-toggle${mobileOpen ? " is-active" : ""}`}
            id="navToggle"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

