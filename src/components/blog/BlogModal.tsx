"use client";

import { useEffect } from "react";
import type { BlogPost } from "@/config/portfolio";
import { CloseIcon } from "@/components/icons/Icons";

interface BlogModalProps {
  post: BlogPost | null;
  closeLabel: string;
  onClose: () => void;
}

export function BlogModal({ post, closeLabel, onClose }: BlogModalProps) {
  useEffect(() => {
    if (!post) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [post, onClose]);

  if (!post) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="blog-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[200] flex items-start justify-center px-4 pt-[min(10vh,84px)] pb-6 bg-slate-900/45 dark:bg-[#050912]/75 backdrop-blur-sm animate-[modal-fade_0.14s_ease_both]"
    >
      <div className="w-full max-w-[640px] max-h-[82vh] flex flex-col rounded-2xl overflow-hidden border bg-white text-slate-900 border-slate-900/12 shadow-[0_24px_64px_rgba(15,23,42,0.22)] dark:bg-[#0f1729] dark:text-slate-100 dark:border-teal-300/20 dark:shadow-[0_24px_64px_rgba(2,6,23,0.65)] animate-[modal-pop_0.18s_ease-out_both]">
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-slate-900/10 dark:border-slate-200/10">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.05em] text-teal-700 dark:text-[#5eead4]">
              <span>{post.category}</span>
              <span aria-hidden="true">·</span>
              <span className="text-slate-500 dark:text-slate-400 normal-case font-medium">
                {post.date} · {post.readTime}
              </span>
            </div>
            <h3
              id="blog-modal-title"
              className="mt-2 font-display text-xl sm:text-2xl font-bold leading-snug text-slate-900 dark:text-slate-100"
            >
              {post.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="w-9 h-9 rounded-lg inline-flex items-center justify-center shrink-0 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-[#131c2e] dark:hover:text-white transition-colors cursor-pointer"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 py-5 overflow-y-auto space-y-4">
          <div className="p-4 rounded-xl flex items-baseline gap-4 border bg-[#f6f9fc] border-teal-600/30 dark:bg-[#131c2e] dark:border-teal-400/35">
            <strong className="font-display text-2xl font-extrabold text-teal-700 dark:text-[#2dd4bf] shrink-0">
              {post.metric}
            </strong>
            <span className="text-sm text-slate-600 dark:text-slate-300">
              {post.metricLabel}
            </span>
          </div>

          {post.body.map((paragraph, idx) => (
            <p
              key={idx}
              className="m-0 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300/80"
            >
              {paragraph}
            </p>
          ))}

          <ul className="flex flex-wrap gap-1.5 pt-2 list-none m-0 p-0">
            {post.tags.map((tag) => (
              <li
                key={tag}
                className="px-2.5 py-0.5 text-xs rounded-full bg-slate-100 border border-slate-900/10 text-slate-700 dark:bg-[#131c2e] dark:border-slate-200/10 dark:text-slate-300"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
