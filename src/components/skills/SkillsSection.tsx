"use client";

import type { PortfolioData } from "@/config/portfolio";
import { Reveal } from "@/components/ui/Reveal";

interface SkillsSectionProps {
  skills: PortfolioData["skills"];
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  return (
    <section className="skills" id="skills">
      <div className="wrapper">
        <Reveal>
          <p className="section-label">{skills.label}</p>
          <h2 className="section-heading">{skills.heading}</h2>
        </Reveal>

        <Reveal className="stack">
          <div className="stack-bar" aria-hidden="true">
            <i />
            <i />
            <i />
            <span>
              {skills.terminalTitle}
              <span className="stack-winter">{skills.winterBadge}</span>
            </span>
          </div>

          <dl className="stack-code">
            {skills.groups.map((group) => (
              <div key={group.key} className="stack-row">
                <dt>{group.key}</dt>
                <dd>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

