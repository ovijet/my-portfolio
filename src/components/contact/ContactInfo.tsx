"use client";

import { useEffect, useState } from "react";
import type { PortfolioData } from "@/config/portfolio";
import { CopyIcon, TickIcon } from "@/components/icons/Icons";

interface ContactInfoProps {
  contact: PortfolioData["contact"];
  onToast: (message: string, type: "success" | "error") => void;
}

export function ContactInfo({ contact, onToast }: ContactInfoProps) {
  const [copied, setCopied] = useState(false);
  const [localTime, setLocalTime] = useState<string>("");

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatter = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Dhaka",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        });
        setLocalTime(`${contact.cityLabel}, ${formatter.format(now)} GMT+6`);
      } catch {
        setLocalTime("");
      }
    };

    updateClock();
    const interval = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(interval);
  }, [contact.cityLabel]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      onToast(contact.copiedToast, "success");
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      onToast(contact.email, "success");
    }
  };

  return (
    <div>
      <h2 className="font-display text-[clamp(42px,5.8vw,84px)] font-extrabold leading-[0.96] tracking-[-0.04em] m-0 mb-[22px] text-brand-ink">
        {contact.heading}
      </h2>

      <p className="max-w-[40ch] text-lg leading-[1.55] m-0 mb-7 text-brand-ink/85">
        {contact.intro}
      </p>

      <div className="flex flex-wrap items-center gap-3 mb-3.5">
        <a
          href={`mailto:${contact.email}`}
          className="inline-block text-[clamp(20px,2.5vw,32px)] leading-[1.1] font-bold tracking-[-0.03em] no-underline pb-1 border-b-[3px] transition-opacity hover:opacity-75 text-brand-ink border-brand-ink/85"
        >
          {contact.email}
        </a>

        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy email address"
          title={copied ? contact.copiedTip : contact.copyTip}
          className={`inline-flex items-center justify-center w-[34px] h-[34px] rounded-[10px] border-0 cursor-pointer transition-all duration-200 active:scale-90 ${
            copied
              ? "bg-brand-ink text-brand"
              : "bg-brand-ink/15 text-brand-ink hover:bg-brand-ink/25"
          }`}
        >
          {copied ? (
            <TickIcon className="w-4 h-4" />
          ) : (
            <CopyIcon className="w-4 h-4" />
          )}
        </button>
      </div>

      {localTime && (
        <p className="m-0 text-[13.5px] font-semibold tabular-nums text-brand-ink/75">
          {localTime}
        </p>
      )}
    </div>
  );
}
