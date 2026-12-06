import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { IMAGES } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import { HeroParallax, type ParallaxImage } from "@/components/ui/HeroParallax";

const u = (id: string) => `https://images.unsplash.com/photo-${id}?q=80&w=900&auto=format&fit=crop`;

/** Row one (first six) glides right on scroll; row two glides left. All vegetarian. */
const GALLERY: ParallaxImage[] = [
  { src: IMAGES.interiorWide, alt: "Dining room with warm timber, set tables and soft evening light", caption: "The main room, set for dinner" },
  { src: u("1567188040759-fb8a883dc6d8"), alt: "Paneer tikka with charred peppers on a hot iron plate", caption: "Ember paneer tikka" },
  { src: IMAGES.kitchen, alt: "Chefs working the pass during evening service", caption: "The pass, seven o'clock" },
  { src: u("1518779578993-ec3579fee39f"), alt: "Fire-roasted aubergine with hung curd, tomato and herbs", caption: "Fire-roasted baingan" },
  { src: u("1537047902294-62a40c20a6ae"), alt: "A quiet corner with green banquettes, white linen and plants", caption: "The garden corner" },
  { src: u("1513104890138-7c749659a591"), alt: "Wood-fired flatbread with tomato and herbs", caption: "Out of the wood oven" },
  { src: IMAGES.market, alt: "Radishes, tomatoes, carrots and greens from the morning market", caption: "This week's market" },
  { src: IMAGES.cafeTable, alt: "A long table set for a slow lunch", caption: "Long lunches, Saturday and Sunday" },
  { src: u("1606491956689-2ea866880c84"), alt: "Pav with butter-toasted buns and spiced vegetables", caption: "Staff lunch: pav from the tawa" },
  { src: IMAGES.guests, alt: "Guests at dinner in the dining room", caption: "Tables given time" },
  { src: u("1476124369491-e7addf5db371"), alt: "Wild mushroom risotto in a white bowl", caption: "Risotto, stirred to order" },
  { src: u("1588166524941-3bf61a9c41db"), alt: "Paneer in a spiced tomato gravy with rice", caption: "Staff meal: paneer and rice" },
];

/**
 * Experience: Aceternity HeroParallax pattern. Two rows of photography drift
 * in opposite directions on a slight 3D plane, then a quiet espresso note.
 */
export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-y border-linesoft bg-parchment py-[clamp(84px,10vw,148px)]"
    >
      <div className="wrap-x">
        <Reveal>
          <div className="mb-[clamp(44px,6vw,72px)] grid gap-x-10 gap-y-5 border-t border-line pt-7 lg:grid-cols-12 lg:items-end">
            <p className="eyebrow-label lg:col-span-12"><span className="section-index">04</span>The experience</p>
            <h2
              id="experience-heading"
              className="font-display text-[clamp(2.3rem,5vw,4rem)] font-normal leading-[1.02] tracking-[-0.015em] lg:col-span-7"
            >
              An atmosphere worth
              <br />
              <em className="font-light italic text-terra">slowing down for.</em>
            </h2>
            <p className="m-0 max-w-[46ch] lg:col-span-5 lg:col-start-8 lg:pb-2 text-charcoal">
              Low light, warm wood and the smell of the fire carry through the room. Whether it is
              a quiet lunch or a celebration dinner, tables are given time, and the kitchen works
              to the pace of the room, not the other way around.
            </p>
          </div>
        </Reveal>

        </div>

        <Reveal>
          <HeroParallax
            images={GALLERY}
          />
        </Reveal>

        <div className="wrap-x">
          <Reveal delay={0.15}>
            <div className="mx-auto mt-10 flex max-w-2xl flex-col bg-espresso p-8 text-cream md:p-9">
              <p className="m-0 mb-2 font-display text-[22px]">Evening service</p>
              <p className="m-0 mb-5 text-[15px] text-creammuted">
                Dinner from 7.00 pm, Tuesday to Sunday. The bar stays open a little later for
                those who would like to linger.
              </p>
              <Link href="#reservations" className="text-link-arrow text-linen">
                Book the evening <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
      </div>
    </section>
  );
}
