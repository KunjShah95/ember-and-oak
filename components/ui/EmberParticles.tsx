"use client";

/**
 * EmberParticles: lightweight canvas sparks rising through the hero image.
 * Depth is faked with per-particle size, speed, and alpha. Pauses offscreen,
 * disabled entirely for reduced-motion visitors. No WebGL cost.
 */
import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
  phase: number;
  alpha: number;
}

export function EmberParticles({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let running = true;
    let particles: Particle[] = [];
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Pre-rendered glow sprite: hot core, orange halo. Cheaper than shadowBlur per spark.
    const sprite = document.createElement("canvas");
    const S = 64;
    sprite.width = sprite.height = S;
    const sctx = sprite.getContext("2d");
    if (sctx) {
      const g = sctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
      g.addColorStop(0, "rgba(255, 236, 200, 1)");
      g.addColorStop(0.18, "rgba(255, 170, 90, 0.95)");
      g.addColorStop(0.45, "rgba(230, 110, 50, 0.35)");
      g.addColorStop(1, "rgba(200, 80, 30, 0)");
      sctx.fillStyle = g;
      sctx.fillRect(0, 0, S, S);
    }

    const resize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(70, Math.floor((w * h) / 28000));
      particles = Array.from({ length: count }, () => spawn(w, h, true));
    };

    const spawn = (w: number, h: number, anywhere = false): Particle => {
      const depth = 0.35 + Math.random() * 0.65;
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : h + 12,
        r: 0.6 + depth * 1.9,
        speed: (0.18 + Math.random() * 0.55) * depth,
        drift: 10 + Math.random() * 26,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.25 + depth * 0.5,
      };
    };

    const tick = (t: number) => {
      if (!running) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (const p of particles) {
        p.y -= p.speed;
        const x = p.x + Math.sin(t * 0.0006 + p.phase) * p.drift * 0.02;
        if (p.y < -14) Object.assign(p, spawn(w, h));
        const flicker = 0.72 + Math.sin(t * 0.004 + p.phase * 3) * 0.28;
        // fade out as sparks climb toward the top third
        const life = Math.min(1, Math.max(0, p.y / (h * 0.35)));
        const size = p.r * 7;
        ctx.globalAlpha = p.alpha * flicker * life;
        ctx.drawImage(sprite, x - size / 2, p.y - size / 2, size, size);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      raf = requestAnimationFrame(tick);
    };

    resize();
    raf = requestAnimationFrame(tick);
    window.addEventListener("resize", resize);

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true;
        if (visible && !running) {
          running = true;
          raf = requestAnimationFrame(tick);
        } else if (!visible && running) {
          running = false;
          cancelAnimationFrame(raf);
        }
      },
      { threshold: 0.02 }
    );
    io.observe(canvas);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      io.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
