"use client";

/**
 * Dish detail dialog: shared across Signature, Menu and Seasonal sections.
 * React context: any component calls `openDish(id)`.
 * Motion AnimatePresence for enter/exit; Escape + backdrop close; scroll lock.
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { CATEGORY_LABELS, dishById, type Dish } from "@/lib/data";
import { inr } from "@/lib/utils";

const DishContext = createContext<{ openDish: (id: string) => void }> ({
  openDish: () => {},
});

export const useDishes = () => useContext(DishContext);

export function DishProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<Dish | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const openDish = useCallback((id: string) => {
    const dish = dishById(id);
    if (dish) setSelected(dish);
  }, []);

  const close = useCallback(() => setSelected(null), []);

  useEffect(() => {
    if (!selected) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selected, close]);

  return (
    <DishContext.Provider value={{ openDish }}>
      {children}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[150] flex items-end justify-center p-0 sm:items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="dish-dialog-title"
          >
            <button
              aria-label="Close dish details"
              className="absolute inset-0 bg-espresso/70 backdrop-blur-[3px]"
              onClick={close}
            />
            <motion.div
              initial={{ opacity: 0, y: 44, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 32, scale: 0.98 }}
              transition={{ duration: 0.45, ease: [0.22, 0.61, 0.21, 1] }}
              className={
                "relative flex max-h-[90svh] w-full flex-col overflow-hidden bg-parchment shadow-[0_40px_90px_rgba(24,15,10,0.35)] sm:rounded-[3px] " +
                (selected.image ? "max-w-[960px] md:max-h-[min(620px,88svh)] md:flex-row" : "max-w-[620px]")
              }
            >
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Close dish details"
                className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-espresso/90 text-cream backdrop-blur transition-colors hover:bg-terra"
              >
                <X size={18} strokeWidth={1.8} />
              </button>

              {selected.image && (
                <div className="relative aspect-[16/10] w-full flex-none max-md:max-h-[34svh] md:aspect-auto md:w-[46%]">
                  <Image
                    src={selected.image}
                    alt={selected.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 440px"
                    className="object-cover"
                  />
                </div>
              )}

              <div className="dialog-scroll flex min-h-0 flex-1 flex-col overflow-y-auto px-6 pb-8 pt-7 sm:px-10 sm:pb-10 sm:pt-10">
                <p className="eyebrow-label">{CATEGORY_LABELS[selected.category]}</p>
                <h3
                  id="dish-dialog-title"
                  className="pr-10 font-display text-[clamp(1.7rem,3.6vw,2.4rem)] leading-tight"
                >
                  {selected.name}
                </h3>
                <p className="mb-4 mt-1 font-display text-[22px] text-terra">{inr(selected.price)}</p>
                <p className="m-0 text-[16px] text-charcoal">{selected.description}</p>

                <dl className="mb-7 mt-6 border-t border-line">
                  <div className="border-b border-line py-3.5">
                    <dt className="mb-1 text-[11px] font-bold uppercase tracking-[0.16em] text-terra">From the kitchen</dt>
                    <dd className="m-0 text-[14.5px] leading-relaxed text-charcoal">{selected.notes}</dd>
                  </div>
                  {(selected.allergens || selected.jain) && (
                    <div className="border-b border-line py-3.5">
                      <dt className="mb-1 text-[11px] font-bold uppercase tracking-[0.16em] text-terra">Before you order</dt>
                      <dd className="m-0 text-[14.5px] leading-relaxed text-charcoal">
                        {[selected.allergens, selected.jain && "Jain preparation available on request."]
                          .filter(Boolean)
                          .join(" ")}
                      </dd>
                    </div>
                  )}
                </dl>

                <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Link href="#reservations" onClick={close} className="btn-primary">
                    Reserve to try it
                  </Link>
                  <span className="text-[13px] text-muted">Pure vegetarian · Eggless</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </DishContext.Provider>
  );
}
