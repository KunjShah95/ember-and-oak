import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ARTICLES_BY_DATE, formatArticleDate } from "@/lib/data";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileActionBar } from "@/components/layout/MobileActionBar";

export const metadata: Metadata = {
  title: "Journal | Ember & Oak, Pure Vegetarian Kitchen in Ahmedabad",
  description:
    "Notes from a pure vegetarian, wood-fired kitchen on VIP Road, Ahmedabad: planning a visit, Jain food, cooking over fire and seasonal produce.",
  alternates: {
    canonical: "/journal",
    types: { "application/rss+xml": "/journal/feed.xml" },
  },
};

export default function JournalIndex() {
  const [lead, ...rest] = ARTICLES_BY_DATE;

  return (
    <>
      <Navbar variant="solid" />
      <main id="main" className="bg-ivory pb-[clamp(80px,10vw,140px)] pt-[112px] lg:pt-[140px]">
        <div className="wrap-x">
          <header className="grid gap-x-10 gap-y-5 lg:grid-cols-12 lg:items-end">
            <p className="eyebrow-label lg:col-span-12">Journal</p>
            <h1 className="font-display text-[clamp(2.4rem,6vw,4.4rem)] font-normal leading-[1.04] tracking-[-0.015em] lg:col-span-7">
              Notes from <em className="font-light italic text-terra">the kitchen.</em>
            </h1>
            <p className="m-0 max-w-[46ch] text-[16px] text-muted lg:col-span-5 lg:col-start-8 lg:pb-2">
              Practical guides for visiting, plus writing on fire, Jain cooking and what the
              Ahmedabad markets are bringing in. Everything we cook is vegetarian and eggless.
            </p>
          </header>

          {lead && (
            <Link
              href={`/journal/${lead.id}`}
              className="group mt-14 grid gap-8 border-t border-line pt-10 no-underline lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-14"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-[3px]">
                <Image
                  src={lead.image}
                  alt={lead.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 720px"
                  className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,0.61,0.21,1)] group-hover:scale-[1.03]"
                />
              </div>
              <div>
                <p className="m-0 text-[11px] font-bold uppercase tracking-[0.2em] text-terra">
                  Latest · {lead.category}
                </p>
                <h2 className="mb-4 mt-3 font-display text-[clamp(1.7rem,3.4vw,2.6rem)] leading-[1.12] transition-colors group-hover:text-terra">
                  {lead.title}
                </h2>
                <p className="m-0 text-[16px] text-charcoal">{lead.excerpt}</p>
                <p className="m-0 mt-4 text-[13px] text-faint">
                  <time dateTime={lead.published}>{formatArticleDate(lead.published)}</time> · {lead.readTime}
                </p>
              </div>
            </Link>
          )}

          <ul className="m-0 mt-14 grid list-none gap-x-10 gap-y-14 border-t border-line p-0 pt-12 sm:grid-cols-2">
            {rest.map((a) => (
              <li key={a.id}>
                <Link href={`/journal/${a.id}`} className="group block no-underline">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[3px]">
                    <Image
                      src={a.image}
                      alt={a.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, 600px"
                      className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,0.61,0.21,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                  <p className="m-0 mt-5 text-[10.5px] font-bold uppercase tracking-[0.2em] text-terra">{a.category}</p>
                  <h2 className="mb-2 mt-2 font-display text-[clamp(1.3rem,2.2vw,1.6rem)] leading-snug transition-colors group-hover:text-terra">
                    {a.title}
                  </h2>
                  <p className="m-0 text-[15px] text-muted">{a.excerpt}</p>
                  <p className="m-0 mt-3 text-[13px] text-faint">
                    <time dateTime={a.published}>{formatArticleDate(a.published)}</time> · {a.readTime}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
      <MobileActionBar />
    </>
  );
}
