"use client";

/**
 * HoverBorderGradient: Aceternity UI pattern.
 * A terracotta light travels around the border (CSS conic-gradient + @property rotation).
 * Used sparingly for the primary reservation CTA so it stays refined, not techy.
 */
import type { ReactNode, MouseEvent } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function HoverBorderGradient({
  children,
  href,
  className,
  onClick,
}: {
  children: ReactNode;
  href?: string;
  className?: string;
  onClick?: (e: MouseEvent) => void;
}) {
  const inner = (
    <span
      className="hbg-inner flex min-h-[50px] items-center justify-center gap-2.5 px-[30px] py-4 text-[12.5px] font-bold uppercase tracking-[0.16em] text-[#fff7ea] transition-colors duration-300 hover:bg-espresso2"
    >
      {children}
    </span>
  );

  return href ? (
    <Link href={href} onClick={onClick} className={cn("hover-border-gradient", className)}>
      {inner}
    </Link>
  ) : (
    <button type="button" onClick={onClick} className={cn("hover-border-gradient", className)}>
      {inner}
    </button>
  );
}
