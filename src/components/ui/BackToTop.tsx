"use client";

import { useEffect, useState } from "react";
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

  const dashOffset = 131.95 * (1 - progress);

  return (
    <button
      type="button"
      aria-label={label}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`group fixed z-[95] right-4 bottom-4 sm:right-5 sm:bottom-5 flex items-center justify-center w-[46px] h-[46px] sm:w-[50px] sm:h-[50px] rounded-full cursor-pointer border backdrop-blur-xl transition-all duration-300 bg-white/85 border-slate-900/12 text-slate-900 shadow-[0_14px_32px_-14px_rgba(15,23,42,0.22)] hover:bg-teal-600 hover:text-white dark:bg-[#131c2e]/80 dark:border-teal-300/20 dark:text-slate-100 dark:shadow-[0_10px_24px_-10px_rgba(2,6,23,0.78)] dark:hover:bg-[#2dd4bf] dark:hover:text-[#042f2e] active:scale-95 ${
        visible
          ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
          : "opacity-0 translate-y-4 scale-75 pointer-events-none"
      }`}
    >
      <svg
        className="absolute inset-0 w-full h-full -rotate-90"
        viewBox="0 0 48 48"
        aria-hidden="true"
      >
        <circle
          cx="24"
          cy="24"
          r="21"
          fill="none"
          strokeWidth="2.5"
          className="stroke-slate-900/12 dark:stroke-slate-100/14"
        />
        <circle
          cx="24"
          cy="24"
          r="21"
          fill="none"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="131.95"
          strokeDashoffset={dashOffset}
          className="stroke-teal-600 group-hover:stroke-white dark:stroke-[#2dd4bf] dark:group-hover:stroke-[#042f2e] transition-colors"
        />
      </svg>
      <ArrowUpIcon className="relative w-[18px] h-[18px]" />
    </button>
  );
}
