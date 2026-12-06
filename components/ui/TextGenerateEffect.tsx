"use client";

/**
 * TextGenerateEffect: Aceternity UI pattern.
 * Words resolve from blur + opacity, one after another.
 * Used once, for the hero supporting line.
 */
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export function TextGenerateEffect({
  words,
  className,
  delay = 0,
}: {
  words: string;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const tokens = words.split(" ");

  if (reduce) return <p className={className}>{words}</p>;

  return (
    <p className={className} aria-label={words}>
      {tokens.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          aria-hidden="true"
          initial={{ opacity: 0, filter: "blur(6px)", y: 6 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 0.55, delay: delay + i * 0.045, ease: [0.22, 0.61, 0.21, 1] }}
          className={cn("inline-block")}
        >
          {word}
          {i < tokens.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </p>
  );
}
