"use client";

import { useEffect, useRef } from "react";

interface Snowflake {
  x: number;
  y: number;
  size: number;
  vy: number;
  vx: number;
  phase: number;
  freq: number;
  rot: number;
  vrot: number;
  alpha: number;
  variant: 0 | 1;
}

function createSnowflakeSprite(variant: 0 | 1, color: string): HTMLCanvasElement {
  const sc = document.createElement("canvas");
  const dim = 28;
  sc.width = dim;
  sc.height = dim;

  const sctx = sc.getContext("2d");
  if (!sctx) return sc;

  sctx.translate(dim / 2, dim / 2);
  sctx.strokeStyle = color;
  sctx.lineCap = "round";
  sctx.lineWidth = variant === 0 ? 1.6 : 1.4;

  const arm = 10.5;
  for (let i = 0; i < 6; i++) {
    sctx.save();
    sctx.rotate((i * Math.PI) / 3);
    sctx.beginPath();
    sctx.moveTo(0, 0);
    sctx.lineTo(0, -arm);
    sctx.moveTo(0, -arm * 0.55);
    sctx.lineTo(-2.6, -arm * 0.78);
    sctx.moveTo(0, -arm * 0.55);
    sctx.lineTo(2.6, -arm * 0.78);

    if (variant === 1) {
      sctx.moveTo(0, -arm * 0.3);
      sctx.lineTo(-1.8, -arm * 0.45);
      sctx.moveTo(0, -arm * 0.3);
      sctx.lineTo(1.8, -arm * 0.45);
    }

    sctx.stroke();
    sctx.restore();
  }

  return sc;
}

function readBrandColors(): [string, string] {
  const styles = getComputedStyle(document.documentElement);
  const c1 = styles.getPropertyValue("--brand").trim() || "#0d9488";
  const c2 = styles.getPropertyValue("--brand-2").trim() || "#0284c7";
  return [c1, c2];
}

export function SnowfallBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const darkSprites: [HTMLCanvasElement, HTMLCanvasElement] = [
      createSnowflakeSprite(0, "#ffffff"),
      createSnowflakeSprite(1, "#ffffff"),
    ];

    const buildLightSprites = (): [HTMLCanvasElement, HTMLCanvasElement] => {
      const [c1, c2] = readBrandColors();
      return [createSnowflakeSprite(0, c1), createSnowflakeSprite(1, c2)];
    };

    let lightSprites = buildLightSprites();
    let isLight = document.documentElement.dataset.theme === "light";
    let width = 0;
    let height = 0;
    let dpr = 1;
    const flakes: Snowflake[] = [];
    let rafId = 0;
    let lastTime = performance.now();

    const makeFlake = (randomY: boolean): Snowflake => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -10,
      size: 4.5 + Math.random() * 4.5,
      vy: 18 + Math.random() * 26,
      vx: (Math.random() - 0.5) * 9,
      phase: Math.random() * Math.PI * 2,
      freq: 0.5 + Math.random() * 0.8,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.8,
      alpha: 0.18 + Math.random() * 0.3,
      variant: Math.random() < 0.5 ? 0 : 1,
    });

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = Math.min(140, Math.max(64, Math.floor(width / 11)));
      while (flakes.length < target) flakes.push(makeFlake(true));
      if (flakes.length > target) flakes.length = target;
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      ctx.clearRect(0, 0, width, height);

      const activeSprites = isLight ? lightSprites : darkSprites;
      const alphaFactor = isLight ? 0.82 : 1;

      for (let i = 0; i < flakes.length; i++) {
        const flake = flakes[i];
        flake.phase += flake.freq * dt;
        flake.x += (flake.vx + Math.sin(flake.phase) * 12) * dt;
        flake.y += flake.vy * dt;
        flake.rot += flake.vrot * dt;

        if (flake.y > height + 10) {
          flake.y = -10;
          flake.x = Math.random() * width;
        } else if (flake.x < -10) {
          flake.x = width + 10;
        } else if (flake.x > width + 10) {
          flake.x = -10;
        }

        ctx.save();
        ctx.globalAlpha = flake.alpha * alphaFactor;
        ctx.translate(flake.x, flake.y);
        ctx.rotate(flake.rot);
        ctx.drawImage(
          activeSprites[flake.variant],
          -flake.size / 2,
          -flake.size / 2,
          flake.size,
          flake.size
        );
        ctx.restore();
      }

      rafId = requestAnimationFrame(tick);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const themeObserver = new MutationObserver(() => {
      isLight = document.documentElement.dataset.theme === "light";
      lightSprites = buildLightSprites();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "data-palette"],
    });

    resize();
    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <>
      {/* Ambient aurora / palette-tinted radial backdrops */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-100 transition-colors duration-300"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 15% 0%, color-mix(in srgb, var(--brand) 10%, transparent), transparent 65%), radial-gradient(ellipse 60% 45% at 88% 12%, color-mix(in srgb, var(--brand-2) 9%, transparent), transparent 65%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[200px] z-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 100% at 50% 0%, color-mix(in srgb, var(--brand-strong) 8%, transparent), transparent 72%)",
        }}
      />
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-[60] motion-reduce:hidden"
        aria-hidden="true"
      />
    </>
  );
}
