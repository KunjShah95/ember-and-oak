"use client";

/**
 * EmberBurst: a one-shot shower of sparks for the reservation confirmation.
 * Runs once on mount for about a second, then stops completely.
 * Silent for reduced-motion visitors (renders nothing animated).
 */
import { useEffect, useRef } from "react";

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  decay: number;
  color: string;
}

const COLORS = ["#ff9a4d", "#d4602c", "#e8b48c", "#fff3d6"];

export function EmberBurst({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let raf = 0;
    let sparks: Spark[] = [];

    const resize = () => {
      canvas.width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      canvas.height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    const ox = w * 0.5;
    const oy = Math.max(40, h * 0.3);
    sparks = Array.from({ length: 52 }, () => {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.4;
      const speed = 1.1 + Math.random() * 3.1;
      return {
        x: ox,
        y: oy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        r: 0.8 + Math.random() * 1.7,
        life: 1,
        decay: 0.008 + Math.random() * 0.009,
        color: COLORS[Math.floor(Math.random() * COLORS.length)]!,
      };
    });

    const tick = () => {
      const cw = canvas.clientWidth;
      const ch = canvas.clientHeight;
      ctx.clearRect(0, 0, cw, ch);
      let alive = false;
      for (const p of sparks) {
        if (p.life <= 0) continue;
        alive = true;
        p.vy += 0.03;
        p.vx *= 0.985;
        p.vy *= 0.985;
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.decay;
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (alive) raf = requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, cw, ch);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={className ?? "pointer-events-none absolute inset-0 h-full w-full"}
    />
  );
}
