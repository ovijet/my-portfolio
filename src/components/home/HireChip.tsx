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
      className={`hire-chip${visible ? " is-visible" : ""}`}
      id="hireChip"
      onClick={(e) => {
        e.preventDefault();
        onSelectContact?.();
      }}
    >
      <span>{label}</span>
      <ArrowUpIcon className="hire-chip-arrow" />
    </a>
  );
}
