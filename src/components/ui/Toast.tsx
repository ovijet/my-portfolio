"use client";

import { useEffect } from "react";
import { CloseIcon, TickIcon } from "@/components/icons/Icons";

export interface ToastMessage {
  id: number;
  message: string;
  type: "success" | "error";
}

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export function Toast({ toast, onDismiss }: ToastProps) {
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(onDismiss, 3600);
    return () => window.clearTimeout(timer);
  }, [toast, onDismiss]);

  if (!toast) return null;

  const isError = toast.type === "error";
  const accentColor = isError ? "#f87171" : "#2dd4bf";

  return (
    <div className="toast-region" role="status" aria-live="polite">
      <div key={toast.id} className="toast-card">
        <span
          className="w-6 h-6 rounded-full grid place-items-center shrink-0"
          style={{
            background: accentColor,
            color: isError ? "#1f0909" : "#042f2e",
          }}
        >
          {isError ? (
            <CloseIcon className="w-3.5 h-3.5" />
          ) : (
            <TickIcon className="w-3.5 h-3.5" />
          )}
        </span>

        <p className="m-0 text-[13.5px] font-medium leading-snug">
          {toast.message}
        </p>

        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="w-6 h-6 rounded-full grid place-items-center text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-white/10 transition-colors cursor-pointer"
        >
          <CloseIcon className="w-3.5 h-3.5" />
        </button>

        <span
          className="toast-progress"
          style={{ background: accentColor }}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

