import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import { DishProvider } from "@/components/dishes/DishDialog";
import { SITE_URL } from "@/lib/data";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  style: ["normal", "italic"],
  weight: ["300", "400", "500"],
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Ember & Oak: Pure Vegetarian, Wood-Fired | VIP Road, Ahmedabad",
  description:
    "Ember & Oak is a pure vegetarian, fire-led restaurant on VIP Road, Ahmedabad. Eggless kitchen, Jain preparation on request, seasonal Gujarat produce cooked over oak and charcoal. Concept website by Srijan Studio.",
  keywords: ["pure veg restaurant Ahmedabad", "vegetarian restaurant VIP Road", "Jain food Ahmedabad", "wood-fired vegetarian", "Ember and Oak"],
  openGraph: {
    type: "website",
    title: "Ember & Oak: Pure vegetarian, cooked over oak and charcoal",
    description:
      "A pure vegetarian, wood-fired kitchen on VIP Road, Ahmedabad. Eggless, with Jain preparation on request.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1470119693884-47d3a1d1f180?q=80&w=1600&auto=format&fit=crop",
        width: 1600,
        height: 1067,
        alt: "Ember & Oak dining room",
      },
    ],
    siteName: "Ember & Oak",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ember & Oak: Pure vegetarian fire-led dining, Ahmedabad",
    description: "Pure vegetarian, eggless, cooked over wood. On VIP Road, near Eros Restaurant, Ahmedabad.",
  },
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23211712'/%3E%3Ctext x='16' y='22' font-family='Georgia,serif' font-size='15' fill='%23E8D9BE' text-anchor='middle'%3EE%26O%3C/text%3E%3C/svg%3E",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Ember & Oak",
  servesCuisine: ["Vegetarian", "Contemporary Indian", "Wood-fired"],
  hasMenu: `${SITE_URL}/#menu`,
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "VIP Road, near Sela, near Eros Restaurant",
    addressLocality: "Ahmedabad",
    postalCode: "380054",
    addressCountry: "IN",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "12:00",
      closes: "23:00",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="fixed -top-16 left-4 z-[200] bg-espresso px-[18px] py-2.5 text-[13px] tracking-wide text-cream no-underline transition-[top] duration-300 focus:top-3"
        >
          Skip to content
        </a>
        <DishProvider>{children}</DishProvider>
      </body>
    </html>
  );
}
