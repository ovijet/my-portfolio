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
    <footer className="site-footer relative z-10">
      <div className="wrapper footer-inner">
        <a
          href="#home"
          className="footer-brand"
          onClick={(e) => {
            e.preventDefault();
            onSelectSection("home");
          }}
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
              fill="var(--surface)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <text
              x="22"
              y="27"
              textAnchor="middle"
              fill="var(--accent)"
              fontFamily="var(--display)"
              fontSize="16"
              fontWeight="800"
              letterSpacing="-0.04em"
            >
              {initials}
            </text>
          </svg>
          <span>{name}</span>
        </a>

        <ul className="social-row footer-social" aria-label="Social links">
          {SOCIAL_LINKS.map((item) => {
            const isExternal = !item.href.startsWith("mailto:");
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  aria-label={item.label}
                  data-tip={item.label}
                >
                  <SocialIcon id={item.id} className="w-5 h-5" />
                  <span className="sr-only">{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <p className="footer-links">
          {footer.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                onSelectSection(link.href.replace(/^#/, ""));
              }}
            >
              {link.label}
            </a>
          ))}
        </p>

        <p className="copyright">&copy; 2026 {footer.rights}</p>
      </div>
    </footer>
  );
}

