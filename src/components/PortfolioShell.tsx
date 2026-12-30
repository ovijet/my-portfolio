"use client";

import { useCallback, useEffect, useState } from "react";
import { SITE_CONTENT, type Locale } from "@/config/site";
import { Header } from "@/components/header/Header";
import { CommandPalette } from "@/components/header/CommandPalette";
import { HomeHero } from "@/components/home/HomeHero";
import { HireChip } from "@/components/home/HireChip";

export function PortfolioShell() {
  const [locale, setLocale] = useState<Locale>("en");
  const [activeSection, setActiveSection] = useState<string>("home");
  const [paletteOpen, setPaletteOpen] = useState(false);

  const content = SITE_CONTENT[locale];

  const handleSelectSection = useCallback((id: string) => {
    setActiveSection(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <a className="skip" href="#home">
        Skip to content
      </a>

      <Header
        content={content}
        locale={locale}
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        onChangeLocale={setLocale}
        onOpenCommandPalette={() => setPaletteOpen(true)}
      />

      <main className="relative z-10 flex-1 flex flex-col">
        <HomeHero
          content={content}
          onSelectProjects={() => handleSelectSection("projects")}
        />
      </main>

      <HireChip
        label={content.hireChip}
        onSelectContact={() => handleSelectSection("contact")}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        content={content}
        locale={locale}
        onSelectSection={handleSelectSection}
        onChangeLocale={setLocale}
      />
    </>
  );
}

