import Image from "next/image";
import { Gift, MessageCircle } from "lucide-react";
import { IMAGES } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import { BentoGrid, BentoGridItem } from "@/components/ui/BentoGrid";
import { ContainerScroll3D } from "@/components/ui/ContainerScroll";
import { TiltCard } from "@/components/ui/TiltCard";

/**
 * Private dining and celebrations.
 * Research pattern (Indian Accent, Club O7): occasions deserve their own named
 * route with capacities and a direct enquiry action, not one buried sentence.
 * Premium pass: a scroll-driven 3D room reveal (ContainerScroll3D) plus an
 * asymmetric bento of the three spaces, each with its own WhatsApp deep link,
 * and a gift-voucher cell (Indian Accent sells vouchers online).
 * All figures are demonstration content for this showcase.
 */

const wa = (msg: string) =>
  "https://wa.me/919000000000?text=" + encodeURIComponent(msg);

const SPACES = [
  {
    capacity: "8",
    title: "Chef's Counter",
    text: "Eight seats facing the fire, with a tasting menu served course by course from the pass.",
    price: "From ₹2,495 per guest",
    image: IMAGES.chefPlating,
    alt: "A chef plating dishes at the pass, seen from the chef's counter",
    span: "md:col-span-2",
    enquiry: "Hi Ember & Oak, I would like to enquire about the Chef's Counter (8 guests) for a private tasting.",
  },
  {
    capacity: "18",
    title: "The Oak Room",
    text: "A private room for birthdays and milestones, with its own host and a set menu to share.",
    price: "From ₹1,495 per guest",
    image: IMAGES.interiorWide,
    alt: "The main dining room set with tables for a celebration dinner",
    span: "",
    enquiry: "Hi Ember & Oak, I would like to enquire about The Oak Room (18 guests) for a celebration.",
  },
  {
    capacity: "60",
    title: "Whole Restaurant",
    text: "The full dining room for company dinners and large family celebrations, planned with our team.",
    price: "Custom quote",
    image: IMAGES.guests,
    alt: "Guests dining together in the Ember and Oak dining room",
    span: "",
    enquiry: "Hi Ember & Oak, I would like a custom quote for hiring the whole restaurant (up to 60 guests).",
  },
];

export function PrivateDining() {
  return (
    <section
      id="private-dining"
      aria-labelledby="private-dining-heading"
      className="border-t border-linesoft bg-parchment py-[clamp(84px,10vw,148px)]"
    >
      <div className="wrap-x">
        <Reveal>
          <div className="mb-[clamp(36px,5vw,56px)] grid gap-x-10 gap-y-5 border-t border-line pt-7 lg:grid-cols-12 lg:items-end">
            <p className="eyebrow-label lg:col-span-12"><span className="section-index">06</span>Private dining</p>
            <h2
              id="private-dining-heading"
              className="font-display text-[clamp(2.3rem,5vw,4rem)] font-normal leading-[1.02] tracking-[-0.015em] lg:col-span-7"
            >
              Birthdays, milestones,
              <br />
              <em className="font-light italic text-terra">quiet celebrations.</em>
            </h2>
            <p className="m-0 max-w-[46ch] lg:col-span-5 lg:col-start-8 lg:pb-2 text-[15.5px] text-muted">
              Some evenings deserve a room of your own. Tell us the occasion and the headcount, on
              WhatsApp or through reservations, and we will set the room around you. Set menus are
              fully vegetarian, with Jain versions on request.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <ContainerScroll3D className="mx-auto max-w-5xl">
            <div className="relative overflow-hidden rounded-[3px] border border-line shadow-[0_50px_120px_-40px_rgba(33,23,18,0.5)] [transform-style:preserve-3d]">
              <div className="relative aspect-[16/10] w-full sm:aspect-[16/8]">
                <Image
                  src={IMAGES.interiorWide}
                  alt="The Ember and Oak dining room, warm timber and set tables under evening light"
                  fill
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="object-cover"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(to_top,rgba(24,15,10,0.78)_0%,rgba(24,15,10,0.12)_48%,transparent_72%)]"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-5 sm:p-7 [transform:translateZ(56px)]">
                <p className="m-0 font-display text-[22px] leading-snug text-[#fff7ea] sm:text-[26px]">
                  Three rooms,
                  <br />
                  <em className="font-light italic text-linen">one fire.</em>
                </p>
              </div>
            </div>
          </ContainerScroll3D>
        </Reveal>

        <BentoGrid className="mt-12 md:grid-cols-3">
          {SPACES.map((s, i) => (
            <BentoGridItem key={s.title} delay={i * 0.1} className={s.span}>
              <article className="group flex h-full flex-col border border-line bg-ivory">
                <TiltCard glare className="relative [transform-style:preserve-3d]">
                  <div className={"relative w-full overflow-hidden " + (s.span ? "aspect-[16/10]" : "aspect-[16/10] md:aspect-[4/5]")}>
                    <Image
                      src={s.image}
                      alt={s.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 640px"
                      className="object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,0.61,0.21,1)] group-hover:scale-[1.04]"
                    />
                  </div>                </TiltCard>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="m-0 font-display text-[24px] leading-snug">{s.title}</h3>
                  <p className="m-0 mt-1 text-[13px] text-muted">Up to {s.capacity} guests</p>
                  <p className="mb-4 mt-2 flex-1 text-[15px] text-muted">{s.text}</p>
                  <p className="m-0 mb-5 font-display text-[18px] text-terradark">{s.price}</p>
                  <a
                    href={wa(s.enquiry)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 self-start border border-ink px-5 py-3 text-[11.5px] font-bold uppercase tracking-[0.16em] text-ink no-underline transition-colors hover:bg-ink hover:text-ivory"
                  >
                    <MessageCircle size={15} strokeWidth={1.8} aria-hidden="true" />
                    Enquire on WhatsApp
                  </a>
                </div>
              </article>
            </BentoGridItem>
          ))}

          <BentoGridItem delay={0.3} className="md:col-span-2">
            <article className="relative flex h-full flex-col justify-between overflow-hidden bg-espresso p-6 text-cream sm:p-8 [transform-style:preserve-3d]">
              <span
                aria-hidden="true"
                className="ember-pulse pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-terra/25 blur-3xl"
              />
              <div className="relative">
                <p className="m-0 mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-linen">
                  <Gift size={15} aria-hidden="true" /> Gift an evening
                </p>
                <h3 className="m-0 font-display text-[26px] leading-snug">
                  A table by the fire, <em className="font-light italic text-linen">given as a gift.</em>
                </h3>
                <p className="mb-0 mt-3 max-w-[46ch] text-[15px] text-creammuted">
                  Vouchers from ₹1,000, redeemable for lunch, dinner or the Chef's Counter. Tell us
                  who it is for on WhatsApp and we will prepare it by hand.
                </p>
              </div>
              <a
                href={wa("Hi Ember & Oak, I would like to buy a gift voucher for an evening at the restaurant.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary relative mt-7 self-start"
              >
                <MessageCircle size={16} strokeWidth={1.8} aria-hidden="true" />
                Buy a voucher
              </a>
            </article>
          </BentoGridItem>
        </BentoGrid>

        <Reveal delay={0.15}>
          <p className="m-0 mt-10 text-center text-[14.5px] text-muted">
            Planning something smaller?{" "}
            <a href="#reservations" className="border-b border-terra pb-0.5 font-semibold text-terradark no-underline">
              Send a reservation request
            </a>{" "}
            and mention the occasion. We read every note.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
