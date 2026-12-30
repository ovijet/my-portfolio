"use client";

import type { SiteContent } from "@/config/site";
import { ArrowRightIcon, FileCvIcon } from "@/components/icons/Icons";

interface HeroContentProps {
  content: SiteContent;
  onSelectProjects?: () => void;
}

export function HeroContent({ content, onSelectProjects }: HeroContentProps) {
  return (
    <div className="hero-text">
      <h1>
        {content.name}{" "}
        <span className="sr-only">— {content.role}</span>
      </h1>

      <p className="hero-tagline">
        <strong>{content.role}</strong> | {content.taglineSuffix}
      </p>

      <p className="hero-desc">{content.description}</p>

      <div className="hero-actions">
        <a
          href="#cv"
          className="btn btn-outline"
          onClick={(e) => e.preventDefault()}
        >
          <FileCvIcon className="w-4 h-4 shrink-0" />
          <span>{content.ctaCv}</span>
        </a>

        <a
          href="#projects"
          className="btn btn-ghost"
          onClick={(e) => {
            e.preventDefault();
            onSelectProjects?.();
          }}
        >
          <span>{content.ctaProjects}</span>
          <ArrowRightIcon className="w-4 h-4 shrink-0" />
        </a>
      </div>
    </div>
  );
}

