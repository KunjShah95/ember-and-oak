import { TESTIMONIALS } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Testimonials: Aceternity "infinite moving cards", in the restaurant's
 * warm palette. One slow strip of guest notes loops forever and pauses on
 * hover or keyboard focus. Notes are labelled by occasion only: no names,
 * star ratings or review counts are invented. Static grid for reduced motion.
 */
function Card({ t, hidden }: { t: (typeof TESTIMONIALS)[number]; hidden?: boolean }) {
  return (
    <figure
      aria-hidden={hidden || undefined}
      className="m-0 flex w-[300px] flex-none flex-col justify-between rounded-[3px] border border-line bg-ivory p-7 shadow-[0_24px_50px_-34px_rgba(33,23,18,0.45)] sm:w-[380px] sm:p-8"
    >
      <span aria-hidden="true" className="font-display text-[56px] leading-[0.6] text-terra/35">
        &ldquo;
      </span>
      <blockquote className="m-0 mt-3 font-display text-[clamp(1.1rem,1.6vw,1.3rem)] font-light italic leading-[1.5] text-ink">
        {t.quote}
      </blockquote>
      <figcaption className="mt-7 border-t border-linesoft pt-4">
        <strong className="block text-[12px] font-bold uppercase tracking-[0.16em] text-ink">{t.source}</strong>
        <span className="text-[13px] text-muted">{t.context}</span>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  return (
    <section
      aria-labelledby="voices-heading"
      className="overflow-x-clip border-y border-linesoft bg-parchment py-[clamp(84px,10vw,148px)]"
    >
      <div className="wrap-x">
        <Reveal>
          <div className="mb-[clamp(40px,5vw,64px)] grid gap-x-10 gap-y-5 border-t border-line pt-7 lg:grid-cols-12 lg:items-end">
            <p className="eyebrow-label lg:col-span-12">
              <span className="section-index">08</span>Guest voices
            </p>
            <h2
              id="voices-heading"
              className="font-display text-[clamp(2.3rem,5vw,4rem)] font-normal leading-[1.02] tracking-[-0.015em] lg:col-span-7"
            >
              Kind words,
              <br />
              <em className="font-light italic text-terra">quietly kept.</em>
            </h2>
            <p className="m-0 max-w-[46ch] text-[15.5px] text-muted lg:col-span-5 lg:col-start-8 lg:pb-2">
              Notes guests have left us, listed by occasion.
            </p>
          </div>
        </Reveal>
      </div>

      <div
        tabIndex={0}
        aria-label="Guest notes, scrolling"
        className="testimonial-strip group relative outline-none [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] motion-reduce:[mask-image:none]"
      >
        <div className="testimonial-track flex w-max gap-6 py-4 group-hover:[animation-play-state:paused] group-focus-visible:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:px-5">
          {TESTIMONIALS.map((t, i) => (
            <Card key={`a${i}`} t={t} />
          ))}
          {TESTIMONIALS.map((t, i) => (
            <span key={`b${i}`} className="contents motion-reduce:hidden">
              <Card t={t} hidden />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
