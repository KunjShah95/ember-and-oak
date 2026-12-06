"use client";

/**
 * Mobile action bar (research backed): on phones, Reserve, Call, WhatsApp and
 * Directions stay within thumb reach at all times. Hidden on md and up.
 * Demo phone number, matching the rest of the showcase.
 */
import Link from "next/link";
import { CalendarCheck2, MessageCircle, Navigation, Phone } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/919000000000?text=" +
  encodeURIComponent("Hi Ember & Oak, I would like to reserve a table.");

const ACTIONS = [
  { label: "Reserve", href: "/#reservations", icon: CalendarCheck2, accent: true },
  { label: "Call", href: "tel:+919000000000", icon: Phone, accent: false },
  { label: "WhatsApp", href: WHATSAPP_URL, icon: MessageCircle, accent: false, external: true },
  {
    label: "Directions",
    href: "https://www.google.com/maps/search/?api=1&query=Eros+Restaurant+VIP+Road+Ahmedabad",
    icon: Navigation,
    accent: false,
    external: true,
  },
];

export function MobileActionBar() {
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-[90] border-t border-cream/15 bg-espresso/[0.97] backdrop-blur-[8px] md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="grid grid-cols-4">
        {ACTIONS.map((a) => {
          const Icon = a.icon;
          const cls =
            "flex flex-col items-center gap-1 py-3 text-[10px] font-bold uppercase tracking-[0.12em] no-underline " +
            (a.accent ? "text-linen" : "text-cream");
          return a.external ? (
            <a
              key={a.label}
              href={a.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cls}
            >
              <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
              {a.label}
            </a>
          ) : (
            <Link key={a.label} href={a.href} className={cls}>
              <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
              {a.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
