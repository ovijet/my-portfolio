"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { SITE_CONTENT, type Locale } from "@/config/site";
import { PORTFOLIO_DATA } from "@/config/portfolio";
import {
  applyThemeAttributes,
  getPaletteSnapshot,
  getServerPaletteSnapshot,
  getServerThemeModeSnapshot,
  getThemeModeSnapshot,
  setBrandPalette,
  setThemeMode,
  subscribePalette,
  subscribeThemeMode,
} from "@/lib/theme";
import { Header } from "@/components/header/Header";
import { CommandPalette } from "@/components/header/CommandPalette";
import { HomeHero } from "@/components/home/HomeHero";
import { HireChip } from "@/components/home/HireChip";
import { AboutSection } from "@/components/about/AboutSection";
import { ExperienceSection } from "@/components/experience/ExperienceSection";
import { SkillsSection } from "@/components/skills/SkillsSection";
import { GitHubActivitySection } from "@/components/github/GitHubActivitySection";
import { ProjectsSection } from "@/components/projects/ProjectsSection";
import { BlogSection } from "@/components/blog/BlogSection";
import { ContactSection } from "@/components/contact/ContactSection";
import { Footer } from "@/components/footer/Footer";
import { BackToTop } from "@/components/ui/BackToTop";
import { Toast, type ToastMessage } from "@/components/ui/Toast";

const SECTION_IDS = [
  "home",
  "about",
  "experience",
  "skills",
  "projects",
  "blog",
  "contact",
] as const;

export function PortfolioShell() {
  const [locale, setLocale] = useState<Locale>("en");
  const [activeSection, setActiveSection] = useState<string>("home");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const themeMode = useSyncExternalStore(
    subscribeThemeMode,
    getThemeModeSnapshot,
    getServerThemeModeSnapshot
  );

  const palette = useSyncExternalStore(
    subscribePalette,
    getPaletteSnapshot,
    getServerPaletteSnapshot
  );

  useEffect(() => {
    applyThemeAttributes(themeMode, palette);
  }, [themeMode, palette]);

  const content = SITE_CONTENT[locale];
  const portfolio = PORTFOLIO_DATA[locale];

  const showToast = useCallback(
    (message: string, type: "success" | "error") => {
      setToast({ id: Date.now(), message, type });
    },
    []
  );

  const dismissToast = useCallback(() => setToast(null), []);

  const handleSelectSection = useCallback((id: string) => {
    setActiveSection(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  // Global Ctrl+K / Cmd+K shortcut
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

  // Live ScrollSpy for Header navigation
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-42% 0px -48% 0px" }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a
        href="#about"
        className="fixed left-4 -top-16 focus:top-3 z-[300] px-[18px] py-2.5 rounded-full font-semibold no-underline bg-brand text-brand-ink transition-all duration-300"
      >
        Skip to content
      </a>

      <Header
        content={content}
        themeMode={themeMode}
        palette={palette}
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        onChangeThemeMode={setThemeMode}
        onChangePalette={setBrandPalette}
        onOpenCommandPalette={() => setPaletteOpen(true)}
      />

      <main className="relative z-10 flex-1 flex flex-col">
        <HomeHero
          content={content}
          onSelectProjects={() => handleSelectSection("projects")}
        />
        <AboutSection about={portfolio.about} name={content.name} />
        <ExperienceSection
          experience={portfolio.experience}
          education={portfolio.education}
        />
        <SkillsSection skills={portfolio.skills} />
        <GitHubActivitySection locale={locale} />
        <ProjectsSection
          projects={portfolio.projects}
          onSelectBlog={() => handleSelectSection("blog")}
        />
        <BlogSection blog={portfolio.blog} />
        <ContactSection contact={portfolio.contact} onToast={showToast} />
      </main>

      <Footer
        name={content.name}
        footer={portfolio.footer}
        onSelectSection={handleSelectSection}
      />

      <HireChip
        label={content.hireChip}
        onSelectContact={() => handleSelectSection("contact")}
      />

      <BackToTop label={portfolio.footer.backToTopLabel} />

      <Toast toast={toast} onDismiss={dismissToast} />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        content={content}
        locale={locale}
        themeMode={themeMode}
        palette={palette}
        onSelectSection={handleSelectSection}
        onChangeLocale={setLocale}
        onChangeThemeMode={setThemeMode}
        onChangePalette={setBrandPalette}
      />
    </>
  );
}
