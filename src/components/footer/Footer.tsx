"use client";

import { SOCIAL_LINKS } from "@/config/site";
import type { PortfolioData } from "@/config/portfolio";
import { SocialIcon } from "@/components/icons/Icons";

interface FooterProps {
  name: string;
  initials: string;
  footer: PortfolioData["footer"];
  onSelectSection: (id: string) => void;
}

export function Footer({
  name,
  initials,
  footer,
  onSelectSection,
}: FooterProps) {
  return (
    <footer className="relative z-10 bg-[#edf3f8] dark:bg-[#0f1729] border-t border-slate-900/10 dark:border-teal-300/15">
      <div className="w-full max-w-[1200px] mx-auto px-[clamp(20px,4vw,72px)] pt-7 pb-[22px]">
        <div className="grid grid-cols-[1fr_auto_1fr] max-md:grid-cols-1 items-center gap-4">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onSelectSection("home");
            }}
            className="justify-self-start max-md:justify-self-center inline-flex items-center gap-2.5 font-display font-bold text-[15px] no-underline text-slate-900 dark:text-slate-100"
          >
            <svg
              width="30"
              height="30"
              viewBox="0 0 44 44"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="1"
                y="1"
                width="42"
                height="42"
                rx="12"
                className="fill-white stroke-teal-600/40 dark:fill-[#131c2e] dark:stroke-teal-400/40"
                strokeWidth="1.5"
              />
              <text
                x="22"
                y="27"
                textAnchor="middle"
                className="fill-teal-600 dark:fill-[#2dd4bf] font-display text-[16px] font-extrabold tracking-[-0.04em]"
              >
                {initials}
              </text>
            </svg>
            <span>{name}</span>
          </a>

          <ul
            aria-label="Social links"
            className="justify-self-center flex items-center gap-1.5 list-none m-0 p-0"
          >
            {SOCIAL_LINKS.map((item) => {
              const isExternal = !item.href.startsWith("mailto:");
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    aria-label={item.label}
                    title={item.label}
                    className="flex items-center justify-center w-[42px] h-[42px] rounded-full border border-transparent text-slate-600 hover:text-teal-700 hover:border-teal-600/35 hover:bg-teal-600/10 hover:-translate-y-0.5 dark:text-slate-300/75 dark:hover:text-[#5eead4] dark:hover:border-teal-400/35 dark:hover:bg-[#2dd4bf]/10 transition-all duration-200 no-underline"
                  >
                    <SocialIcon id={item.id} className="w-5 h-5" />
                    <span className="sr-only">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <p className="justify-self-end max-md:justify-self-center flex flex-wrap items-center gap-3 m-0 text-[13.5px]">
            {footer.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectSection(link.href.replace(/^#/, ""));
                }}
                className="no-underline text-slate-600 hover:text-teal-700 dark:text-slate-300/75 dark:hover:text-[#5eead4] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </p>
        </div>

        <p className="mt-[22px] pt-[18px] mb-0 border-t border-slate-900/10 dark:border-slate-200/10 text-center text-[13px] text-slate-500 dark:text-slate-400">
          &copy; 2026 {footer.rights}
        </p>
      </div>
    </footer>
  );
}
