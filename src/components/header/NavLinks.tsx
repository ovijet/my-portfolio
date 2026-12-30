"use client";

import type { NavItem } from "@/config/site";

interface NavLinksProps {
  items: NavItem[];
  activeId: string;
  isOpen: boolean;
  onSelect: (id: string) => void;
}

export function NavLinks({
  items,
  activeId,
  isOpen,
  onSelect,
}: NavLinksProps) {
  return (
    <nav
      id="nav"
      aria-label="Main"
      className={`max-[900px]:absolute max-[900px]:top-full max-[900px]:inset-x-0 max-[900px]:bg-white/98 dark:max-[900px]:bg-[#0b111e]/98 max-[900px]:backdrop-blur-md max-[900px]:border-b max-[900px]:border-slate-900/10 dark:max-[900px]:border-slate-200/10 max-[900px]:rounded-b-3xl max-[900px]:shadow-xl max-[900px]:overflow-hidden max-[900px]:transition-all max-[900px]:duration-300 ${
        isOpen
          ? "max-[900px]:opacity-100 max-[900px]:visible max-[900px]:translate-y-0"
          : "max-[900px]:opacity-0 max-[900px]:invisible max-[900px]:-translate-y-2 max-[900px]:pointer-events-none"
      }`}
    >
      <ul className="flex items-center gap-7 list-none m-0 p-0 max-[900px]:flex-col max-[900px]:items-stretch max-[900px]:gap-0 max-[900px]:px-6 max-[900px]:pt-2 max-[900px]:pb-5">
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id}>
              <a
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  onSelect(item.id);
                }}
                className={`relative text-sm font-medium no-underline pb-1 transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:rounded-full after:bg-gradient-to-r after:from-teal-600 after:to-sky-600 dark:after:from-[#2dd4bf] dark:after:to-[#38bdf8] after:transition-[width] after:duration-200 max-[900px]:block max-[900px]:py-3 max-[900px]:border-b max-[900px]:border-slate-900/10 dark:max-[900px]:border-slate-200/10 max-[900px]:after:hidden ${
                  isActive
                    ? "text-slate-950 dark:text-slate-50 after:w-full"
                    : "text-slate-600 hover:text-slate-950 dark:text-slate-300/75 dark:hover:text-slate-50 after:w-0 hover:after:w-full"
                }`}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
