"use client";

import type { SiteContent } from "@/config/site";
import { HeroContent } from "./HeroContent";
import { HeroVisual } from "./HeroVisual";

interface HomeHeroProps {
  content: SiteContent;
  onSelectProjects?: () => void;
}

export function HomeHero({ content, onSelectProjects }: HomeHeroProps) {
  return (
    <section className="hero" id="home">
      <div className="wrapper hero-inner">
        <HeroContent
          content={content}
          onSelectProjects={onSelectProjects}
        />
        <HeroVisual
          name={content.name}
          role={content.role}
          holidayGreeting={content.holidayGreeting}
        />
      </div>
    </section>
  );
}

