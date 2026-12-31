"use client";

import Image from "next/image";
import type { PortfolioData } from "@/config/portfolio";
import { Reveal } from "@/components/ui/Reveal";

interface AboutSectionProps {
  about: PortfolioData["about"];
  name: string;
}

export function AboutSection({ about, name }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative scroll-mt-[72px] py-[clamp(68px,8vw,96px)] bg-page-alt border-y border-slate-900/6 dark:border-slate-200/5 transition-colors duration-300"
    >
      <div className="w-full max-w-[1200px] mx-auto px-[clamp(20px,4vw,72px)] flex items-center gap-[clamp(36px,6vw,84px)] max-md:flex-col max-md:text-center">
        <Reveal className="relative shrink-0 w-[360px] max-md:w-full max-md:max-w-[300px] max-md:mx-auto">
          <div
            aria-hidden="true"
            className="absolute -top-4 -left-5 w-[72px] h-[72px] rounded-[20px] border border-brand/35 z-0"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-5 -right-[22px] w-[92px] h-[92px] rounded-[20px] bg-brand/10 border border-slate-900/10 dark:border-slate-200/10 z-0"
          />
          <div
            aria-hidden="true"
            className="absolute z-[1] left-[2%] right-[2%] top-[42%] bottom-0 rounded-3xl border border-brand/35 bg-gradient-to-b from-elevated to-card shadow-md"
          />
          <Image
            src="/images/ovi.png"
            alt={`Illustration of ${name}`}
            width={420}
            height={420}
            draggable={false}
            className="relative z-[2] block w-full h-auto select-none rounded-[28px] border border-brand/20 shadow-[0_20px_42px_-22px_rgba(15,23,42,0.25)] dark:rounded-none dark:border-0 dark:shadow-none dark:[mask-image:radial-gradient(ellipse_74%_80%_at_50%_45%,#000_62%,transparent_98%)]"
          />
        </Reveal>

        <Reveal className="flex-1 max-w-[660px] max-md:max-w-none">
          <p className="inline-block px-3 py-1 mb-2.5 rounded-full text-[13px] font-medium tracking-[0.01em] bg-brand/10 text-brand-strong border border-brand/25">
            {about.label}
          </p>

          <h2 className="font-display font-extrabold text-[clamp(32px,4.4vw,56px)] leading-[1.04] tracking-[-0.035em] mb-3.5 text-slate-900 dark:text-slate-100">
            {about.heading}
          </h2>

          {about.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="text-[15.5px] leading-[1.75] mb-3.5 max-w-[640px] max-md:max-w-none text-slate-600 dark:text-slate-200/75"
            >
              {paragraph}
            </p>
          ))}

          <div className="grid grid-cols-3 max-sm:grid-cols-1 gap-3 mt-6">
            {about.stats.map((stat) => (
              <div
                key={stat.label}
                className="px-[18px] py-4 rounded-2xl border bg-card border-slate-900/10 shadow-sm hover:border-brand/45 dark:border-slate-200/10 hover:-translate-y-0.5 transition-all duration-300"
              >
                <strong className="block font-display text-[clamp(24px,3vw,32px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-brand-strong">
                  {stat.value}
                </strong>
                <span className="block mt-1 text-[13px] text-slate-500 dark:text-slate-400">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
