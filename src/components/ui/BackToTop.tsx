"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { ArrowUpIcon } from "@/components/icons/Icons";

interface BackToTopProps {
  label: string;
}

export function BackToTop({ label }: BackToTopProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      ticking = false;
      const scrollTop = window.scrollY;
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      setProgress(Math.min(Math.max(scrollTop / maxScroll, 0), 1));
      setVisible(scrollTop > 360);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <button
      type="button"
      className={`back-to-top${visible ? " is-visible" : ""}`}
      aria-label={label}
      style={{ "--p": progress.toFixed(3) } as CSSProperties}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <svg className="btt-ring" viewBox="0 0 48 48" aria-hidden="true">
        <circle className="btt-track" cx="24" cy="24" r="21" />
        <circle className="btt-bar" cx="24" cy="24" r="21" />
      </svg>
      <ArrowUpIcon className="relative w-[18px] h-[18px]" />
    </button>
  );
}

