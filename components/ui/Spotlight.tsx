"use client";

/**
 * Spotlight: Aceternity UI pattern.
 * A warm radial highlight that follows the cursor inside the card.
 * Adapted for Ember & Oak: terracotta glow at low opacity, no colour noise.
 */
import { useRef, useState, type ReactNode, type MouseEvent } from "react";
import { cn } from "@/lib/utils";

export function Spotlight({
  children,
  className,
  color = "168, 78, 40",
  opacity = 0.1,
}: {
  children: ReactNode;
  className?: string;
  color?: string;
  opacity?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: -400, y: -400 });
  const [visible, setVisible] = useState(false);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      className={cn("group/spotlight relative", className)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-500"
        style={{
          opacity: visible ? opacity : 0,
          background: `radial-gradient(520px circle at ${pos.x}px ${pos.y}px, rgba(${color}, 0.55), transparent 65%)`,
        }}
      />
      {children}
    </div>
  );
}
