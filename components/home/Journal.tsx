"use client";

/**
 * Journal index: editorial article rows that link to dedicated article pages
 * at /journal/[slug]. On desktop, a framed photograph follows the cursor
 * between rows (preview only, the row itself remains the real link).
 */
import { useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { ARTICLES_BY_DATE, formatArticleDate } from "@/lib/data";

const LATEST = ARTICLES_BY_DATE.slice(0, 3);
import { Reveal } from "@/components/ui/Reveal";

export function Journal() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [activeId, setActiveId] = useState<string | null>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 160, damping: 22, mass: 0.45 });
  const sy = useSpring(py, { stiffness: 160, damping: 22, mass: 0.45 });
  const activeArticle = LATEST.find((a) => a.id === activeId) ?? null;
  const onSectionMove = (e: ReactMouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    px.set(e.clientX - rect.left);
    py.set(e.clientY - rect.top);
  };

  return (
    <section id="journal" ref={sectionRef} onMouseMove={onSectionMove} onMouseLeave={() => setActiveId(null)} aria-labelledby="journal-heading" className="relative bg-ivory py-[clamp(84px,10vw,148px)]">
      <div className="wrap-x">
        <Reveal>
          <div className="mb-[clamp(44px,6vw,76px)] grid gap-x-10 gap-y-5 border-t border-line pt-7 lg:grid-cols-12 lg:items-end">
            <p className="eyebrow-label lg:col-span-12"><span className="section-index">09</span>Journal</p>
            <h2 id="journal-heading" className="font-display text-[clamp(2.3rem,5vw,4rem)] font-normal leading-[1.02] tracking-[-0.015em] lg:col-span-7">
              Notes from
              <br />
              the kitchen.
            </h2>
            <p className="m-0 max-w-[46ch] lg:col-span-5 lg:col-start-8 lg:pb-2 text-[15.5px] text-muted">
              Guides for planning a visit, Jain cooking, and writing on fire and seasonal
              produce.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="border-t border-line">
            {LATEST.map((a) => (
              <article
                key={a.id}
                onMouseEnter={() => setActiveId(a.id)}
                className="grid items-center gap-6 border-b border-line px-1.5 py-8 transition-colors hover:bg-terra/[0.04] sm:grid-cols-[240px_1fr_auto] lg:grid-cols-[1fr_auto] lg:gap-14"
              >
                <div className="group relative hidden aspect-[4/3] overflow-hidden sm:block lg:hidden">
                  <Image
                    src={a.image}
                    alt=""
                    fill
                    sizes="300px"
                    className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,0.61,0.21,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <div>
                  <p className="m-0 text-[10.5px] font-bold uppercase tracking-[0.2em] text-terra">
                    {a.category}
                  </p>
                  <h3 className="mb-2.5 mt-2 font-display text-[clamp(1.4rem,2.4vw,2rem)] leading-snug">
                    <Link
                      href={`/journal/${a.id}`}
                      className="p-0 text-left font-inherit hover:text-terra"
                    >
                      {a.title}
                    </Link>
                  </h3>
                  <p className="m-0 mb-2.5 max-w-[56ch] text-[15px] text-muted">{a.excerpt}</p>
                  <p className="m-0 text-[12px] uppercase tracking-[0.12em] text-faint">
                    <time dateTime={a.published}>{formatArticleDate(a.published)}</time> · {a.readTime}
                  </p>
                </div>
                <Link
                  href={`/journal/${a.id}`}
                  className="inline-flex flex-none items-center justify-self-start rounded-[2px] border border-ink px-5 py-[13px] text-[11.5px] font-bold uppercase tracking-[0.16em] transition-colors hover:bg-ink hover:text-ivory sm:justify-self-auto"
                >
                  Read article
                </Link>
              </article>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Link href="/journal" className="text-link-arrow">
              All journal articles <span aria-hidden="true">→</span>
            </Link>
          </div>
        </Reveal>
      </div>

      {!reduce && (
        <motion.div
          style={{ x: sx, y: sy }}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 z-30 hidden lg:block"
        >
          <div className="-translate-x-1/2 -translate-y-[118%] -rotate-3">
            <motion.div
              animate={{ opacity: activeArticle ? 1 : 0, scale: activeArticle ? 1 : 0.92 }}
              transition={{ duration: 0.3, ease: [0.22, 0.61, 0.21, 1] }}
              className="relative h-[210px] w-[320px] overflow-hidden rounded-[3px] border-4 border-parchment shadow-[0_30px_70px_rgba(24,15,10,0.35)]"
            >
              <AnimatePresence mode="popLayout">
                {activeArticle && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <motion.img
                    key={activeArticle.id}
                    src={activeArticle.image}
                    alt=""
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 0.61, 0.21, 1] }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </motion.div>
      )}
    </section>
  );
}
