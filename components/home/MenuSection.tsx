"use client";

/**
 * Full menu: category filtering + live search, editorial list layout.
 * Motion `layout` animates items as the filter changes; an explicit
 * empty state appears when nothing matches.
 */
import { useMemo, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { ArrowUpRight, Search, X } from "lucide-react";
import { CATEGORY_LABELS, DISHES, type Dish, type DishCategory } from "@/lib/data";
import { inr } from "@/lib/utils";
import { useDishes } from "@/components/dishes/DishDialog";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type Filter = "all" | DishCategory;

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "small", label: "Small plates" },
  { id: "fire", label: "From the fire" },
  { id: "mains", label: "Mains" },
  { id: "desserts", label: "Desserts" },
  { id: "drinks", label: "Drinks" },
];

export function MenuSection() {
  const { openDish } = useDishes();
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [jainOnly, setJainOnly] = useState(false);
  const [preview, setPreview] = useState<Dish | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 170, damping: 24, mass: 0.4 });
  const sy = useSpring(py, { stiffness: 170, damping: 24, mass: 0.4 });

  const onListMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    const rect = listRef.current?.getBoundingClientRect();
    if (!rect) return;
    px.set(e.clientX - rect.left);
    py.set(e.clientY - rect.top);
  };

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DISHES.filter((d) => {
      const matchesCat = filter === "all" || d.category === filter;
      const matchesQ =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q) ||
        (q === "jain" && !!d.jain);
      return matchesCat && matchesQ && (!jainOnly || !!d.jain);
    });
  }, [filter, query, jainOnly]);

  const reset = () => {
    setFilter("all");
    setQuery("");
    setJainOnly(false);
  };

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="bg-ivory py-[clamp(84px,10vw,148px)]"
    >
      <div className="wrap-x">
        <Reveal>
          <div className="mb-[clamp(44px,6vw,76px)] grid gap-x-10 gap-y-5 border-t border-line pt-7 lg:grid-cols-12 lg:items-end">
            <p className="eyebrow-label lg:col-span-12"><span className="section-index">03</span>The menu</p>
            <h2
              id="menu-heading"
              className="font-display text-[clamp(2.3rem,5vw,4rem)] font-normal leading-[1.02] tracking-[-0.015em] lg:col-span-7"
            >
              Cooked simply,
              <br />
              <em className="font-light italic text-terra">served warmly.</em>
            </h2>
            <p className="m-0 max-w-[46ch] lg:col-span-5 lg:col-start-8 lg:pb-2 text-[15.5px] text-muted">
              Everything we cook is vegetarian and eggless. The menu changes with the market,
              often weekly. Tap any dish for details.
            </p>
          </div>
        </Reveal>

        <div className="sticky top-[60px] z-30 -mx-2 mb-3.5 border-y border-line bg-ivory/95 px-2 py-[14px] backdrop-blur-md">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter menu by category">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === f.id}
                  onClick={() => setFilter(f.id)}
                  className={cn(
                    "border-b-2 border-transparent px-3 py-2 text-[11.5px] font-bold uppercase tracking-[0.16em] transition-colors",
                    filter === f.id ? "border-terra text-terra" : "text-muted hover:text-ink"
                  )}
                >
                  {f.label}
                </button>
              ))}
              <button
                type="button"
                aria-pressed={jainOnly}
                onClick={() => setJainOnly((v) => !v)}
                className={cn(
                  "border-b-2 border-transparent px-3 py-2 text-[11.5px] font-bold uppercase tracking-[0.16em] transition-colors sm:ml-3 sm:border-l sm:border-l-line sm:pl-5",
                  jainOnly ? "border-b-terra text-terra" : "text-muted hover:text-ink"
                )}
              >
                Jain only
              </button>
            </div>
            <label className="flex min-w-[220px] flex-1 items-center gap-2.5 border-b border-transparent pb-1 transition-colors focus-within:border-terra focus-within:text-terra sm:max-w-[320px] max-sm:w-full">
              <span className="sr-only">Search the menu</span>
              <Search size={16} strokeWidth={1.8} aria-hidden="true" className="flex-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search a dish or ingredient…"
                autoComplete="off"
                className="w-full border-none bg-transparent text-[14.5px] text-ink outline-none"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery("")}
                  className="flex h-6 w-6 flex-none items-center justify-center rounded-full text-muted transition-colors hover:bg-terra/10 hover:text-terra"
                >
                  <X size={14} aria-hidden="true" />
                </button>
              )}
            </label>
          </div>
        </div>

        <p className="mb-2 mt-[18px] min-h-[1.4em] text-[12px] uppercase tracking-[0.14em] text-faint" aria-live="polite">
          {visible.length === 0
            ? "No dishes match"
            : `${visible.length} dish${visible.length === 1 ? "" : "es"} · ${filter === "all" ? "Full menu" : CATEGORY_LABELS[filter as DishCategory]}`}
        </p>

        {visible.length > 0 ? (
          <div ref={listRef} onMouseMove={onListMove} onMouseLeave={() => setPreview(null)} className="relative">
          {!reduce && (
            <motion.div
              style={{ x: sx, y: sy }}
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 z-20 hidden lg:block"
            >
              <div className="-translate-x-1/2 -translate-y-[112%] -rotate-2">
                <motion.div
                  animate={{ opacity: preview?.image ? 1 : 0, scale: preview?.image ? 1 : 0.92 }}
                  transition={{ duration: 0.3, ease: [0.22, 0.61, 0.21, 1] }}
                  className="relative h-[170px] w-[270px] overflow-hidden rounded-[3px] border-4 border-parchment shadow-[0_30px_70px_rgba(24,15,10,0.35)]"
                >
                  <AnimatePresence mode="popLayout">
                    {preview?.image && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <motion.img
                        key={preview.id}
                        src={preview.image}
                        alt=""
                        initial={{ opacity: 0, scale: 1.08 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 0.61, 0.21, 1] }}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>
            </motion.div>
          )}
          <motion.div layout className="grid md:grid-cols-2 md:gap-x-[clamp(40px,6vw,96px)]">
            <AnimatePresence mode="popLayout">
              {visible.map((dish) => (
                <motion.button
                  key={dish.id}
                  layout
                  type="button"
                  onClick={() => openDish(dish.id)}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.35, ease: [0.22, 0.61, 0.21, 1] }}
                  onMouseEnter={() => setPreview(dish.image ? dish : null)}
                  className="group block w-full border-b border-linesoft px-1 py-[22px] text-left transition-colors hover:bg-terra/[0.045]"
                  aria-haspopup="dialog"
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-display text-[20px] font-medium leading-snug transition-transform duration-300 group-hover:translate-x-1 group-hover:text-terra">
                      {dish.name}
                    </span>
                    <span className="menu-dotted-leader" aria-hidden="true" />
                    <span className="flex-none font-display text-[18px] transition-colors group-hover:text-terra">{inr(dish.price)}</span>
                    <ArrowUpRight className="h-4 w-4 flex-none self-center text-terra opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden="true" />
                  </span>
                  <span className="mb-0 mt-1.5 block max-w-[46ch] text-[14.5px] text-muted">
                    {dish.description}
                  </span>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
          </div>
        ) : (
          <div className="border border-dashed border-line px-5 py-[72px] text-center">
            <h3 className="mb-2.5 font-display text-[26px]">Nothing on the menu matches that.</h3>
            <p className="mb-6 text-muted">Try a different search, or browse the full menu.</p>
            <button type="button" onClick={reset} className="btn-outline-dark">
              Show full menu
            </button>
          </div>
        )}

        <Reveal>
          <div className="mx-auto mt-12 grid max-w-4xl gap-6 border-t border-line pt-8 text-[14.5px] text-muted md:grid-cols-3">
            <p className="m-0">
              <strong className="mb-1 block font-display text-[17px] font-medium text-ink">Pure vegetarian</strong>
              No meat, fish or egg comes into this kitchen. Our cheeses are set with vegetarian rennet.
            </p>
            <p className="m-0">
              <strong className="mb-1 block font-display text-[17px] font-medium text-ink">Jain on request</strong>
              Several dishes can be cooked without onion, garlic or root vegetables. Ask your server which, or search “jain” above.
            </p>
            <p className="m-0">
              <strong className="mb-1 block font-display text-[17px] font-medium text-ink">Allergies</strong>
              We handle nuts, sesame, dairy and gluten. Mention allergies when you reserve and we will plan around them.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
