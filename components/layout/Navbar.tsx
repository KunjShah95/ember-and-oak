"use client";

/**
 * Navigation: transparent over the hero, solid ivory on scroll.
 * Mobile menu: full-screen espresso overlay (Motion staggered links).
 */
import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const LINKS = [
  { label: "Our Story", href: "#story", id: "story" },
  { label: "Menu", href: "#menu", id: "menu" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Journal", href: "#journal", id: "journal" },
];

export function Navbar({ variant = "hero" }: { variant?: "hero" | "solid" }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const solid = variant === "solid" || scrolled;
  const prefix = variant === "solid" ? "/" : "";
  const { scrollYProgress } = useScroll();
  const progressX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const sectionIds = [
      "top",
      ...LINKS.map((l) => l.id),
      "signature",
      "seasonal",
      "private-dining",
      "reservations",
      "visit",
    ];
    // Whichever section crosses 45% of the viewport is "current". Checked once
    // per frame on scroll, so fast jumps never leave a stale highlight.
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.45;
      let current = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= line && r.bottom > line) {
          current = id;
          break;
        }
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 transition-[background-color,color,box-shadow] duration-500",
          open
            ? "z-[140] text-[#fff7ea]"
            : solid
              ? "z-[100] bg-ivory/[0.96] text-ink shadow-[inset_0_-1px_0_var(--color-line)] backdrop-blur-[10px]"
              : "z-[100] text-[#fff7ea]"
        )}
      >
        <div
          className={cn(
            "wrap-x flex items-center justify-between gap-6 transition-[padding] duration-500",
            solid ? "py-3.5" : "py-[22px]"
          )}
        >
          <Link href={variant === "solid" ? "/" : "#top"} aria-label="Ember and Oak home" className="flex flex-col leading-[1.1] no-underline">
            <span className="font-display text-[23px] tracking-[0.04em]">
              Ember <span className={cn("italic", solid && !open ? "text-terra" : "text-linen")}>&amp;</span> Oak
            </span>
            <span className="mt-[3px] text-[9.5px] font-bold uppercase tracking-[0.34em] opacity-75">
              Ahmedabad
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden gap-11 lg:flex">
            {LINKS.map((l) => (
              <Link
                key={l.id}
                href={`${prefix}${l.href}`}
                className={cn(
                  "group relative py-1.5 text-[12px] font-bold uppercase tracking-[0.2em] no-underline opacity-90 transition-opacity hover:opacity-100",
                  active === l.id && "opacity-100"
                )}
              >
                {l.label}
                <span
                  className={cn(
                    "absolute -bottom-0.5 left-0 h-px bg-current transition-all duration-300",
                    active === l.id ? "w-full" : "w-0 group-hover:w-full"
                  )}
                />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-6">
            <Link
              href={`${prefix}#visit`}
              className="hidden text-[12px] font-bold uppercase tracking-[0.2em] no-underline hover:underline hover:underline-offset-4 md:block"
            >
              Location
            </Link>
            <Link
              href={`${prefix}#reservations`}
              className={cn(
                "btn-base hidden min-h-[42px]! px-[22px]! py-[11px]! border-current bg-transparent text-inherit transition-colors sm:inline-flex",
                solid && !open && "border-terra bg-terra text-[#fff7ea] hover:bg-terradark"
              )}
            >
              Reservations
            </Link>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
              className="relative z-[130] flex h-11 w-11 flex-col items-center justify-center lg:hidden"
            >
              <span
                className={cn(
                  "block h-[1.6px] w-[26px] bg-current transition-transform duration-300",
                  open && "translate-y-[4.8px] rotate-45"
                )}
              />
              <span
                className={cn(
                  "mt-2 block h-[1.6px] w-[26px] bg-current transition-transform duration-300",
                  open && "-translate-y-[4.8px] rotate-[-45deg]"
                )}
              />
            </button>
          </div>
        </div>
        <motion.span
          aria-hidden="true"
          style={{ scaleX: progressX }}
          className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-terra via-linen to-terra"
        />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[120] flex flex-col justify-center bg-espresso px-7 pb-9 pt-24 text-cream"
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {[...LINKS, { label: "Location", href: "#visit", id: "visit" }].map((l, i) => (
                <motion.div
                  key={l.id}
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.07, duration: 0.5, ease: [0.22, 0.61, 0.21, 1] }}
                >
                  <Link
                    href={`${prefix}${l.href}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between border-b border-cream/15 py-3 font-display text-[clamp(2rem,9vw,3rem)] no-underline"
                  >
                    {l.label}
                    <ArrowRight size={22} className="text-terra" aria-hidden="true" />
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-9 flex flex-col items-start gap-5"
            >
              <Link href={`${prefix}#reservations`} onClick={() => setOpen(false)} className="btn-primary">
                Reserve a table
              </Link>
              <p className="m-0 text-sm leading-relaxed text-creammuted">
                Tue to Sun · Lunch &amp; dinner
                <br />
                VIP Road, near Sela, Ahmedabad
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
