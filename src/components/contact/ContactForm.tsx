"use client";

import { useState, type FormEvent } from "react";
import type { PortfolioData } from "@/config/portfolio";
import { MailCheckIcon } from "@/components/icons/Icons";

interface ContactFormProps {
  contact: PortfolioData["contact"];
  onToast: (message: string, type: "success" | "error") => void;
}

export function ContactForm({ contact, onToast }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMsg = message.trim();

    if (
      !trimmedName ||
      !trimmedMsg ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)
    ) {
      onToast(contact.validationError, "error");
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSent(true);
      setName("");
      setEmail("");
      setMessage("");
      onToast(contact.sentToast, "success");
    }, 550);
  };

  if (sent) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-start p-[clamp(22px,3vw,36px)] rounded-2xl border bg-white text-slate-900 border-slate-900/10 shadow-[0_20px_44px_-20px_rgba(15,23,42,0.24)] dark:bg-[#0b111e] dark:text-slate-100 dark:border-white/8 dark:shadow-[0_24px_48px_-20px_rgba(2,6,23,0.6)] animate-[modal-pop_0.3s_ease-out_both]"
      >
        <div
          aria-hidden="true"
          className="inline-flex items-center justify-center w-[52px] h-[52px] mb-[18px] rounded-full border bg-teal-600/10 border-teal-600/35 text-teal-700 dark:bg-[#2dd4bf]/10 dark:border-teal-400/35 dark:text-[#5eead4]"
        >
          <MailCheckIcon className="w-6 h-6" />
        </div>
        <p className="m-0 mb-2.5 font-display font-bold text-[clamp(26px,2.8vw,32px)] leading-[1.1] text-slate-900 dark:text-slate-100">
          {contact.successTitle}
        </p>
        <p className="m-0 mb-6 text-[15px] leading-[1.6] text-slate-600 dark:text-slate-300/75">
          {contact.successText}
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="inline-flex items-center justify-center px-[18px] py-[9px] rounded-full text-[13px] font-semibold border-0 cursor-pointer transition-all duration-200 bg-teal-600 text-white hover:bg-teal-700 dark:bg-[#2dd4bf] dark:text-[#042f2e] dark:hover:bg-[#5eead4] active:scale-95"
        >
          {contact.successReset}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="grid gap-4 p-[clamp(22px,3vw,36px)] rounded-2xl border bg-white text-slate-900 border-slate-900/10 shadow-[0_20px_44px_-20px_rgba(15,23,42,0.24)] dark:bg-[#0b111e] dark:text-slate-100 dark:border-white/8 dark:shadow-[0_24px_48px_-20px_rgba(2,6,23,0.6)]"
    >
      <div className="grid gap-1.5">
        <label
          htmlFor="contact-name"
          className="text-sm font-medium text-slate-700 dark:text-slate-300/80"
        >
          {contact.nameLabel}
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder={contact.namePlaceholder}
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full px-[15px] py-[13px] rounded-xl text-[14.5px] border-2 border-transparent outline-none transition-colors bg-slate-100 text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white dark:bg-[#131c2e] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#2dd4bf] dark:focus:bg-[#1b263d]"
        />
      </div>

      <div className="grid gap-1.5">
        <label
          htmlFor="contact-email"
          className="text-sm font-medium text-slate-700 dark:text-slate-300/80"
        >
          {contact.emailLabel}
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder={contact.emailPlaceholder}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full px-[15px] py-[13px] rounded-xl text-[14.5px] border-2 border-transparent outline-none transition-colors bg-slate-100 text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white dark:bg-[#131c2e] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#2dd4bf] dark:focus:bg-[#1b263d]"
        />
      </div>

      <div className="grid gap-1.5">
        <label
          htmlFor="contact-message"
          className="text-sm font-medium text-slate-700 dark:text-slate-300/80"
        >
          {contact.messageLabel}
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          placeholder={contact.messagePlaceholder}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          className="w-full px-[15px] py-[13px] rounded-xl text-[14.5px] border-2 border-transparent outline-none resize-y transition-colors bg-slate-100 text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white dark:bg-[#131c2e] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#2dd4bf] dark:focus:bg-[#1b263d]"
        />
      </div>

      <div>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center px-[26px] py-3 rounded-full text-sm font-semibold border-0 cursor-pointer transition-all duration-200 bg-teal-600 text-white hover:bg-teal-700 shadow-[0_8px_24px_-10px_rgba(13,148,136,0.55)] dark:bg-[#2dd4bf] dark:text-[#042f2e] dark:hover:bg-[#5eead4] dark:shadow-[0_8px_24px_-10px_rgba(45,212,191,0.55)] active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {submitting ? contact.sendingLabel : contact.submitLabel}
        </button>
      </div>

      <p className="m-0 text-[12.5px] leading-[1.5] text-slate-500 dark:text-slate-400">
        {contact.note}
      </p>
    </form>
  );
}
