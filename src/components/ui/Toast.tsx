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

  return (
    <div
      className="fixed z-[260] top-[76px] right-5 max-w-[min(380px,calc(100vw-28px))] w-full pointer-events-none"
      role="status"
      aria-live="polite"
    >
      <div
        key={toast.id}
        className="pointer-events-auto relative grid grid-cols-[auto_1fr_auto] items-center gap-3 pt-3.5 pr-3.5 pb-[18px] pl-4 rounded-2xl overflow-hidden backdrop-blur-xl animate-[modal-pop_0.25s_ease-out_both] bg-white/95 text-slate-900 border border-teal-600/30 shadow-[0_18px_42px_rgba(15,23,42,0.16)] dark:bg-[#131c2e]/95 dark:text-slate-100 dark:border-teal-400/35 dark:shadow-[0_22px_48px_rgba(2,6,23,0.65)]"
      >
        <span
          className={`w-6 h-6 rounded-full grid place-items-center shrink-0 ${
            isError
              ? "bg-red-400 text-red-950"
              : "bg-teal-600 text-white dark:bg-[#2dd4bf] dark:text-[#042f2e]"
          }`}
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
          className="w-6 h-6 rounded-full grid place-items-center text-slate-500 hover:text-slate-900 hover:bg-slate-900/10 dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/10 transition-colors cursor-pointer"
        >
          <CloseIcon className="w-3.5 h-3.5" />
        </button>

        <span
          aria-hidden="true"
          className={`absolute left-3.5 right-3.5 bottom-1.5 h-[3px] rounded-full origin-left animate-[toast-shrink_3.6s_linear_forwards] ${
            isError ? "bg-red-400" : "bg-teal-600 dark:bg-[#2dd4bf]"
          }`}
        />
      </div>
    </div>
  );
}
