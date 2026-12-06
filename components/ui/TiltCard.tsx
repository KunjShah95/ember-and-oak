"use client";

/**
 * TiltCard: subtle CSS-3D tilt that follows the cursor (spring physics via Motion).
 * Max rotation is deliberately small so photography feels physical, not playful.
 * Disabled for reduced-motion visitors and on touch pointers.
 *
 * `glare` adds a travelling light pool over the surface (Aceternity-style):
 * a soft radial highlight that tracks the cursor and fades in on hover.
 *
 * Children keep their 3D depth only if the chain preserves it: give the
 * direct child [transform-style:preserve-3d] and float layers with
 * [transform:translateZ(Npx)].
 */
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useState, type ReactNode, type MouseEvent } from "react";
import { cn } from "@/lib/utils";

export function TiltCard({
  children,
  max = 5,
  className,
  glare = false,
}: {
  children: ReactNode;
  max?: number;
  className?: string;
  glare?: boolean;
}) {
  const reduce = useReducedMotion();
  const [glareVisible, setGlareVisible] = useState(false);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 160, damping: 18, mass: 0.4 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 160, damping: 18, mass: 0.4 });
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const glareBg = useMotionTemplate`radial-gradient(480px circle at ${gx}% ${gy}%, rgba(255, 244, 214, 0.22), transparent 65%)`;

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rotateX.set(-(py - 0.5) * max * 2);
    rotateY.set((px - 0.5) * max * 2);
    gx.set(px * 100);
    gy.set(py * 100);
  };

  const onLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    setGlareVisible(false);
  };

  return (
    <motion.div
      onMouseMove={onMove}
      onMouseEnter={() => setGlareVisible(true)}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className={cn("relative [transform-style:preserve-3d]", className)}
    >
      {children}
      {glare && (
        <motion.div
          aria-hidden="true"
          style={{ background: glareBg }}
          className={cn(
            "pointer-events-none absolute inset-0 z-20 transition-opacity duration-500",
            glareVisible ? "opacity-100" : "opacity-0"
          )}
        />
      )}
    </motion.div>
  );
}
