"use client";

import { useEffect, useState } from "react";
import { ArrowUpIcon } from "@/components/icons/Icons";

interface HireChipProps {
  label: string;
  onSelectContact?: () => void;
}

export function HireChip({ label, onSelectContact }: HireChipProps) {
  const [ready, setReady] = useState(false);
  const [hiddenBySection, setHiddenBySection] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 1000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const contact = document.getElementById("contact");
    const projects = document.getElementById("projects");

    let atContact = false;
    let atProjects = false;
    const sync = () => setHiddenBySection(atContact || atProjects);

    const observers: IntersectionObserver[] = [];

    if (contact) {
      const obs = new IntersectionObserver(
        (entries) => {
          atContact = entries.some((e) => e.isIntersecting);
          sync();
        },
        { threshold: 0.2 }
      );
      obs.observe(contact);
      observers.push(obs);
    }

    if (projects) {
      const obs = new IntersectionObserver(
        (entries) => {
          atProjects = entries.some((e) => e.isIntersecting);
          sync();
        },
        { threshold: 0.15 }
      );
      obs.observe(projects);
      observers.push(obs);
    }

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const visible = ready && !hiddenBySection;

  return (
    <a
      href="#contact"
      id="hireChip"
      onClick={(e) => {
        e.preventDefault();
        onSelectContact?.();
      }}
      className={`group fixed z-[90] left-3.5 bottom-5 sm:left-5 sm:bottom-6 inline-flex items-center gap-2 py-[9px] pl-4 pr-3.5 sm:py-[11px] sm:pl-[18px] sm:pr-4 rounded-full text-[12.5px] sm:text-[13.5px] font-semibold no-underline border backdrop-blur-xl origin-bottom-left transition-all duration-300 bg-white/88 text-slate-900 border-slate-900/12 shadow-[0_14px_32px_-14px_rgba(15,23,42,0.2)] hover:bg-teal-600 hover:text-white hover:border-teal-600 dark:bg-[#131c2e]/82 dark:text-slate-100 dark:border-teal-300/20 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_16px_32px_-18px_rgba(2,6,23,0.82)] dark:hover:bg-[#2dd4bf] dark:hover:text-[#042f2e] dark:hover:border-[#2dd4bf] active:scale-95 ${
        visible
          ? "opacity-100 visible translate-y-0 scale-100"
          : "opacity-0 invisible translate-y-4 scale-90 pointer-events-none"
      }`}
    >
      <span>{label}</span>
      <ArrowUpIcon className="w-[13px] h-[13px] rotate-45 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}
