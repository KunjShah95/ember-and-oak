"use client";

/**
 * ReadingProgress: a 3px terracotta bar at the very top of the viewport that
 * fills as the article is scrolled. Spring-smoothed, decorative only.
 */
import { motion, useScroll, useSpring } from "motion/react";

export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[160] h-[3px] origin-left bg-terra"
    />
  );
}
