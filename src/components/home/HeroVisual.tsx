"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { SocialDock } from "./SocialDock";

interface HeroVisualProps {
  name: string;
  role: string;
  holidayGreeting?: string;
}

export function HeroVisual({ name, role, holidayGreeting }: HeroVisualProps) {
  const imageWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const wrap = imageWrapRef.current;
        if (!wrap) return;
        const offset = Math.min(window.scrollY, 640) * 0.1;
        wrap.style.transform = `translate3d(0, ${offset}px, 0)`;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="hero-visual">
      <div ref={imageWrapRef} className="hero-image">
        <Image
          src="/images/hero-avatar.jpg"
          alt={`${name} — ${role}`}
          width={514}
          height={514}
          priority
          draggable={false}
        />
      </div>

      {holidayGreeting && <p className="hero-holiday">{holidayGreeting}</p>}

      <SocialDock />
    </div>
  );
}

