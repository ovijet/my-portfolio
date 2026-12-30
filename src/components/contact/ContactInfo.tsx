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
    <div className="contact-intro">
      <h2>{contact.heading}</h2>
      <p>{contact.intro}</p>

      <div className="contact-mail-row">
        <a className="contact-mail" href={`mailto:${contact.email}`}>
          {contact.email}
        </a>

        <button
          type="button"
          className={`copy-btn${copied ? " is-copied" : ""}`}
          onClick={handleCopy}
          aria-label="Copy email address"
          data-tip={copied ? contact.copiedTip : contact.copyTip}
        >
          {copied ? (
            <TickIcon className="w-4 h-4" />
          ) : (
            <CopyIcon className="w-4 h-4" />
          )}
        </button>
      </div>

      {localTime && <p className="contact-time">{localTime}</p>}
    </div>
  );
}

