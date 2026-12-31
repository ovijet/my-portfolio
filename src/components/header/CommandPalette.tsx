"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  CV_URL,
  SOCIAL_LINKS,
  type Locale,
  type SiteContent,
} from "@/config/site";
import {
  BRAND_PALETTES,
  type BrandPalette,
  type ThemeMode,
} from "@/lib/theme";
import { CloseIcon, SearchIcon } from "@/components/icons/Icons";

interface CommandItem {
  id: string;
  group: string;
  title: string;
  subtitle: string;
  shortcut?: string;
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  content: SiteContent;
  locale: Locale;
  themeMode: ThemeMode;
  palette: BrandPalette;
  onSelectSection: (id: string) => void;
  onChangeLocale: (next: Locale) => void;
  onChangeThemeMode: (next: ThemeMode) => void;
  onChangePalette: (next: BrandPalette) => void;
}

function fuzzyMatch(query: string, text: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const target = text.toLowerCase();
  let qi = 0;
  for (let i = 0; i < target.length && qi < q.length; i++) {
    if (target[i] === q[qi]) qi++;
  }
  return qi === q.length;
}

export function CommandPalette({
  open,
  onClose,
  content,
  locale,
  themeMode,
  palette,
  onSelectSection,
  onChangeLocale,
  onChangeThemeMode,
  onChangePalette,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const items = useMemo<CommandItem[]>(() => {
    const navCommands: CommandItem[] = content.nav.map((item) => ({
      id: `nav-${item.id}`,
      group: locale === "en" ? "Navigation" : "নেভিগেশন",
      title: item.label,
      subtitle: item.href,
      action: () => {
        onSelectSection(item.id);
        onClose();
      },
    }));

    const quickCommands: CommandItem[] = [
      {
        id: "open-cv",
        group: locale === "en" ? "Quick Actions" : "দ্রুত অ্যাকশন",
        title: content.ctaCv,
        subtitle: "Google Drive · PDF",
        shortcut: "C",
        action: () => {
          window.open(CV_URL, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "toggle-theme",
        group: locale === "en" ? "Appearance" : "থিম",
        title:
          themeMode === "dark"
            ? "Switch to Light Mode"
            : themeMode === "light"
              ? "Switch to System Theme"
              : "Switch to Dark Mode",
        subtitle: `Current: ${themeMode}`,
        shortcut: "T",
        action: () => {
          const next: ThemeMode =
            themeMode === "dark"
              ? "light"
              : themeMode === "light"
                ? "system"
                : "dark";
          onChangeThemeMode(next);
          onClose();
        },
      },
      ...BRAND_PALETTES.map((p) => ({
        id: `palette-${p.id}`,
        group: locale === "en" ? "Brand Palette" : "কালার প্যালেট",
        title: `Palette: ${p.label}`,
        subtitle: palette === p.id ? "Active palette" : "Switch accent & surfaces",
        action: () => {
          onChangePalette(p.id);
          onClose();
        },
      })),
      {
        id: "switch-lang",
        group: locale === "en" ? "Language" : "ভাষা",
        title:
          locale === "en"
            ? "Switch language to বাংলা"
            : "Switch language to English",
        subtitle: locale === "en" ? "Bengali (BN)" : "English (EN)",
        shortcut: "L",
        action: () => {
          onChangeLocale(locale === "en" ? "bn" : "en");
          onClose();
        },
      },
      ...SOCIAL_LINKS.map((link) => ({
        id: `social-${link.id}`,
        group: locale === "en" ? "Social" : "সোশ্যাল",
        title: link.label,
        subtitle: link.href.replace(/^mailto:/, ""),
        action: () => {
          window.open(link.href, "_blank", "noopener,noreferrer");
          onClose();
        },
      })),
    ];

    return [...navCommands, ...quickCommands];
  }, [
    content.ctaCv,
    content.nav,
    locale,
    onChangeLocale,
    onChangePalette,
    onChangeThemeMode,
    onClose,
    onSelectSection,
    palette,
    themeMode,
  ]);

  const filtered = useMemo(
    () =>
      items.filter(
        (item) =>
          fuzzyMatch(query, item.title) ||
          fuzzyMatch(query, item.subtitle) ||
          fuzzyMatch(query, item.group)
      ),
    [items, query]
  );

  const safeActiveIndex =
    filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [open]);

  if (!open) return null;

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev + 1) % filtered.length : 0
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (event.key === "Enter" && filtered[safeActiveIndex]) {
      event.preventDefault();
      filtered[safeActiveIndex].action();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={content.searchLabel}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={handleKeyDown}
      className="fixed inset-0 z-[200] flex items-start justify-center px-4 pt-[min(12vh,96px)] pb-6 bg-slate-950/50 dark:bg-black/70 backdrop-blur-sm animate-[modal-fade_0.14s_ease_both]"
    >
      <div className="w-full max-w-[560px] rounded-2xl overflow-hidden border bg-card text-slate-900 border-slate-900/12 shadow-2xl dark:bg-page-alt dark:text-slate-100 dark:border-brand/25 animate-[modal-pop_0.18s_ease-out_both]">
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-900/10 dark:border-slate-200/10">
          <SearchIcon className="w-[18px] h-[18px] text-slate-500 dark:text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder={content.searchPlaceholder}
            className="flex-1 min-w-0 bg-transparent border-0 text-[15px] text-slate-900 placeholder:text-slate-400 dark:text-slate-100 dark:placeholder:text-slate-500 outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="w-[30px] h-[30px] rounded-lg inline-flex items-center justify-center text-slate-500 hover:bg-elevated hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors cursor-pointer"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[min(60vh,420px)] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="py-7 px-4 text-center text-sm text-slate-500 dark:text-slate-400">
              {content.emptySearch}
            </p>
          ) : (
            filtered.map((item, idx) => {
              const showGroup =
                idx === 0 || filtered[idx - 1].group !== item.group;
              const isActive = idx === safeActiveIndex;

              return (
                <div key={item.id}>
                  {showGroup && (
                    <div className="px-2.5 pt-2 pb-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-slate-500 dark:text-slate-400">
                      {item.group}
                    </div>
                  )}
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={item.action}
                    className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-[10px] text-left transition-colors cursor-pointer ${
                      isActive
                        ? "bg-elevated text-slate-950 dark:text-white"
                        : "bg-transparent text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    <div className="min-w-0 flex flex-col">
                      <span
                        className={`text-sm font-medium truncate ${
                          isActive ? "text-brand-strong" : ""
                        }`}
                      >
                        {item.title}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {item.subtitle}
                      </span>
                    </div>
                    {item.shortcut && (
                      <kbd className="px-1.5 py-0.5 text-[11px] font-semibold rounded-md border border-slate-900/12 bg-card text-slate-600 dark:border-slate-200/12 dark:text-slate-300">
                        {item.shortcut}
                      </kbd>
                    )}
                  </button>
                </div>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-t border-slate-900/10 dark:border-slate-200/10 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>Esc Close</span>
          </div>
          <span>{filtered.length} commands</span>
        </div>
      </div>
    </div>
  );
}
