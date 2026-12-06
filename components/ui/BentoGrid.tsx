"use client";

/**
 * BentoGrid: Aceternity UI pattern.
 * Asymmetric editorial grid of unequal cells. Here it organises the
 * "Experience" photography instead of forcing a three-column card row.
 */
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export function BentoGrid({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-5 md:auto-rows-[minmax(0,auto)] md:grid-cols-3",
        className
      )}
    >
      {children}
    </div>
  );
}

export function BentoGridItem({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 0.61, 0.21, 1] }}
      className={cn("group/bento overflow-hidden", className)}
    >
      {children}
    </motion.div>
  );
}
