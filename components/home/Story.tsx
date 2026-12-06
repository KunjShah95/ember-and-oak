"use client";

/**
 * Our story: Aceternity "sticky scroll reveal".
 *
 * Four chapters scroll on the left. On desktop the photo panel on the right
 * stays pinned and crossfades to the chapter currently crossing the middle
 * of the viewport; a thin rail shows progress through the four. On mobile
 * each chapter carries its own photo inline, so nothing is hidden.
 */
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { IMAGES } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const u = (id: string) => `https://images.unsplash.com/photo-${id}?q=80&w=1100&auto=format&fit=crop`;

const CHAPTERS = [
  {
    title: "Cooked over fire",
    text: "The kitchen is built around a single wood fire. Oak and charcoal, no gas shortcuts for the fire dishes. Aubergines go straight into the coals, paneer takes its crust on a hot iron, and corn chars on the cob until the kernels blister.",
    image: IMAGES.fireCooking,
    alt: "A chef plating under warm heat lamps at the Ember and Oak pass",
    caption: "Finishing plates at the pass",
  },
  {
    title: "Pure vegetarian, eggless",
    text: "No meat, fish or egg comes into this kitchen, and our cheeses are set with vegetarian rennet. Paneer is made in-house every morning. Several dishes can be cooked Jain, without onion, garlic or root vegetables, in pans kept only for them.",
    image: u("1567188040759-fb8a883dc6d8"),
    alt: "Paneer tikka with charred peppers on a hot iron plate",
    caption: "House paneer, off the fire",
  },
  {
    title: "Written by the market",
    text: "Every Monday we walk the market before we write the menu. Winter squash and mustard greens, summer mangoes and okra, citrus when the nights turn cool. Whatever looks alive decides what we cook that week. Whatever does not, waits.",
    image: IMAGES.market,
    alt: "Radishes, tomatoes, carrots and greens from the morning market",
    caption: "Monday's market haul",
  },
  {
    title: "Unhurried hospitality",
    text: "We keep the room calm and the service unhurried. Tables are set for conversation, dishes arrive when they are ready, and there has never been a reason to rush a meal. It is the kind of place neighbourhoods grow around.",
    image: IMAGES.interiorWide,
    alt: "The Ember and Oak dining room set for evening service",
    caption: "The room before dinner",
  },
];

export function Story() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const reduce = useReducedMotion();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const current = CHAPTERS[active] ?? CHAPTERS[0]!;

  return (
    <section id="story" aria-labelledby="story-heading" className="bg-ivory py-[clamp(84px,10vw,148px)]">
      <div className="wrap-x">
        <Reveal>
          <div className="mb-[clamp(40px,6vw,72px)] grid gap-x-10 gap-y-5 border-t border-line pt-7 lg:grid-cols-12 lg:items-end">
            <p className="eyebrow-label lg:col-span-12">
              <span className="section-index">01</span>Our story
            </p>
            <h2
              id="story-heading"
              className="font-display text-[clamp(2.3rem,5vw,4rem)] font-normal leading-[1.02] tracking-[-0.015em] lg:col-span-7"
            >
              Rooted in ingredients.
              <br />
              <em className="font-light italic text-terra">Driven by fire.</em>
            </h2>
            <p className="m-0 max-w-[46ch] text-[15.5px] text-muted lg:col-span-5 lg:col-start-8 lg:pb-2">
              Ember &amp; Oak began with a simple idea: cook fewer things, and cook them well. Four
              things shape every plate.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* chapters */}
          <div className="lg:col-span-5">
            {CHAPTERS.map((c, i) => (
              <div
                key={c.title}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                data-index={i}
                className="flex flex-col justify-center border-t border-line py-10 first:border-t-0 first:pt-0 lg:min-h-[68vh] lg:py-0"
              >
                <div className="relative mb-7 aspect-[4/3] overflow-hidden rounded-[3px] lg:hidden">
                  <Image src={c.image} alt={c.alt} fill sizes="90vw" className="object-cover" />
                </div>
                <p
                  className={cn(
                    "m-0 font-display text-[15px] tabular-nums transition-colors duration-500",
                    active === i ? "text-terra" : "text-faint"
                  )}
                >
                  0{i + 1} / 0{CHAPTERS.length}
                </p>
                <h3
                  className={cn(
                    "mb-4 mt-3 font-display text-[clamp(1.7rem,3vw,2.4rem)] font-normal leading-[1.1] transition-colors duration-500",
                    active === i ? "text-ink" : "text-ink lg:text-ink/35"
                  )}
                >
                  {c.title}
                </h3>
                <p
                  className={cn(
                    "m-0 max-w-[48ch] text-[16.5px] leading-[1.75] transition-colors duration-500",
                    active === i ? "text-charcoal" : "text-charcoal lg:text-charcoal/40"
                  )}
                >
                  {c.text}
                </p>
              </div>
            ))}
            <Link href="#experience" className="text-link-arrow mt-4">
              Inside the dining room <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          {/* pinned photo (desktop) */}
          <div className="hidden lg:col-span-6 lg:col-start-7 lg:block">
            <div className="sticky top-[110px]">
              <div className="relative h-[min(72vh,680px)] overflow-hidden rounded-[3px] bg-espresso shadow-[0_40px_90px_-40px_rgba(33,23,18,0.55)]">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={current.image}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease: [0.22, 0.61, 0.21, 1] }}
                    className="absolute inset-0"
                  >
                    <Image src={current.image} alt={current.alt} fill sizes="640px" className="object-cover" />
                  </motion.div>
                </AnimatePresence>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(to_top,rgba(24,15,10,0.7),transparent)]"
                />
                <p className="absolute bottom-5 left-6 m-0 font-display text-[18px] italic text-[#fff7ea]">
                  {current.caption}
                </p>
              </div>
              {/* progress rail */}
              <div className="mt-5 grid grid-cols-4 gap-2" aria-hidden="true">
                {CHAPTERS.map((c, i) => (
                  <span key={c.title} className="h-[2px] overflow-hidden bg-line">
                    <span
                      className={cn(
                        "block h-full bg-terra transition-transform duration-700 ease-[cubic-bezier(0.22,0.61,0.21,1)] origin-left",
                        i <= active ? "scale-x-100" : "scale-x-0"
                      )}
                    />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
