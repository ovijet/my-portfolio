import type { SkillCategoryId, SkillIconId } from "@/config/portfolio";

export function CategoryIcon({
  id,
  className = "w-[18px] h-[18px]",
}: {
  id: SkillCategoryId;
  className?: string;
}) {
  switch (id) {
    case "frontend":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M7 8l-4 4l4 4" />
          <path d="M17 8l4 4l-4 4" />
          <path d="M14 4l-4 16" />
        </svg>
      );
    case "backend":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="7" rx="2" />
          <rect x="3" y="13" width="18" height="7" rx="2" />
          <path d="M7 7.5h.01" />
          <path d="M7 16.5h.01" />
        </svg>
      );
    case "database":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <ellipse cx="12" cy="6" rx="8" ry="3" />
          <path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6" />
          <path d="M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
        </svg>
      );
    case "tools":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      );
  }
}

export function SkillIcon({
  id,
  className = "w-7 h-7 shrink-0",
}: {
  id: SkillIconId;
  className?: string;
}) {
  const cls = className;

  switch (id) {
    case "react":
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <circle cx="16" cy="16" r="2.7" fill="#61DAFB" />
          <g fill="none" stroke="#61DAFB" strokeWidth="1.7">
            <ellipse cx="16" cy="16" rx="12" ry="4.8" />
            <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(60 16 16)" />
            <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(120 16 16)" />
          </g>
        </svg>
      );

    case "nextjs":
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <circle
            cx="16"
            cy="16"
            r="13"
            className="fill-slate-900 dark:fill-white"
          />
          <path
            d="M11.4 22V10.5l11.4 14.2M20.6 10.5v7.4"
            className="stroke-white dark:stroke-[#0b111e]"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      );

    case "typescript":
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="4" fill="#3178C6" />
          <text
            x="16.5"
            y="23"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="13.5"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            TS
          </text>
        </svg>
      );

    case "javascript":
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="4" fill="#F7DF1E" />
          <text
            x="17"
            y="23"
            textAnchor="middle"
            fill="#111827"
            fontSize="13.5"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            JS
          </text>
        </svg>
      );

    case "tailwind":
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <path
            fill="#38BDF8"
            d="M16 8.5c-3.6 0-5.85 1.8-6.75 5.4 1.35-1.8 2.92-2.47 4.72-2.02 1.03.26 1.76 1 2.57 1.83C17.87 15.06 19.4 16.6 22.75 16.6c3.6 0 5.85-1.8 6.75-5.4-1.35 1.8-2.92 2.47-4.72 2.02-1.03-.26-1.76-1-2.57-1.83C20.88 10.04 19.35 8.5 16 8.5zM9.25 16.6c-3.6 0-5.85 1.8-6.75 5.4 1.35-1.8 2.92-2.47 4.72-2.02 1.03.26 1.76 1 2.57 1.83C11.12 23.16 12.65 24.7 16 24.7c3.6 0 5.85-1.8 6.75-5.4-1.35 1.8-2.92 2.47-4.72 2.02-1.03-.26-1.76-1-2.57-1.83C14.13 18.14 12.6 16.6 9.25 16.6z"
          />
        </svg>
      );

    case "redux":
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <g fill="none" stroke="#9F7AEA" strokeWidth="1.9" strokeLinecap="round">
            <path d="M21 19.5c2.8-1 4.2-3.7 3.2-6.5-1.2-3.2-5.4-4.5-9.5-3.2" />
            <path d="M11 19.5c-2.8-1-4.2-3.7-3.2-6.5 1.2-3.2 5.4-4.5 9.5-3.2" />
            <path d="M16 10c-2.5-2.2-5.6-1.7-7.1 1.1-1.6 3-.2 7.2 3.3 9.7 2.8 2 6.8 2 9.4-.4" />
          </g>
          <circle cx="16" cy="9.5" r="2.2" fill="#9F7AEA" />
          <circle cx="10.2" cy="20.2" r="2.2" fill="#9F7AEA" />
          <circle cx="21.8" cy="20.2" r="2.2" fill="#9F7AEA" />
        </svg>
      );

    case "html5":
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <path fill="#E34F26" d="M5 4l2 21.5L16 28l9-2.5L27 4H5z" />
          <path
            fill="#ffffff"
            d="M10.2 9.5h11.6l-.4 3.3h-7.8l.3 3.1h7.2l-.8 7.5-4.3 1.2-4.3-1.2-.3-3.2h3l.2 1.5 1.4.4 1.4-.4.2-2.6h-6.6l-.8-9.6z"
          />
        </svg>
      );

    case "css3":
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <path fill="#1572B6" d="M5 4l2 21.5L16 28l9-2.5L27 4H5z" />
          <path
            fill="#ffffff"
            d="M10 9.5h12l-.4 3.2-5.6 2.3h5.3l-.7 7.8-4.6 1.3-4.6-1.3-.3-3.2h3l.2 1.4 1.7.5 1.7-.5.2-2.7h-6.5l-.3-3 5.5-2.3H10.3l-.3-3.5z"
          />
        </svg>
      );

    case "nodejs":
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <path
            d="M16 3.5l11 6.3v12.4l-11 6.3-11-6.3V9.8L16 3.5z"
            fill="none"
            stroke="#539E43"
            strokeWidth="2"
          />
          <text
            x="16"
            y="19.5"
            textAnchor="middle"
            fill="#68B856"
            fontSize="10.5"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            JS
          </text>
        </svg>
      );

    case "express":
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <text
            x="16"
            y="21.5"
            textAnchor="middle"
            className="fill-slate-800 dark:fill-slate-200"
            fontSize="18"
            fontWeight="300"
            fontFamily="system-ui, sans-serif"
            letterSpacing="-0.04em"
          >
            ex
          </text>
        </svg>
      );

    case "restapi":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#A855F7"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cls}
          aria-hidden="true"
        >
          <path d="M7 10h14l-4-4" />
          <path d="M17 14H3l4 4" />
        </svg>
      );

    case "jwt":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#F472B6"
          strokeWidth={2.1}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cls}
          aria-hidden="true"
        >
          <circle cx="15.5" cy="8.5" r="4" />
          <path d="M12.5 11.5L5 19" />
          <path d="M7 17l2 2" />
          <path d="M9.5 14.5l2 2" />
        </svg>
      );

    case "zod":
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <path
            d="M8.5 7h15L28 13.5 16 26 4 13.5 8.5 7z"
            fill="none"
            stroke="#3B82F6"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path
            d="M11 12.5h10l-7.5 6.5H21"
            fill="none"
            stroke="#60A5FA"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "firebase":
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <path
            d="M8.5 23.5L11.5 6l5 9.2 4.2-4.2 3.3 12.5L16 28l-7.5-4.5z"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M16 14.8c2.2 2.4 3.5 4.4 3.5 6.4a3.5 3.5 0 1 1-7 0c0-2 1.3-4 3.5-6.4z"
            fill="#FBBF24"
          />
        </svg>
      );

    case "mongodb":
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <path
            fill="#47A248"
            d="M16 4c3.8 4.4 5.8 8.6 5.8 13.1 0 4.4-2.1 7.6-5.3 9.5-.2.1-.5.1-.5.1s-.3 0-.5-.1c-3.2-1.9-5.3-5.1-5.3-9.5C10.2 12.6 12.2 8.4 16 4z"
          />
          <path
            d="M16 10v17.5"
            stroke="#A7F3D0"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case "postgresql":
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <path
            d="M9 11.5c0-3.5 3.1-6 7-6s7 2.5 7 6c0 4-1.5 7.5-3.2 10.2-.6 1-1.8 1.3-2.5.3-.5-.8-.8-2.2-.8-3.8"
            fill="none"
            stroke="#60A5FA"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M11 11.5c-2.5.3-4 2.4-3.7 5.2.3 2.5 2 4.3 4.2 4.8"
            fill="none"
            stroke="#3B82F6"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="13.5" cy="11.5" r="1.2" fill="#93C5FD" />
        </svg>
      );

    case "mongoose":
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <path
            d="M6 19.5c2.2-4 5.5-5.5 9.8-5.5 4.2 0 7.4 1.6 10.2 5.2-2.8-1-5.6-.8-7.8.4-1.5.8-2.8.8-4.4 0-2.2-1.2-5-1.3-7.8-.1z"
            fill="#EF4444"
          />
          <circle cx="21" cy="15.5" r="1.1" fill="#FCA5A5" />
        </svg>
      );

    case "sql":
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7.5" ry="2.8" fill="#60A5FA" />
          <path
            d="M4.5 6v5.2c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V6"
            fill="none"
            stroke="#60A5FA"
            strokeWidth="2"
          />
          <path
            d="M4.5 11.2v5.3c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8v-5.3"
            fill="none"
            stroke="#3B82F6"
            strokeWidth="2"
          />
        </svg>
      );

    case "git":
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <rect
            x="6.5"
            y="6.5"
            width="19"
            height="19"
            rx="3.2"
            transform="rotate(45 16 16)"
            fill="#F05032"
          />
          <circle cx="16" cy="11.5" r="1.8" fill="#ffffff" />
          <circle cx="16" cy="20.5" r="1.8" fill="#ffffff" />
          <circle cx="20.5" cy="16" r="1.8" fill="#ffffff" />
          <path
            d="M16 11.5v9M16 12.5l4.5 3.5"
            stroke="#ffffff"
            strokeWidth="1.7"
          />
        </svg>
      );

    case "github":
      return (
        <svg
          viewBox="0 0 24 24"
          className={`${cls} fill-slate-900 dark:fill-white`}
          aria-hidden="true"
        >
          <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.9 1.56 2.36 1.11 2.94.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.35 9.35 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2z" />
        </svg>
      );

    case "postman":
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <circle cx="16" cy="16" r="12" fill="#FF6C37" />
          <path
            d="M11.5 20.5l9-9m0 0h-5.5m5.5 0v5.5"
            stroke="#ffffff"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      );

    case "vscode":
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <path
            fill="#007ACC"
            d="M23.5 4.5L11.8 15.2 7 11.5 4.5 13l4.6 3-4.6 3L7 20.5l4.8-3.7L23.5 27.5l4-1.8V6.3l-4-1.8zm0 5.5v12l-7.2-6 7.2-6z"
          />
        </svg>
      );

    case "figma":
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <path d="M12 5h4v7h-4a3.5 3.5 0 1 1 0-7z" fill="#F24E1E" />
          <path d="M16 5h4a3.5 3.5 0 1 1 0 7h-4V5z" fill="#FF7262" />
          <path d="M12 12h4v7h-4a3.5 3.5 0 1 1 0-7z" fill="#A259FF" />
          <circle cx="19.5" cy="15.5" r="3.5" fill="#1ABCFE" />
          <path d="M12 19h4v3.5a3.5 3.5 0 1 1-3.5-3.5H12z" fill="#0ACF83" />
        </svg>
      );

    case "vercel":
      return (
        <svg
          viewBox="0 0 32 32"
          className={`${cls} fill-slate-900 dark:fill-white`}
          aria-hidden="true"
        >
          <path d="M16 6l12 20H4L16 6z" />
        </svg>
      );

    case "vite":
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <path
            d="M17.8 4L8 17.5h6.6L13 28l11-14.2h-6.8L17.8 4z"
            fill="#A855F7"
          />
          <path
            d="M17.8 4L14.6 17.5h6.8L17.8 4z"
            fill="#FACC15"
            opacity="0.85"
          />
        </svg>
      );

    case "axios":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#8B5CF6"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cls}
          aria-hidden="true"
        >
          <path d="M9 19V5l-3 3" />
          <path d="M15 5v14l3-3" />
        </svg>
      );
  }
}

