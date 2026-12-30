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
    const lightSprites: [HTMLCanvasElement, HTMLCanvasElement] = [
      createSnowflakeSprite(0, "#0ea5e9"),
      createSnowflakeSprite(1, "#0d9488"),
    ];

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
      const alphaFactor = isLight ? 0.85 : 1;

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
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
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
      {/* Ambient aurora / frost radial backdrops */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_70%_50%_at_15%_0%,rgba(13,148,136,0.08),transparent_65%),radial-gradient(ellipse_60%_45%_at_88%_12%,rgba(2,132,199,0.07),transparent_65%)] dark:bg-[radial-gradient(ellipse_70%_50%_at_15%_0%,rgba(45,212,191,0.07),transparent_65%),radial-gradient(ellipse_60%_45%_at_88%_12%,rgba(56,189,248,0.065),transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[200px] z-0 bg-[radial-gradient(ellipse_80%_100%_at_50%_0%,rgba(14,165,233,0.08),transparent_72%)] dark:bg-[radial-gradient(ellipse_80%_100%_at_50%_0%,rgba(94,234,212,0.06),transparent_72%)]"
      />
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-[60] motion-reduce:hidden"
        aria-hidden="true"
      />
    </>
  );
}
