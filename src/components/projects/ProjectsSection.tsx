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

    const firstCard = track.querySelector<HTMLElement>(".shot");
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
    const firstCard = track.querySelector<HTMLElement>(".shot");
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
    <section className="projects" id="projects">
      <div className="wrapper">
        <Reveal>
          <p className="section-label">{projects.label}</p>
          <h2 className="section-heading">{projects.heading}</h2>
          <p className="section-text projects-intro">{projects.intro}</p>
        </Reveal>

        <Reveal>
          <div
            className="projects-filter"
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
                  className={`filter-pill${active ? " is-active" : ""}`}
                  onClick={() => setFilter(pill.id)}
                >
                  {pill.label}{" "}
                  <span className="filter-count">
                    {getCountForFilter(pill.id)}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="carousel-bar">
            <div className="carousel-progress" aria-hidden="true">
              <span
                style={{
                  width: `${progressWidth}%`,
                  marginLeft: `${progressLeft}%`,
                }}
              />
            </div>

            <p className="carousel-count" aria-live="polite">
              {rangeLabel}
            </p>

            <div className="carousel-buttons">
              <button
                type="button"
                className="car-btn"
                aria-label="Previous projects"
                disabled={!canPrev}
                onClick={() => scrollByPage(-1)}
              >
                <ChevronLeftIcon className="w-[18px] h-[18px]" />
              </button>
              <button
                type="button"
                className="car-btn"
                aria-label="Next projects"
                disabled={!canNext}
                onClick={() => scrollByPage(1)}
              >
                <ChevronRightIcon className="w-[18px] h-[18px]" />
              </button>
            </div>
          </div>

          <ul
            ref={trackRef}
            className={`shots${isDragging ? " is-dragging" : ""}`}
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
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--accent-light)] transition-colors no-underline"
              onClick={(e) => {
                e.preventDefault();
                onSelectBlog?.();
              }}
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

