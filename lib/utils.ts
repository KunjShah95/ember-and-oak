import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Aceternity-style class-name helper (shadcn `cn`). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
