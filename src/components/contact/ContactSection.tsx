"use client";

import type { PortfolioData } from "@/config/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { ContactInfo } from "./ContactInfo";
import { ContactForm } from "./ContactForm";

interface ContactSectionProps {
  contact: PortfolioData["contact"];
  onToast: (message: string, type: "success" | "error") => void;
}

export function ContactSection({ contact, onToast }: ContactSectionProps) {
  return (
    <section className="contact" id="contact">
      <div className="wrapper">
        <Reveal>
          <div className="contact-panel">
            <ContactInfo contact={contact} onToast={onToast} />
            <ContactForm contact={contact} onToast={onToast} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

