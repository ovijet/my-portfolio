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
    <section
      id="contact"
      className="scroll-mt-[72px] pt-[clamp(68px,8vw,96px)] pb-[clamp(72px,10vw,130px)]"
    >
      <div className="w-full max-w-[1200px] mx-auto px-[clamp(20px,4vw,72px)]">
        <Reveal>
          <div className="grid grid-cols-2 max-[900px]:grid-cols-1 gap-[clamp(32px,5vw,64px)] items-start p-[clamp(28px,5vw,68px)] rounded-3xl bg-gradient-to-br from-brand to-brand-2 text-brand-ink shadow-2xl">
            <ContactInfo contact={contact} onToast={onToast} />
            <ContactForm contact={contact} onToast={onToast} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
