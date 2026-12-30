"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { PortfolioData, ProjectCategory } from "@/config/portfolio";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "./ProjectCard";

interface ProjectsSectionProps {
  projects: PortfolioData["projects"];
  onSelectBlog?: () => void;
}

export function ProjectsSection({
  projects,
  onSelectBlog,
}: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectCategory>("all");
  const [rangeLabel, setRangeLabel] = useState("");
  const [progressWidth, setProgressWidth] = useState(50);
  const [progressLeft, setProgressLeft] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  const trackRef = useRef<HTMLUListElement | null>(null);
  const dragState = useRef({
    active: false,
    startX: 0,
    startScroll: 0,
  });

  const filteredItems = useMemo(
    () =>
      filter === "all"
        ? projects.items
        : projects.items.filter((item) => item.category === filter),
    [filter, projects.items]
  );

  const getCountForFilter = (id: ProjectCategory) =>
    id === "all"
      ? projects.items.length
      : projects.items.filter((item) => item.category === id).length;

  const updateMetrics = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const firstCard = track.querySelector<HTMLElement>("[data-card]");
    const gap = parseFloat(getComputedStyle(track).columnGap) || 20;
    const step = firstCard ? firstCard.getBoundingClientRect().width + gap : 1;
    const maxScroll = Math.max(track.scrollWidth - track.clientWidth, 0);
    const visibleCount = Math.max(1, Math.round(track.clientWidth / step));
    const total = filteredItems.length;
    const first = Math.min(total, Math.round(track.scrollLeft / step) + 1);
    const last = Math.min(total, first + visibleCount - 1);

    setRangeLabel(
      total > 0 ? `${first}–${last} ${projects.ofLabel} ${total}` : "0"
    );
    setProgressWidth(
      track.scrollWidth > 0
        ? Math.min(100, (track.clientWidth / track.scrollWidth) * 100)
        : 100
    );
    setProgressLeft(
      track.scrollWidth > 0 ? (track.scrollLeft / track.scrollWidth) * 100 : 0
    );
    setCanPrev(track.scrollLeft > 4);
    setCanNext(track.scrollLeft < maxScroll - 4);
  }, [filteredItems.length, projects.ofLabel]);

  useEffect(() => {
    const track = trackRef.current;
    if (track) track.scrollTo({ left: 0, behavior: "auto" });
    const frame = requestAnimationFrame(updateMetrics);
    return () => cancelAnimationFrame(frame);
  }, [filter, updateMetrics]);

  useEffect(() => {
    window.addEventListener("resize", updateMetrics, { passive: true });
    return () => window.removeEventListener("resize", updateMetrics);
  }, [updateMetrics]);

  const scrollByPage = (dir: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.querySelector<HTMLElement>("[data-card]");
    const gap = parseFloat(getComputedStyle(track).columnGap) || 20;
    const step = firstCard ? firstCard.getBoundingClientRect().width + gap : 360;
    const visible = Math.max(1, Math.floor(track.clientWidth / step));
    track.scrollBy({ left: dir * step * visible, behavior: "smooth" });
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLUListElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const track = trackRef.current;
    if (!track) return;
    dragState.current = {
      active: true,
      startX: event.clientX,
      startScroll: track.scrollLeft,
    };
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLUListElement>) => {
    if (!dragState.current.active || !trackRef.current) return;
    const dx = event.clientX - dragState.current.startX;
    if (Math.abs(dx) > 6 && !isDragging) {
      setIsDragging(true);
    }
    if (Math.abs(dx) > 6) {
      trackRef.current.scrollLeft = dragState.current.startScroll - dx;
    }
  };

  const stopDragging = () => {
    dragState.current.active = false;
    if (isDragging) {
      setIsDragging(false);
    }
  };

  return (
    <section
      id="projects"
      className="relative scroll-mt-[72px] py-[clamp(68px,8vw,96px)] overflow-hidden"
    >
      <div className="w-full max-w-[1200px] mx-auto px-[clamp(20px,4vw,72px)]">
        <Reveal>
          <p className="inline-block px-3 py-1 mb-2.5 rounded-full text-[13px] font-medium tracking-[0.01em] bg-teal-600/10 text-teal-700 border border-teal-600/25 dark:bg-[#2dd4bf]/10 dark:text-[#5eead4] dark:border-teal-400/25">
            {projects.label}
          </p>
          <h2 className="font-display font-extrabold text-[clamp(32px,4.4vw,56px)] leading-[1.04] tracking-[-0.035em] mb-3.5 text-slate-900 dark:text-slate-100">
            {projects.heading}
          </h2>
          <p className="text-[15.5px] leading-[1.75] max-w-[740px] mb-7 text-slate-600 dark:text-slate-200/75">
            {projects.intro}
          </p>
        </Reveal>

        <Reveal>
          <div
            className="flex flex-wrap gap-2 mb-[18px]"
            role="tablist"
            aria-label="Filter projects"
          >
            {projects.filters.map((pill) => {
              const active = filter === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(pill.id)}
                  className={`inline-flex items-center gap-[7px] px-3.5 py-[7px] rounded-full text-[13.5px] leading-[1.2] border cursor-pointer transition-all duration-200 ${
                    active
                      ? "bg-teal-600 border-teal-600 text-white font-semibold dark:bg-[#2dd4bf] dark:border-[#2dd4bf] dark:text-[#042f2e]"
                      : "bg-white border-slate-900/10 text-slate-600 font-medium hover:text-slate-950 hover:border-teal-600/40 dark:bg-[#131c2e] dark:border-slate-200/10 dark:text-slate-300/75 dark:hover:text-white dark:hover:border-teal-400/40"
                  }`}
                >
                  {pill.label}{" "}
                  <span className="text-[11.5px] tabular-nums opacity-75">
                    {getCountForFilter(pill.id)}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-[minmax(0,1fr)_auto_auto] max-sm:grid-cols-[minmax(0,1fr)_auto] items-center gap-y-4 gap-x-6 mb-[22px]">
            <div
              className="h-1 rounded-full overflow-hidden bg-slate-200 dark:bg-[#131c2e]"
              aria-hidden="true"
            >
              <span
                className="block h-full rounded-full bg-gradient-to-r from-teal-600 to-sky-600 dark:from-[#2dd4bf] dark:to-[#38bdf8] transition-all duration-200"
                style={{
                  width: `${progressWidth}%`,
                  marginLeft: `${progressLeft}%`,
                }}
              />
            </div>

            <p
              className="m-0 text-[13.5px] tabular-nums text-slate-500 dark:text-slate-400 max-sm:col-start-1 max-sm:row-start-2"
              aria-live="polite"
            >
              {rangeLabel}
            </p>

            <div className="flex gap-2 max-sm:col-start-2 max-sm:row-start-2">
              <button
                type="button"
                aria-label="Previous projects"
                disabled={!canPrev}
                onClick={() => scrollByPage(-1)}
                className="flex items-center justify-center w-10 h-10 rounded-full border cursor-pointer transition-all duration-200 bg-white border-slate-900/10 text-slate-900 hover:enabled:bg-teal-600 hover:enabled:border-teal-600 hover:enabled:text-white dark:bg-[#131c2e] dark:border-slate-200/10 dark:text-slate-100 dark:hover:enabled:bg-[#2dd4bf] dark:hover:enabled:border-[#2dd4bf] dark:hover:enabled:text-[#042f2e] active:enabled:scale-90 disabled:opacity-35 disabled:cursor-default"
              >
                <ChevronLeftIcon className="w-[18px] h-[18px]" />
              </button>
              <button
                type="button"
                aria-label="Next projects"
                disabled={!canNext}
                onClick={() => scrollByPage(1)}
                className="flex items-center justify-center w-10 h-10 rounded-full border cursor-pointer transition-all duration-200 bg-white border-slate-900/10 text-slate-900 hover:enabled:bg-teal-600 hover:enabled:border-teal-600 hover:enabled:text-white dark:bg-[#131c2e] dark:border-slate-200/10 dark:text-slate-100 dark:hover:enabled:bg-[#2dd4bf] dark:hover:enabled:border-[#2dd4bf] dark:hover:enabled:text-[#042f2e] active:enabled:scale-90 disabled:opacity-35 disabled:cursor-default"
              >
                <ChevronRightIcon className="w-[18px] h-[18px]" />
              </button>
            </div>
          </div>

          <ul
            ref={trackRef}
            tabIndex={0}
            aria-label="Projects carousel"
            onScroll={updateMetrics}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={stopDragging}
            onPointerCancel={stopDragging}
            onPointerLeave={stopDragging}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") {
                e.preventDefault();
                scrollByPage(1);
              } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                scrollByPage(-1);
              }
            }}
            className={`grid grid-flow-col auto-cols-[calc((100%-40px)/3)] max-[900px]:auto-cols-[calc((100%-20px)/2)] max-sm:auto-cols-[86%] gap-x-5 items-start overflow-x-auto overscroll-x-contain py-2.5 -my-2.5 list-none m-0 p-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
              isDragging
                ? "snap-none scroll-auto cursor-grabbing select-none"
                : "snap-x snap-mandatory scroll-smooth cursor-grab"
            }`}
          >
            {filteredItems.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onJumpToBlog={onSelectBlog}
              />
            ))}
          </ul>

          <div className="mt-6">
            <a
              href="#blog"
              onClick={(e) => {
                e.preventDefault();
                onSelectBlog?.();
              }}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-teal-700 dark:text-slate-400 dark:hover:text-[#5eead4] transition-colors no-underline"
            >
              <span>{projects.moreLinkLabel}</span>
              <ChevronRightIcon className="w-4 h-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
