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
      <div className="form-success" role="status" aria-live="polite">
        <div className="form-success-badge" aria-hidden="true">
          <MailCheckIcon className="w-6 h-6" />
        </div>
        <p className="form-success-title">{contact.successTitle}</p>
        <p>{contact.successText}</p>
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={() => setSent(false)}
        >
          {contact.successReset}
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="contact-name">{contact.nameLabel}</label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder={contact.namePlaceholder}
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      <div className="field">
        <label htmlFor="contact-email">{contact.emailLabel}</label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder={contact.emailPlaceholder}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <div className="field">
        <label htmlFor="contact-message">{contact.messageLabel}</label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          placeholder={contact.messagePlaceholder}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
      </div>

      <div>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={submitting}
        >
          {submitting ? contact.sendingLabel : contact.submitLabel}
        </button>
      </div>

      <p className="form-note">{contact.note}</p>
    </form>
  );
}

