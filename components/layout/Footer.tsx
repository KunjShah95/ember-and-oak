import Link from "next/link";
import { HoverBorderGradient } from "@/components/ui/HoverBorderGradient";

export function Footer() {
  return (
    <footer className="bg-espresso pb-28 pt-[88px] text-cream md:pb-9">
      <div className="wrap-x">
        <div className="grid gap-12 border-b border-cream/15 pb-14 md:grid-cols-2 lg:grid-cols-[1.5fr_.7fr_.9fr_1fr] lg:gap-[72px]">
          <div>
            <p className="m-0 mb-4 font-display text-[34px]">
              Ember <span className="italic text-linen">&amp;</span> Oak
            </p>
            <p className="max-w-[36ch] text-[15px] text-creammuted">
              A pure vegetarian, fire-led kitchen on VIP Road, Ahmedabad. Seasonal produce,
              open-fire cooking, unhurried service.
            </p>
            <div className="mt-5">
              <HoverBorderGradient href="/#reservations">Reserve a table</HoverBorderGradient>
            </div>
          </div>

          <nav aria-label="Footer" className="flex flex-col">
            <h3 className="mb-5 font-sans text-[11.5px] font-bold uppercase tracking-[0.22em] text-linen">
              Explore
            </h3>
            {[
              ["Our Story", "/#story"],
              ["Menu", "/#menu"],
              ["Experience", "/#experience"],
              ["Journal", "/journal"],
              ["Location", "/#visit"],
            ].map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="w-fit py-1 text-[15px] text-cream no-underline transition-colors hover:text-linen"
              >
                {label}
              </Link>
            ))}
          </nav>

          <div>
            <h3 className="mb-5 font-sans text-[11.5px] font-bold uppercase tracking-[0.22em] text-linen">
              Hours
            </h3>
            <p className="m-0 mb-3.5 text-[15px] leading-relaxed">
              Tue to Fri
              <br />
              12.00 to 3.30 pm
              <br />
              7.00 to 11.00 pm
            </p>
            <p className="m-0 mb-3.5 text-[15px] leading-relaxed">
              Sat to Sun
              <br />
              12.00 to 4.00 pm
              <br />
              7.00 to 11.30 pm
            </p>
            <p className="mt-0 text-[13.5px] text-creammuted">Closed Mondays</p>
          </div>

          <div>
            <h3 className="mb-5 font-sans text-[11.5px] font-bold uppercase tracking-[0.22em] text-linen">
              Contact
            </h3>
            <address className="mb-3.5 text-[15px] not-italic leading-relaxed">
              VIP Road, near Sela,
              <br />
              near Eros Restaurant,
              <br />
              Ahmedabad 380054
            </address>
            <p className="m-0 mb-3.5 text-[15px]">
              <a href="tel:+919000000000" className="text-cream no-underline hover:text-linen">
                +91 90000 00000
              </a>
            </p>
            <p className="m-0 mb-3.5 text-[15px]">
              <a
                href="mailto:hello@emberandoak.example"
                className="text-cream no-underline hover:text-linen"
              >
                hello@emberandoak.example
              </a>
            </p>
            <p className="m-0 text-[15px]">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream no-underline hover:text-linen"
              >
                Instagram
              </a>
              <span className="text-creammuted"> · </span>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream no-underline hover:text-linen"
              >
                Facebook
              </a>
            </p>
          </div>
        </div>

        <div aria-hidden="true" className="select-none overflow-hidden pt-10">
          <p className="text-outline-cream whitespace-nowrap text-center font-display text-[12.5vw] leading-[0.85]">
            Ember <span className="italic">&amp;</span> Oak
          </p>
        </div>

        <div className="flex flex-wrap justify-between gap-4 pt-7 text-[13px] text-creammuted">
          <p className="m-0">
            © 2026 Ember &amp; Oak. Concept site: brand, address and contact details are fictional.
          </p>
          <p className="m-0">
            Showcase project crafted by <strong className="font-semibold text-cream">Srijan Studio</strong>.
          </p>
        </div>
      </div>
    </footer>
  );
}
