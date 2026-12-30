"use client";

import type { PortfolioData } from "@/config/portfolio";
import { Reveal } from "@/components/ui/Reveal";

interface SkillsSectionProps {
  skills: PortfolioData["skills"];
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  return (
    <section
      id="skills"
      className="relative scroll-mt-[72px] py-[clamp(68px,8vw,96px)] bg-[#edf3f8] dark:bg-[#0f1729] border-y border-slate-900/6 dark:border-slate-200/5"
    >
      <div className="w-full max-w-[1200px] mx-auto px-[clamp(20px,4vw,72px)]">
        <Reveal>
          <p className="inline-block px-3 py-1 mb-2.5 rounded-full text-[13px] font-medium tracking-[0.01em] bg-teal-600/10 text-teal-700 border border-teal-600/25 dark:bg-[#2dd4bf]/10 dark:text-[#5eead4] dark:border-teal-400/25">
            {skills.label}
          </p>
          <h2 className="font-display font-extrabold text-[clamp(32px,4.4vw,56px)] leading-[1.04] tracking-[-0.035em] mb-3.5 text-slate-900 dark:text-slate-100">
            {skills.heading}
          </h2>
        </Reveal>

        {/* Developer terminal card stays dark for crisp code contrast in both themes */}
        <Reveal className="mt-8 overflow-hidden rounded-[20px] bg-[#0f172a] dark:bg-[#070c17] border border-teal-600/35 dark:border-teal-400/35 shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)] dark:shadow-[inset_0_1px_0_rgba(94,234,212,0.16),0_24px_48px_-28px_rgba(2,6,23,0.85)]">
          <div
            aria-hidden="true"
            className="flex items-center gap-2 px-4 py-3 bg-[#1e293b] dark:bg-[#131c2e] border-b border-white/10"
          >
            <i className="w-[11px] h-[11px] rounded-full bg-[#ff5f57]" />
            <i className="w-[11px] h-[11px] rounded-full bg-[#febc2e]" />
            <i className="w-[11px] h-[11px] rounded-full bg-[#28c840]" />
            <span className="ml-2.5 font-mono text-[13px] text-slate-400">
              {skills.terminalTitle}
              <span className="text-[#5eead4]/85">{skills.winterBadge}</span>
            </span>
          </div>

          <dl className="m-0 px-7 py-6 max-sm:px-[18px] max-sm:py-5 font-mono text-[15.5px] max-sm:text-[13.5px] leading-[1.9] text-slate-400">
            <div>{"{"}</div>
            {skills.groups.map((group, groupIdx) => {
              const isLastGroup = groupIdx === skills.groups.length - 1;
              return (
                <div
                  key={group.key}
                  className="pl-[4ch] -indent-[2ch]"
                >
                  <dt className="inline">
                    <span>&quot;</span>
                    <span className="text-[#5eead4]">{group.key}</span>
                    <span>&quot;: </span>
                  </dt>
                  <dd className="inline m-0">
                    <ul className="inline list-none p-0 m-0">
                      <span>[</span>
                      {group.items.map((item, itemIdx) => {
                        const isLastItem = itemIdx === group.items.length - 1;
                        return (
                          <li
                            key={item}
                            className={`inline-block indent-0 whitespace-nowrap text-slate-100 ${
                              isLastItem ? "" : "mr-[1ch]"
                            }`}
                          >
                            <span className="text-slate-400">&quot;</span>
                            {item}
                            <span className="text-slate-400">
                              {isLastItem
                                ? isLastGroup
                                  ? '"]'
                                  : '"],'
                                : '",'}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </dd>
                </div>
              );
            })}
            <div>{"}"}</div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
