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
    <section className="about" id="about">
      <div className="wrapper about-inner">
        <Reveal className="about-image">
          <div className="about-shape about-shape-1" aria-hidden="true" />
          <div className="about-shape about-shape-2" aria-hidden="true" />
          <div className="about-image-card" aria-hidden="true" />
          <Image
            src="/images/ovi.png"
            alt={`Illustration of ${name}`}
            width={420}
            height={420}
            draggable={false}
          />
        </Reveal>

        <Reveal className="about-content">
          <p className="section-label">{about.label}</p>
          <h2 className="section-heading">{about.heading}</h2>

          {about.paragraphs.map((paragraph, index) => (
            <p key={index} className="section-text">
              {paragraph}
            </p>
          ))}

          <div className="about-stats">
            {about.stats.map((stat) => (
              <div key={stat.label} className="about-stat">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

