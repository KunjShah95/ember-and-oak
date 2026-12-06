"use client";

/**
 * ContainerScroll3D: Aceternity-style scroll-driven plane.
 * The wrapped panel starts tilted back in perspective (like a card lying on
 * a table) and settles flat, full-size and fully lit as it scrolls to the
 * centre of the viewport. Spring-smoothed so it trails the scroll wheel
 * instead of snapping to it. Reduced-motion visitors get the static panel.
 *
 * Children can use [transform:translateZ(Npx)] layers (with
 * [transform-style:preserve-3d] on their parent) to float above the plane.
 */
import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

const SPRING = { stiffness: 90, damping: 24, mass: 0.5 };

export function ContainerScroll3D({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });

  const rotateX = useSpring(useTransform(scrollYProgress, [0, 1], [20, 0]), SPRING);
  const scale = useSpring(useTransform(scrollYProgress, [0, 1], [1.06, 1]), SPRING);
  const opacity = useSpring(useTransform(scrollYProgress, [0, 0.55], [0.75, 1]), SPRING);
  const y = useSpring(useTransform(scrollYProgress, [0, 1], [70, 0]), SPRING);

  return (
    <div ref={ref} className={cn("relative [perspective:1400px]", className)}>
      <motion.div
        style={reduce ? undefined : { rotateX, scale, opacity, y }}
        className="origin-center [transform-style:preserve-3d]"
      >
        {children}
      </motion.div>
    </div>
  );
}
