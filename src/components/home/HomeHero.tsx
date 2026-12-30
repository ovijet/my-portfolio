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
    <section
      id="home"
      className="relative scroll-mt-[72px] py-[clamp(56px,8vh,96px)] max-md:py-12 overflow-x-clip flex items-center"
    >
      <div className="w-full max-w-[1200px] mx-auto px-[clamp(20px,4vw,72px)] flex items-center gap-[min(5vw,72px)] max-md:flex-col-reverse max-md:text-center max-md:gap-11">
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
