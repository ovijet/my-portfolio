"use client";

interface LogoProps {
  name: string;
  initials: string;
  onSelectHome?: () => void;
}

export function Logo({ name, initials, onSelectHome }: LogoProps) {
  return (
    <a
      href="#home"
      className="logo"
      aria-label={name}
      onClick={(e) => {
        if (onSelectHome) {
          e.preventDefault();
          onSelectHome();
        }
      }}
    >
      <svg
        width="44"
        height="44"
        viewBox="0 0 44 44"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="1"
          y="1"
          width="42"
          height="42"
          rx="12"
          fill="var(--surface)"
          stroke="var(--border-strong)"
          strokeWidth="1.25"
        />
        <text
          x="22"
          y="27"
          textAnchor="middle"
          fill="var(--accent)"
          fontFamily="var(--display)"
          fontSize="16"
          fontWeight="800"
          letterSpacing="-0.04em"
        >
          {initials}
        </text>
      </svg>

      {/* Festive twinkling string lights wrapped around the logo */}
      <svg
        className="logo-lights"
        viewBox="0 0 60 60"
        aria-hidden="true"
      >
        <path
          className="light-wire"
          d="M7 13 C19 4, 43 5, 51 17 C56 26, 45 36, 30 34 C19 32, 13 40, 14 53"
        />
        <path
          className="light-wire"
          d="M10 26 C22 22, 36 24, 47 32"
        />
        <g className="bulb bulb-1">
          <circle className="bulb-glow" cx="11" cy="11" r="4.2" fill="#2dd4bf" />
          <rect x="9.8" y="8.4" width="2.4" height="1.7" rx="0.5" fill="#1e293b" />
          <circle cx="11" cy="11.2" r="1.75" fill="#5eead4" />
        </g>
        <g className="bulb bulb-2">
          <circle className="bulb-glow" cx="26" cy="6.5" r="4.2" fill="#38bdf8" />
          <rect x="24.8" y="4" width="2.4" height="1.7" rx="0.5" fill="#1e293b" />
          <circle cx="26" cy="6.8" r="1.75" fill="#7dd3fc" />
        </g>
        <g className="bulb bulb-3">
          <circle className="bulb-glow" cx="43" cy="9.5" r="4.2" fill="#f59e0b" />
          <rect x="41.8" y="7" width="2.4" height="1.7" rx="0.5" fill="#1e293b" />
          <circle cx="43" cy="9.8" r="1.75" fill="#fcd34d" />
        </g>
        <g className="bulb bulb-4">
          <circle className="bulb-glow" cx="52" cy="21" r="4.2" fill="#818cf8" />
          <rect x="50.8" y="18.5" width="2.4" height="1.7" rx="0.5" fill="#1e293b" />
          <circle cx="52" cy="21.3" r="1.75" fill="#a5b4fc" />
        </g>
        <g className="bulb bulb-5">
          <circle className="bulb-glow" cx="43" cy="33" r="4.2" fill="#2dd4bf" />
          <rect x="41.8" y="30.5" width="2.4" height="1.7" rx="0.5" fill="#1e293b" />
          <circle cx="43" cy="33.3" r="1.75" fill="#5eead4" />
        </g>
        <g className="bulb bulb-6">
          <circle className="bulb-glow" cx="26" cy="24" r="4.2" fill="#38bdf8" />
          <rect x="24.8" y="21.5" width="2.4" height="1.7" rx="0.5" fill="#1e293b" />
          <circle cx="26" cy="24.3" r="1.75" fill="#7dd3fc" />
        </g>
        <g className="bulb bulb-7">
          <circle className="bulb-glow" cx="15" cy="40" r="4.2" fill="#f59e0b" />
          <rect x="13.8" y="37.5" width="2.4" height="1.7" rx="0.5" fill="#1e293b" />
          <circle cx="15" cy="40.3" r="1.75" fill="#fcd34d" />
        </g>
        <g className="bulb bulb-8">
          <circle className="bulb-glow" cx="14" cy="51" r="4.2" fill="#818cf8" />
          <rect x="12.8" y="48.5" width="2.4" height="1.7" rx="0.5" fill="#1e293b" />
          <circle cx="14" cy="51.3" r="1.75" fill="#a5b4fc" />
        </g>
      </svg>

      <span className="sr-only">{name}</span>
    </a>
  );
}
