import { HOURS } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import { HoverBorderGradient } from "@/components/ui/HoverBorderGradient";

export function Visit() {
  return (
    <section
      id="visit"
      aria-labelledby="visit-heading"
      className="border-t border-linesoft bg-parchment py-[clamp(84px,10vw,148px)]"
    >
      <div className="wrap-x grid items-start gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-[84px]">
        <Reveal>
          <p className="eyebrow-label"><span className="section-index">10</span>Visit us</p>
          <h2 id="visit-heading" className="font-display text-[clamp(2.3rem,5vw,4rem)] font-normal leading-[1.02] tracking-[-0.015em]">
            On VIP Road,
            <br />
            <em className="font-light italic text-terra">near Sela.</em>
          </h2>
          <p className="mt-6 max-w-[46ch] text-charcoal">
            A short drive from Science City, just past Eros Restaurant on VIP Road. Street parking
            is available nearby; valet on weekend evenings.
          </p>

          <address className="mb-[26px] mt-[26px] font-display text-[20px] not-italic leading-[1.5]">
            <strong className="font-medium">Ember &amp; Oak</strong>
            <br />
            VIP Road, near Sela,
            <br />
            near Eros Restaurant,
            <br />
            Ahmedabad 380054
          </address>

          <table className="mb-7 w-full max-w-[520px] border-collapse">
            <caption className="sr-only">Opening hours</caption>
            <tbody>
              {HOURS.map((h) => (
                <tr key={h.label} className="border-b border-line first:border-t">
                  <th
                    scope="row"
                    className="w-[150px] py-3 text-left text-[11.5px] font-bold uppercase tracking-[0.16em] text-terra"
                  >
                    {h.label}
                  </th>
                  <td className="py-3 font-display text-[16.5px]">{h.value}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <ul className="m-0 mb-8 list-none p-0 text-[15px]">
            <li className="flex flex-wrap items-baseline gap-[18px] border-b border-linesoft py-2.5">
              <span className="w-[70px] flex-none text-[11px] font-bold uppercase tracking-[0.18em] text-muted">Phone</span>
              <a href="tel:+919000000000" className="border-b border-line text-terradark no-underline hover:border-terra">
                +91 90000 00000
              </a>
            </li>
            <li className="flex flex-wrap items-baseline gap-[18px] border-b border-linesoft py-2.5">
              <span className="w-[70px] flex-none text-[11px] font-bold uppercase tracking-[0.18em] text-muted">WhatsApp</span>
              <a
                href={
                  "https://wa.me/919000000000?text=" +
                  encodeURIComponent("Hi Ember & Oak, I would like to reserve a table.")
                }
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-line text-terradark no-underline hover:border-terra"
              >
                Message us to book
              </a>
            </li>
            <li className="flex flex-wrap items-baseline gap-[18px] border-b border-linesoft py-2.5">
              <span className="w-[70px] flex-none text-[11px] font-bold uppercase tracking-[0.18em] text-muted">Email</span>
              <a href="mailto:hello@emberandoak.example" className="border-b border-line text-terradark no-underline hover:border-terra">
                hello@emberandoak.example
              </a>
            </li>
            <li className="flex flex-wrap items-baseline gap-[18px] border-b border-linesoft py-2.5">
              <span className="w-[70px] flex-none text-[11px] font-bold uppercase tracking-[0.18em] text-muted">Social</span>
              <span className="inline-flex gap-4">
                <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="border-b border-line text-terradark no-underline hover:border-terra">
                  Instagram
                </a>
                <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" className="border-b border-line text-terradark no-underline hover:border-terra">
                  Facebook
                </a>
              </span>
            </li>
          </ul>

          <div className="flex flex-wrap gap-3">
            <HoverBorderGradient href="https://www.google.com/maps/search/?api=1&query=Eros+Restaurant+VIP+Road+Ahmedabad">
              Get directions
            </HoverBorderGradient>
            <a href="#reservations" className="btn-outline-dark">
              Reserve a table
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.14}>
          <figure className="visit-map-frame m-0 mt-2">
            <iframe
              title="Map showing VIP Road near Eros Restaurant, Ahmedabad (approximate)"
              src="https://maps.google.com/maps?q=VIP%20Road%2C%20Science%20City%2C%20Ahmedabad&t=&z=13&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="h-[380px] w-full border border-line lg:h-[480px]"
            />
            <figcaption className="mt-3 text-[13px] text-muted">
              Approximate location: VIP Road, near Sela, Ahmedabad. Open the map for turn-by-turn
              directions.
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
