/**
 * Marquee: a slow editorial ticker strip. CSS-only animation (see globals.css),
 * paused for reduced-motion visitors. Purely typographic, no fake claims.
 */
const ITEMS = [
  "100% vegetarian",
  "Wood-fired kitchen",
  "Seasonal menu",
  "Eggless kitchen",
  "Jain on request",
  "Slow hospitality",
  "Chef's counter",
  "VIP Road, Ahmedabad",
];

function Row({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <span aria-hidden={ariaHidden} className="flex flex-none items-center">
      {ITEMS.map((item) => (
        <span key={item} className="flex items-center">
          <span className="whitespace-nowrap font-display text-[19px] italic text-charcoal/85">
            {item}
          </span>
          <span
            aria-hidden="true"
            className="mx-7 inline-block h-1.5 w-1.5 flex-none rotate-45 bg-terra"
          />
        </span>
      ))}
    </span>
  );
}

export function Marquee() {
  return (
    <div className="overflow-hidden border-b border-linesoft bg-parchment py-5 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]" aria-label="Ember and Oak values">
      <div className="marquee-track flex">
        <Row />
        <Row ariaHidden />
      </div>
    </div>
  );
}
