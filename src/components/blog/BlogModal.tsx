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
      className="vcp-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="blog-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="vcp-dialog max-w-[640px] max-h-[82vh] flex flex-col">
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[var(--border)]">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.05em] text-[var(--accent-light)]">
              <span>{post.category}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[var(--text-muted)] normal-case font-medium">
                {post.date} · {post.readTime}
              </span>
            </div>
            <h3
              id="blog-modal-title"
              className="mt-2 text-xl sm:text-2xl font-bold leading-snug text-[var(--text)]"
            >
              {post.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="w-9 h-9 rounded-lg inline-flex items-center justify-center shrink-0 text-[var(--text-muted)] hover:bg-[var(--surface)] hover:text-[var(--text)] transition-colors cursor-pointer"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 py-5 overflow-y-auto space-y-4">
          <div className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border-strong)] flex items-baseline gap-4">
            <strong className="font-[var(--display)] text-2xl font-extrabold text-[var(--accent)] shrink-0">
              {post.metric}
            </strong>
            <span className="text-sm text-[var(--text-secondary)]">
              {post.metricLabel}
            </span>
          </div>

          {post.body.map((paragraph, idx) => (
            <p
              key={idx}
              className="m-0 text-[15px] leading-relaxed text-[var(--text-secondary)]"
            >
              {paragraph}
            </p>
          ))}

          <ul className="tags pt-2">
            {post.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

