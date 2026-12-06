"use client";

/**
 * Reveal: Motion (framer-motion successor) scroll reveal.
 * One orchestrated fade-up per element as it enters the viewport.
 * Respects prefers-reduced-motion via useReducedMotion.
 */
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "span";
}) {
  const reduce = useReducedMotion();
  const Comp = as === "span" ? motion.span : motion.div;

  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.85, delay, ease: [0.22, 0.61, 0.21, 1] }}
    >
      {children}
    </Comp>
  );
}
