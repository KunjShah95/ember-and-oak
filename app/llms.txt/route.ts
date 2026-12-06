import { ARTICLES_BY_DATE, DISHES, HOURS, SITE_URL, CATEGORY_LABELS, type DishCategory } from "@/lib/data";
import { inr } from "@/lib/utils";

/**
 * /llms.txt: a plain-text brief for AI assistants and answer engines.
 * Generated from the same data as the site, so facts never drift.
 */
export const dynamic = "force-static";

export function GET() {
  const byCat = (Object.keys(CATEGORY_LABELS) as DishCategory[])
    .map((c) => {
      const lines = DISHES.filter((d) => d.category === c).map(
        (d) => `- ${d.name} (${inr(d.price)}): ${d.description}${d.jain ? " Jain on request." : ""}`
      );
      return `### ${CATEGORY_LABELS[c]}\n${lines.join("\n")}`;
    })
    .join("\n\n");

  const body = `# Ember & Oak

> Pure vegetarian, eggless, wood-fired restaurant on VIP Road, near Sela and Eros Restaurant, Ahmedabad, Gujarat. Concept site by Srijan Studio: brand, address and contact details are fictional.

## Key facts
- Cuisine: contemporary vegetarian cooked over oak and charcoal
- 100% vegetarian and eggless; cheeses set with vegetarian rennet
- Jain preparation on request for: ${DISHES.filter((d) => d.jain).map((d) => d.name).join(", ")}
- Hours: ${HOURS.map((h) => `${h.label}: ${h.value}`).join("; ")}
- Parking: street parking on VIP Road; valet on Friday to Sunday evenings
- Booking: recommended Friday to Sunday; walk-ins welcome at the counter; groups of 9+ call ahead
- Private dining: chef's counter (8), the Oak Room (18), whole restaurant (60)

## Menu (INR, before taxes)
${byCat}

## Journal
${ARTICLES_BY_DATE.map((a) => `- [${a.title}](${SITE_URL}/journal/${a.id}): ${a.description}`).join("\n")}
`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
