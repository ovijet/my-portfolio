"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  SOCIAL_LINKS,
  type Locale,
  type SiteContent,
} from "@/config/site";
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
  onSelectSection: (id: string) => void;
  onChangeLocale: (next: Locale) => void;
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
  onSelectSection,
  onChangeLocale,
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

    const actionCommands: CommandItem[] = [
      {
        id: "switch-lang",
        group: locale === "en" ? "Preferences" : "সেটিংস",
        title:
          locale === "en" ? "Switch language to বাংলা" : "Switch language to English",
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

    return [...navCommands, ...actionCommands];
  }, [content.nav, locale, onChangeLocale, onClose, onSelectSection]);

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
      className="vcp-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={content.searchLabel}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={handleKeyDown}
    >
      <div className="vcp-dialog">
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[rgba(243,244,242,0.12)]">
          <SearchIcon className="w-[18px] h-[18px] text-[rgba(243,244,242,0.55)] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder={content.searchPlaceholder}
            className="flex-1 min-w-0 bg-transparent border-0 text-[15px] text-[#f3f4f2] placeholder:text-[rgba(243,244,242,0.5)] outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="w-[30px] h-[30px] rounded-lg inline-flex items-center justify-center text-[rgba(243,244,242,0.55)] hover:bg-[#24272b] hover:text-[#f3f4f2] transition-colors cursor-pointer"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[min(60vh,420px)] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="py-7 px-4 text-center text-sm text-[rgba(243,244,242,0.55)]">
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
                    <div className="px-2.5 pt-2 pb-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-[rgba(243,244,242,0.5)]">
                      {item.group}
                    </div>
                  )}
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={item.action}
                    className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-[10px] text-left transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[#24272b] text-[#f3f4f2]"
                        : "bg-transparent text-[rgba(243,244,242,0.82)]"
                    }`}
                  >
                    <div className="min-w-0 flex flex-col">
                      <span
                        className={`text-sm font-medium truncate ${
                          isActive ? "text-[#c5f467]" : ""
                        }`}
                      >
                        {item.title}
                      </span>
                      <span className="text-xs text-[rgba(243,244,242,0.5)] truncate">
                        {item.subtitle}
                      </span>
                    </div>
                    {item.shortcut && (
                      <kbd className="px-1.5 py-0.5 text-[11px] font-semibold rounded-md border border-[rgba(243,244,242,0.12)] bg-[#2e3237] text-[rgba(243,244,242,0.65)]">
                        {item.shortcut}
                      </kbd>
                    )}
                  </button>
                </div>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-t border-[rgba(243,244,242,0.12)] text-xs text-[rgba(243,244,242,0.52)]">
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

