"use client";

/**
 * TextReveal: Aceternity-style scroll-linked word reveal. Each word fades
 * from faint to full as the paragraph travels through the viewport.
 * Reduced-motion visitors get the plain statement, fully visible.
 */
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";

function Word({
  children,
  progress,
  range,
  emphasis,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  emphasis?: boolean;
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className={emphasis ? "italic text-terra" : undefined}>
      {children}
    </motion.span>
  );
}

export function TextReveal({
  text,
  className,
  emphasisWords = [],
}: {
  text: string;
  className?: string;
  emphasisWords?: string[];
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.4"],
  });
  const words = text.split(" ");

  if (reduce) {
    return <p className={className}>{text}</p>;
  }

  return (
    <p ref={ref} className={`flex flex-wrap justify-center gap-x-[0.3em] ${className ?? ""}`}>
      {words.map((word, i) => (
        <Word
          key={`${word}-${i}`}
          progress={scrollYProgress}
          range={[i / words.length, (i + 1) / words.length]}
          emphasis={emphasisWords.includes(word)}
        >
          {word}
        </Word>
      ))}
    </p>
  );
}
