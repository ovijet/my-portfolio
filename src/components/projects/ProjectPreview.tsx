import type { ProjectItem } from "@/config/portfolio";

interface ProjectPreviewProps {
  variant: ProjectItem["previewVariant"];
  badge: string;
}

export function ProjectPreview({ variant, badge }: ProjectPreviewProps) {
  return (
    <div className="relative w-full h-full overflow-hidden bg-[#080d19] p-4 flex flex-col justify-between select-none">
      {/* Subtle backdrop aura */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 80% 20%, rgba(45,212,191,0.18), transparent 55%), radial-gradient(circle at 18% 85%, rgba(56,189,248,0.14), transparent 55%)",
        }}
      />

      {/* Top badge */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold bg-[rgba(45,212,191,0.14)] text-[#5eead4] border border-[rgba(45,212,191,0.3)]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2dd4bf]" />
          {badge}
        </span>
        <span className="text-[10px] font-mono text-[rgba(203,213,225,0.45)]">
          v2.4
        </span>
      </div>

      {/* Variant UI graphic */}
      <div className="relative z-10 flex-1 flex items-center justify-center pt-3">
        {variant === "analytics" && (
          <div className="w-full space-y-2.5">
            <div className="grid grid-cols-3 gap-2">
              {["24.8k", "99.4%", "0.4s"].map((v, idx) => (
                <div
                  key={v}
                  className="rounded-lg bg-[#111a2e]/90 border border-white/10 px-2.5 py-2"
                >
                  <div className="text-[9px] text-slate-400">
                    {idx === 0 ? "Active" : idx === 1 ? "Uptime" : "Latency"}
                  </div>
                  <div className="text-xs font-bold text-[#5eead4] mt-0.5">
                    {v}
                  </div>
                </div>
              ))}
            </div>
            <div className="h-16 rounded-lg bg-[#111a2e]/90 border border-white/10 p-2 flex items-end gap-1.5">
              {[38, 52, 44, 68, 61, 82, 74, 94, 88, 100].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-sm"
                  style={{
                    height: `${h}%`,
                    background:
                      i >= 7
                        ? "linear-gradient(180deg, #5eead4, #2dd4bf)"
                        : "rgba(56, 189, 248, 0.35)",
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {variant === "design-system" && (
          <div className="w-full space-y-2.5">
            <div className="flex gap-2">
              {["#0b111e", "#131c2e", "#2dd4bf", "#38bdf8", "#f1f5f9"].map(
                (swatch) => (
                  <div
                    key={swatch}
                    className="flex-1 h-10 rounded-lg border border-white/15 shadow-sm"
                    style={{ background: swatch }}
                  />
                )
              )}
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-[10px] font-semibold bg-[#2dd4bf] text-[#042f2e]">
                Primary
              </span>
              <span className="px-3 py-1 rounded-full text-[10px] font-semibold bg-[#2dd4bf]/15 text-[#5eead4] border border-[#2dd4bf]/40">
                Outline
              </span>
              <span className="px-3 py-1 rounded-full text-[10px] font-semibold bg-white/5 text-slate-300 border border-white/10">
                Ghost
              </span>
            </div>
          </div>
        )}

        {variant === "palette" && (
          <div className="w-full rounded-xl bg-[#0f1729] border border-[#2dd4bf]/30 p-2.5 shadow-lg space-y-1.5">
            <div className="flex items-center justify-between px-2 py-1 rounded-md bg-white/5 text-[10px] text-slate-300">
              <span>Search commands...</span>
              <span className="px-1.5 py-0.5 rounded bg-white/10 font-mono text-[9px]">
                ⌘K
              </span>
            </div>
            <div className="px-2 py-1.5 rounded-md bg-[#2dd4bf]/15 text-[10px] font-semibold text-[#5eead4] flex justify-between">
              <span>Jump to Projects</span>
              <span className="opacity-70">↵</span>
            </div>
            <div className="px-2 py-1 rounded-md text-[10px] text-slate-400">
              Switch Theme · Copy Email
            </div>
          </div>
        )}

        {variant === "commerce" && (
          <div className="w-full grid grid-cols-3 gap-2">
            {[0, 1, 2].map((card) => (
              <div
                key={card}
                className="rounded-lg bg-[#111a2e] border border-white/10 p-2 space-y-1.5"
              >
                <div
                  className="h-12 rounded-md"
                  style={{
                    background:
                      card === 1
                        ? "linear-gradient(135deg, rgba(45,212,191,0.35), rgba(56,189,248,0.2))"
                        : "rgba(255,255,255,0.06)",
                  }}
                />
                <div className="h-1.5 w-3/4 rounded bg-white/20" />
                <div className="h-1.5 w-1/2 rounded bg-[#2dd4bf]/60" />
              </div>
            ))}
          </div>
        )}

        {variant === "realtime" && (
          <div className="w-full grid grid-cols-3 gap-2">
            {["Todo", "Active", "Shipped"].map((col, idx) => (
              <div
                key={col}
                className="rounded-lg bg-[#111a2e]/90 border border-white/10 p-2 space-y-1.5"
              >
                <div className="text-[9px] font-semibold text-slate-400">
                  {col}
                </div>
                <div className="h-5 rounded bg-white/8 border border-white/10" />
                <div
                  className={`h-5 rounded border ${
                    idx === 1
                      ? "bg-[#2dd4bf]/15 border-[#2dd4bf]/40"
                      : "bg-white/5 border-white/5"
                  }`}
                />
              </div>
            ))}
          </div>
        )}

        {variant === "cli" && (
          <div className="w-full rounded-xl bg-[#070c17] border border-white/10 p-3 font-mono text-[10px] leading-relaxed text-slate-300 space-y-1">
            <div>
              <span className="text-[#2dd4bf]">$</span> npx canvas-fx init
            </div>
            <div className="text-slate-400">
              ✓ Offscreen crystal sprites (28×28)
            </div>
            <div className="text-[#5eead4]">
              ✓ 60 FPS · DPR 2x · Reduced-motion safe
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

