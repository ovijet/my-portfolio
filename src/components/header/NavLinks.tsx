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
      className={`nav${isOpen ? " is-open" : ""}`}
      id="nav"
      aria-label="Main"
    >
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={item.href}
              className={activeId === item.id ? "is-active" : undefined}
              onClick={(e) => {
                e.preventDefault();
                onSelect(item.id);
              }}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

