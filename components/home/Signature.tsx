"use client";

/**
 * Signature dishes: Aceternity "Apple cards" carousel.
 *
 * Tall photo cards in a horizontal, snap-scrolling track that bleeds off the
 * right edge of the page (the first card aligns with the content column).
 * Prev/next buttons page through and disable at either end; touch, trackpad
 * and keyboard scrolling all work natively. Each card opens the shared dish
 * dialog. Cards rise in with a short stagger as the track enters view.
 */
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { CATEGORY_LABELS, dishById } from "@/lib/data";
import { inr } from "@/lib/utils";
import { useDishes } from "@/components/dishes/DishDialog";
import { Reveal } from "@/components/ui/Reveal";

const FEATURED = [
  "paneer-tikka",
  "smoked-baingan",
  "wood-flatbread",
  "tandoor-corn",
  "mushroom-risotto",
  "chocolate-tart",
];

export function Signature() {
  const { openDish } = useDishes();
  const reduce = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setAtStart(el.scrollLeft < 8);
    setAtEnd(el.scrollLeft + el.clientWidth > el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const page = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.querySelector<HTMLElement>("[data-card]");
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.offsetWidth + 20) * 2, behavior: reduce ? "auto" : "smooth" });
  };

  const dishes = FEATURED.map((id) => dishById(id)!).filter(Boolean);

  return (
    <section
      id="signature"
      aria-labelledby="signature-heading"
      className="overflow-x-clip border-y border-linesoft bg-parchment py-[clamp(84px,10vw,148px)]"
    >
      <div className="wrap-x">
        <Reveal>
          <div className="mb-[clamp(36px,5vw,56px)] grid gap-x-10 gap-y-5 border-t border-line pt-7 lg:grid-cols-12 lg:items-end">
            <p className="eyebrow-label lg:col-span-12">
              <span className="section-index">02</span>Signature dishes
            </p>
            <h2
              id="signature-heading"
              className="font-display text-[clamp(2.3rem,5vw,4rem)] font-normal leading-[1.02] tracking-[-0.015em] lg:col-span-7"
            >
              From the fire,
              <br />
              <em className="font-light italic text-terra">to your table.</em>
            </h2>
            <div className="flex flex-wrap items-end justify-between gap-5 lg:col-span-5 lg:col-start-8 lg:pb-2">
              <p className="m-0 max-w-[36ch] text-[15.5px] text-muted">
                The plates we return to again and again.{" "}
                <Link href="#menu" className="border-b border-line text-terra no-underline hover:border-terra">
                  See the full menu
                </Link>
                .
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => page(-1)}
                  disabled={atStart}
                  aria-label="Previous dishes"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/25 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-ivory disabled:pointer-events-none disabled:opacity-30"
                >
                  <ArrowLeft size={18} strokeWidth={1.6} />
                </button>
                <button
                  type="button"
                  onClick={() => page(1)}
                  disabled={atEnd}
                  aria-label="Next dishes"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/25 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-ivory disabled:pointer-events-none disabled:opacity-30"
                >
                  <ArrowRight size={18} strokeWidth={1.6} />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <div
        ref={track}
        onScroll={update}
        tabIndex={0}
        role="region"
        aria-label="Signature dishes, scroll horizontally"
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-6 outline-none [scroll-padding-left:max(20px,calc((100vw-1340px)/2))] focus-visible:ring-2 focus-visible:ring-terra/40"
        style={{ paddingLeft: "max(20px, calc((100vw - 1340px) / 2))", paddingRight: "max(20px, calc((100vw - 1340px) / 2))" }}
      >
        {dishes.map((dish, i) => (
          <motion.button
            key={dish.id}
            data-card
            type="button"
            onClick={() => openDish(dish.id)}
            aria-haspopup="dialog"
            initial={reduce ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: i * 0.07, ease: [0.22, 0.61, 0.21, 1] }}
            className="group relative aspect-[3/4] w-[78vw] flex-none snap-start overflow-hidden rounded-[4px] bg-espresso text-left shadow-[0_30px_60px_-36px_rgba(33,23,18,0.6)] sm:w-[340px] lg:w-[380px]"
          >
            <Image
              src={dish.image!}
              alt={dish.name}
              fill
              sizes="(max-width: 640px) 78vw, 380px"
              className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,0.61,0.21,1)] group-hover:scale-[1.06]"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(to_top,rgba(22,14,9,0.9)_0%,rgba(22,14,9,0.35)_40%,rgba(22,14,9,0.05)_65%,rgba(22,14,9,0.35)_100%)]"
            />
            <span className="absolute left-6 top-6 text-[11px] font-bold uppercase tracking-[0.2em] text-cream/85">
              {CATEGORY_LABELS[dish.category]}
            </span>
            <span className="absolute inset-x-0 bottom-0 p-6">
              <span className="block font-display text-[clamp(1.5rem,2.2vw,1.85rem)] leading-[1.1] text-[#fff7ea]">
                {dish.name}
              </span>
              <span className="mt-2 block max-w-[30ch] text-[14px] leading-snug text-cream/80">{dish.description}</span>
              <span className="mt-4 flex items-center justify-between border-t border-cream/20 pt-4">
                <span className="font-display text-[19px] text-linen">{inr(dish.price)}</span>
                <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-cream">
                  View dish
                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </span>
            </span>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
