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
    <div className="flex-[1.05] max-w-[480px] max-md:w-full max-md:max-w-[320px] max-md:mx-auto animate-[pop_1.1s_ease-out_0.2s_both] motion-reduce:animate-none">
      <div ref={imageWrapRef} className="relative will-change-transform">
        {/* Ambient radial glow behind portrait */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-y-[14%] -inset-x-[16%] z-0 bg-[radial-gradient(closest-side_at_50%_48%,rgba(13,148,136,0.12),rgba(2,132,199,0.04)_55%,transparent_100%)] dark:bg-[radial-gradient(closest-side_at_50%_48%,rgba(45,212,191,0.14),rgba(56,189,248,0.05)_55%,transparent_100%)]"
        />

        <Image
          src="/images/ovi.png"
          alt={`${name} — ${role}`}
          width={514}
          height={514}
          priority
          draggable={false}
          className="relative z-[1] block w-full h-auto object-contain select-none rounded-[28px] border border-teal-600/25 shadow-[0_24px_50px_-24px_rgba(15,23,42,0.28)] dark:rounded-none dark:border-0 dark:shadow-none dark:[mask-image:radial-gradient(ellipse_74%_80%_at_50%_45%,#000_62%,transparent_98%)]"
        />
      </div>

      {holidayGreeting && (
        <p className="relative z-[3] block w-full text-center mt-2.5 dark:-mt-[18px] mb-3.5 font-script text-[clamp(32px,3.4vw,44px)] font-normal leading-[1.25] tracking-[0.01em] text-teal-700 [text-shadow:0_2px_12px_rgba(13,148,136,0.18)] dark:text-[#ccfbf1] dark:[text-shadow:0_2px_16px_rgba(45,212,191,0.32)]">
          {holidayGreeting}
        </p>
      )}

      <SocialDock />
    </div>
  );
}
