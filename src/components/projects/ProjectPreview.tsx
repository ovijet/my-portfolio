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
          MERN
        </span>
      </div>

      {/* Variant UI graphic */}
      <div className="relative z-10 flex-1 flex items-center justify-center pt-3">
        {variant === "analytics" && (
          <div className="w-full space-y-2.5">
            <div className="grid grid-cols-3 gap-2">
              {["24.8k", "99.9%", "42ms"].map((v, idx) => (
                <div
                  key={v}
                  className="rounded-lg bg-[#111a2e]/90 border border-white/10 px-2.5 py-2"
                >
                  <div className="text-[9px] text-slate-400">
                    {idx === 0 ? "Users" : idx === 1 ? "API SLA" : "P95"}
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

        {variant === "commerce" && (
          <div className="w-full grid grid-cols-3 gap-2">
            {[
              { tag: "In Stock", price: "$89" },
              { tag: "Featured", price: "$129" },
              { tag: "New", price: "$64" },
            ].map((card, idx) => (
              <div
                key={card.tag}
                className="rounded-lg bg-[#111a2e] border border-white/10 p-2 space-y-1.5"
              >
                <div
                  className="h-11 rounded-md flex items-end p-1.5"
                  style={{
                    background:
                      idx === 1
                        ? "linear-gradient(135deg, rgba(45,212,191,0.35), rgba(56,189,248,0.22))"
                        : "rgba(255,255,255,0.06)",
                  }}
                >
                  <span className="text-[8.5px] font-semibold text-white/80">
                    {card.tag}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="h-1.5 w-1/2 rounded bg-white/20" />
                  <span className="text-[9.5px] font-bold text-[#5eead4]">
                    {card.price}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {variant === "realtime" && (
          <div className="w-full grid grid-cols-3 gap-2">
            {["Backlog", "In Progress", "Deployed"].map((col, idx) => (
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

        {variant === "auth" && (
          <div className="w-full rounded-xl bg-[#070c17] border border-white/10 p-3 font-mono text-[10px] leading-relaxed text-slate-300 space-y-1">
            <div>
              <span className="text-[#2dd4bf]">POST</span> /api/v1/auth/refresh
            </div>
            <div className="text-slate-400">
              ✓ Zod Schema · HttpOnly JWT Cookie
            </div>
            <div className="text-[#5eead4]">
              ✓ 200 OK · RBAC Middleware Verified
            </div>
          </div>
        )}

        {variant === "lms" && (
          <div className="w-full space-y-2">
            <div className="rounded-lg bg-[#111a2e]/90 border border-white/10 p-2.5 flex items-center justify-between">
              <div className="space-y-1">
                <div className="text-[10px] font-semibold text-white">
                  MERN Full-Stack Bootcamp
                </div>
                <div className="text-[9px] text-slate-400">
                  18 / 24 Lessons Completed
                </div>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-[#2dd4bf]/20 text-[#5eead4]">
                75%
              </span>
            </div>
            <div className="h-2 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-[#2dd4bf] to-[#38bdf8]" />
            </div>
          </div>
        )}

        {variant === "clinic" && (
          <div className="w-full rounded-xl bg-[#111a2e]/90 border border-[#2dd4bf]/25 p-2.5 space-y-2">
            <div className="flex items-center justify-between text-[10px]">
              <span className="font-semibold text-white">Dr. Appointment</span>
              <span className="px-2 py-0.5 rounded-full text-[9px] bg-[#2dd4bf]/20 text-[#5eead4]">
                Confirmed
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 text-center font-mono text-[9px]">
              <span className="py-1 rounded bg-white/5 text-slate-400">
                10:00 AM
              </span>
              <span className="py-1 rounded bg-[#2dd4bf] text-[#042f2e] font-bold">
                11:30 AM
              </span>
              <span className="py-1 rounded bg-white/5 text-slate-400">
                02:00 PM
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
