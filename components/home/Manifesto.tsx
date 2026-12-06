import { TextReveal } from "@/components/ui/TextReveal";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Manifesto band: one scroll-revealed statement between Story and Signature.
 * Aceternity TextReveal pattern, centered as requested for section titles.
 */
export function Manifesto() {
  return (
    <section aria-label="Our promise" className="bg-ivory py-[clamp(72px,9vw,124px)]">
      <div className="wrap-x">
        <Reveal>
          <p className="eyebrow-label justify-center">The Ember &amp; Oak way</p>
        </Reveal>
        <TextReveal
          text="A short menu, written by the market each week and cooked over a single wood fire, in a room made for lingering."
          emphasisWords={["fire,"]}
          className="mx-auto max-w-4xl text-center font-display text-[clamp(1.65rem,4.2vw,2.9rem)] leading-[1.32] text-ink"
        />
      </div>
    </section>
  );
}
