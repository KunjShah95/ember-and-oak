"use client";

import { LensImage } from "@/components/ui/Lens";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { IMAGES, dishById } from "@/lib/data";
import { inr } from "@/lib/utils";
import { useDishes } from "@/components/dishes/DishDialog";
import { Reveal } from "@/components/ui/Reveal";

const FEATURED = ["pumpkin-soup", "smoked-jackfruit", "citrus-salad"];

export function Seasonal() {
  const { openDish } = useDishes();

  return (
    <section
      id="seasonal"
      aria-labelledby="seasonal-heading"
      className="overflow-x-clip bg-espresso py-[clamp(84px,10vw,148px)] text-cream"
    >
      <div className="wrap-x grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-[100px]">
        <Reveal>
          <p className="eyebrow-label text-linen"><span className="section-index">05</span>This season</p>
          <h2
            id="seasonal-heading"
            className="font-display text-[clamp(2.3rem,5vw,4rem)] font-normal leading-[1.02] tracking-[-0.015em]"
          >
            What the market
            <br />
            is <em className="font-light italic text-linen">bringing now.</em>
          </h2>
          <p className="mt-6 max-w-[50ch] text-creammuted">
            Our menu spoils on purpose. When an ingredient is at its best (pumpkins in winter,
            mangoes before the rains), it earns a place on the menu until it passes. These are
            the dishes we would point you to this week.
          </p>

          <ul className="m-0 my-[38px] list-none p-0">
            {FEATURED.map((id) => {
              const dish = dishById(id)!;
              return (
                <li key={id} className="border-t border-cream/15 last:border-b">
                  <button
                    type="button"
                    onClick={() => openDish(dish.id)}
                    aria-haspopup="dialog"
                    className="flex w-full items-baseline justify-between gap-5 px-1 py-5 text-left transition-all duration-300 hover:bg-cream/[0.04] hover:pl-3"
                  >
                    <span>
                      <strong className="block font-display text-[21px] font-medium">
                        {dish.name}
                      </strong>
                      <small className="mt-[3px] block text-[14px] text-creammuted">
                        {dish.description}
                      </small>
                    </span>
                    <span className="flex-none font-display text-[19px] text-linen">
                      {inr(dish.price)}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <Link href="#menu" className="text-link-arrow text-cream">
            View the complete menu <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </Reveal>

        <Reveal delay={0.14}>
          <figure className="relative m-0 max-w-[520px] lg:ml-auto">
            <span aria-hidden="true" className="ember-pulse absolute -bottom-12 -right-8 h-64 w-64 rounded-full bg-terra/25 blur-3xl" />
            <LensImage
              src={IMAGES.market}
              alt="Fresh seasonal vegetables and greens"
              className="aspect-[4/5]"
              sizes="(max-width: 1024px) 90vw, 520px"
            />
            <figcaption className="mt-3.5 text-[11.5px] uppercase tracking-[0.14em] text-creammuted">
              Market vegetables, chosen each morning
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
