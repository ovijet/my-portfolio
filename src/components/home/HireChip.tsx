"use client";

import { useEffect, useState } from "react";
import { ArrowUpIcon } from "@/components/icons/Icons";

interface HireChipProps {
  label: string;
  onSelectContact?: () => void;
}

export function HireChip({ label, onSelectContact }: HireChipProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(true), 900);
    return () => window.clearTimeout(timer);
  }, []);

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

