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
        className="flex flex-col items-start p-[clamp(22px,3vw,36px)] rounded-2xl border bg-card text-slate-900 border-slate-900/10 shadow-xl dark:bg-page dark:text-slate-100 dark:border-white/8 animate-[modal-pop_0.3s_ease-out_both]"
      >
        <div
          aria-hidden="true"
          className="inline-flex items-center justify-center w-[52px] h-[52px] mb-[18px] rounded-full border bg-brand/10 border-brand/35 text-brand-strong"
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
          className="inline-flex items-center justify-center px-[18px] py-[9px] rounded-full text-[13px] font-semibold border-0 cursor-pointer transition-all duration-200 bg-brand text-brand-ink hover:opacity-90 active:scale-95"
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
      className="grid gap-4 p-[clamp(22px,3vw,36px)] rounded-2xl border bg-card text-slate-900 border-slate-900/10 shadow-xl dark:bg-page dark:text-slate-100 dark:border-white/8"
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
          className="w-full px-[15px] py-[13px] rounded-xl text-[14.5px] border-2 border-transparent outline-none transition-colors bg-page-alt text-slate-900 placeholder:text-slate-400 focus:border-brand focus:bg-card dark:bg-card dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-elevated"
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
          className="w-full px-[15px] py-[13px] rounded-xl text-[14.5px] border-2 border-transparent outline-none transition-colors bg-page-alt text-slate-900 placeholder:text-slate-400 focus:border-brand focus:bg-card dark:bg-card dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-elevated"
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
          className="w-full px-[15px] py-[13px] rounded-xl text-[14.5px] border-2 border-transparent outline-none resize-y transition-colors bg-page-alt text-slate-900 placeholder:text-slate-400 focus:border-brand focus:bg-card dark:bg-card dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-elevated"
        />
      </div>

      <div>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center px-[26px] py-3 rounded-full text-sm font-semibold border-0 cursor-pointer transition-all duration-200 bg-brand text-brand-ink hover:opacity-90 shadow-md active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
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
