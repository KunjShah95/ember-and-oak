"use client";

/**
 * Hero: editorial, left-weighted composition over a slow-settling photograph.
 *
 * Layers (back → front): photo (settle + scroll parallax) → directional
 * scrims → ember glow → film grain → canvas embers → content → info rail.
 *
 * Content: masked three-line headline, supporting line (TextGenerateEffect),
 * primary/secondary actions, and a live "Tonight" card. Service status is
 * computed in Asia/Kolkata after mount (no hydration mismatch) and refreshes
 * every minute. Reduced-motion visitors get the static composition.
 */
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight, Flame, MapPin, MessageCircle, Phone } from "lucide-react";
import { IMAGES, dishById } from "@/lib/data";
import { CONTACT, getServiceStatus, type ServiceStatus } from "@/lib/hours";
import { inr, cn } from "@/lib/utils";
import { useDishes } from "@/components/dishes/DishDialog";
import { TextGenerateEffect } from "@/components/ui/TextGenerateEffect";
import { EmberParticles } from "@/components/ui/EmberParticles";
import { HeatHaze } from "@/components/ui/HeatHaze";
import { Magnetic } from "@/components/ui/Magnetic";
import { TiltCard } from "@/components/ui/TiltCard";

const EASE: [number, number, number, number] = [0.22, 0.61, 0.21, 1];
const FEATURED_DISH_ID = "smoked-baingan";
/** must match the photo's object-position (65% 50%) so the WebGL layer lines up */
const HERO_FOCUS: [number, number] = [0.65, 0.5];

const HEADLINE: { content: React.ReactNode; indent?: boolean }[] = [
  { content: "Cooked over" },
  { content: (<><em className="font-light italic text-linen">oak</em> and</>), indent: true },
  { content: "charcoal." },
];

function useServiceStatus() {
  const [status, setStatus] = useState<ServiceStatus | null>(null);
  useEffect(() => {
    const update = () => setStatus(getServiceStatus());
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);
  return status;
}

const DOT: Record<ServiceStatus["state"], string> = {
  open: "bg-[#9cc488]",
  "closing-soon": "bg-linen",
  between: "bg-linen",
  closed: "bg-creammuted/70",
};

function StatusDot({ status }: { status: ServiceStatus | null }) {
  const live = status?.state === "open" || status?.state === "closing-soon";
  return (
    <span className="relative inline-flex h-2 w-2 flex-none" aria-hidden="true">
      {live && <span className={cn("absolute inset-0 animate-ping rounded-full opacity-60", DOT[status.state])} />}
      <span className={cn("relative h-2 w-2 rounded-full", status ? DOT[status.state] : "bg-creammuted/40")} />
    </span>
  );
}

function TonightCard({ status }: { status: ServiceStatus | null }) {
  const { openDish } = useDishes();
  const dish = dishById(FEATURED_DISH_ID);

  return (
    <div className="relative">
    <TiltCard max={4} glare className="relative">
    <aside
      aria-label="Tonight at Ember and Oak"
      className="relative overflow-hidden rounded-[3px] border border-[#fff7ea]/15 bg-[rgba(28,19,14,0.55)] p-6 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)] backdrop-blur-xl"
    >
      {/* warm edge light */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-terra/30 blur-3xl"
      />

      <p className="flex items-center justify-between text-[10.5px] font-bold uppercase tracking-[0.24em] text-creammuted">
        <span>Tonight</span>
        <span className="font-display text-[13px] normal-case italic tracking-normal text-creammuted/80">
          Ahmedabad time
        </span>
      </p>

      <div className="mt-4 min-h-[54px]" aria-live="polite">
        <p className="flex items-center gap-2.5 font-display text-[1.45rem] leading-tight text-[#fff7ea]">
          <StatusDot status={status} />
          {status ? status.headline : <span className="text-creammuted/60">Checking today&apos;s service</span>}
        </p>
        <p className="mt-1 pl-[18px] text-[13.5px] text-creammuted">{status?.detail ?? " "}</p>
      </div>

      {dish && (
        <button
          type="button"
          onClick={() => openDish(dish.id)}
          className="group mt-5 flex w-full items-center gap-4 border-y border-[#fff7ea]/12 py-4 text-left"
        >
          {dish.image && (
            <span className="relative h-14 w-14 flex-none overflow-hidden rounded-[2px]">
              <Image
                src={dish.image}
                alt=""
                fill
                sizes="56px"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </span>
          )}
          <span className="min-w-0 flex-1">
            <span className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.2em] text-linen">
              <Flame className="h-3 w-3" aria-hidden="true" /> From the fire
            </span>
            <span className="mt-0.5 block truncate font-display text-[1.08rem] text-[#fff7ea]">{dish.name}</span>
            <span className="block text-[12.5px] text-creammuted">{inr(dish.price)} · View dish</span>
          </span>
          <ArrowUpRight
            className="h-4 w-4 flex-none text-creammuted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#fff7ea]"
            aria-hidden="true"
          />
        </button>
      )}

      <dl className="mt-4 text-[12.5px]">
        <dt className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-creammuted/80">Today&apos;s sittings</dt>
        <dd className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-cream">
          {status
            ? status.today.split(" · ").map((t) => (
                <span key={t} className="whitespace-nowrap">{t}</span>
              ))
            : " "}
        </dd>
      </dl>

      <div className="mt-5 grid grid-cols-2 gap-2">
        <a
          href={CONTACT.phoneHref}
          className="flex min-h-[42px] items-center justify-center gap-2 rounded-[2px] border border-[#fff7ea]/20 text-[11px] font-bold uppercase tracking-[0.16em] text-cream transition-colors hover:border-[#fff7ea]/60 hover:bg-[#fff7ea]/5"
        >
          <Phone className="h-3.5 w-3.5" aria-hidden="true" /> Call
        </a>
        <a
          href={CONTACT.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[42px] items-center justify-center gap-2 rounded-[2px] border border-[#fff7ea]/20 text-[11px] font-bold uppercase tracking-[0.16em] text-cream transition-colors hover:border-[#fff7ea]/60 hover:bg-[#fff7ea]/5"
        >
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" /> WhatsApp
        </a>
      </div>
    </aside>
    </TiltCard>
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const status = useServiceStatus();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "16%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0px", reduce ? "0px" : "-60px"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const enter = (delay: number, y = 24) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease: EASE },
        };

  return (
    <section
      ref={ref}
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-espresso text-[#fff7ea]"
    >
      {/* ── Background layers ─────────────────────────────── */}
      <div className="absolute inset-0 -z-10">
        <motion.div style={{ y: imgY }} className="absolute inset-0 scale-[1.14]">
          <motion.div
            initial={reduce ? false : { scale: 1.1, filter: "brightness(0.6)" }}
            animate={{ scale: 1, filter: "brightness(1)" }}
            transition={{ duration: 2.4, ease: EASE }}
            className="relative h-full w-full"
          >
            <Image
              src={IMAGES.hero}
              alt="Sweet corn charring over glowing coals"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[65%_50%]"
            />
            <HeatHaze src={IMAGES.hero} focus={HERO_FOCUS} className="absolute inset-0 h-full w-full" />
          </motion.div>
        </motion.div>

        {/* directional scrims: left for the headline, bottom for the rail, top for the nav */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(22,14,9,0.92)_0%,rgba(22,14,9,0.72)_34%,rgba(22,14,9,0.28)_64%,rgba(22,14,9,0.42)_100%)] max-lg:bg-[linear-gradient(180deg,rgba(22,14,9,0.55)_0%,rgba(22,14,9,0.5)_35%,rgba(22,14,9,0.88)_75%,rgba(22,14,9,0.96)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[45%] bg-[linear-gradient(to_top,rgba(22,14,9,0.95),transparent)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(to_bottom,rgba(22,14,9,0.6),transparent)]"
        />
        {/* ember glow from below, slow breath */}
        <div aria-hidden="true" className="hero-ember-glow absolute -bottom-[30%] left-[-10%] h-[70%] w-[70%]" />
        <div aria-hidden="true" className="hero-grain absolute inset-0" />
        <EmberParticles className="absolute inset-0 h-full w-full" />
      </div>

      {/* vertical edge mark (wide screens) */}
      <motion.p
        aria-hidden="true"
        {...(reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 1.2, delay: 1.6 } })}
        className="absolute right-6 top-1/2 hidden -translate-y-1/2 rotate-180 text-[10px] font-bold uppercase tracking-[0.42em] text-creammuted/70 [writing-mode:vertical-rl] 2xl:block"
      >
        Ember &amp; Oak · Fire-led kitchen · Ahmedabad
      </motion.p>

      {/* ── Content ───────────────────────────────────────── */}
      <motion.div
        style={{ opacity: fade, y: contentY }}
        className="wrap-x relative grid flex-1 grid-cols-1 items-end gap-10 pb-28 pt-[112px] sm:pb-10 sm:pt-[120px] lg:grid-cols-12 lg:gap-8 lg:pb-12 lg:pt-[128px]"
      >
        <div className="lg:col-span-8 xl:col-span-7">
          {/* mobile: live status sits above the eyebrow */}
          <motion.p
            {...enter(0.05, 12)}
            className="mb-5 flex items-center gap-2.5 text-[12.5px] font-semibold tracking-[0.02em] text-cream lg:hidden"
            aria-live="polite"
          >
            <StatusDot status={status} />
            {status ? `${status.headline} · ${status.detail}` : "Checking today's service"}
          </motion.p>

          <motion.p {...enter(0.15, 14)} className="flex items-center gap-4 text-[11px] font-bold uppercase tracking-[0.26em] text-linen sm:text-[11.5px]">
            100% vegetarian · Fire-led kitchen
          </motion.p>

          <h1
            id="hero-title"
            className="mt-5 font-display text-[clamp(3.2rem,min(12.5vw,11.5svh),7rem)] font-light leading-[0.94] tracking-[-0.025em] [text-shadow:0_2px_40px_rgba(22,14,9,0.45)]"
          >
            {HEADLINE.map((line, i) => (
              <span key={i} className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className={cn("block", line.indent && "pl-[0.9em] sm:pl-[1.4em]")}
                  initial={reduce ? false : { y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.15, delay: 0.25 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                >
                  {line.content}
                </motion.span>
              </span>
            ))}
          </h1>

          <TextGenerateEffect
            words="A pure vegetarian, wood-fired kitchen on VIP Road, Ahmedabad. The menu changes with the market, often weekly. Jain preparation on request."
            delay={0.85}
            className="mt-6 max-w-[34rem] text-[clamp(1.02rem,1.6vw,1.2rem)] leading-[1.6] text-[#f1e6d2]"
          />

          <motion.div {...enter(1.25)} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-7">
            <Magnetic className="w-full sm:w-auto">
              <Link href="#reservations" className="btn-primary group w-full shadow-[0_18px_40px_-14px_rgba(168,78,40,0.7)]">
                Reserve a table
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </Magnetic>
            <Link
              href="#menu"
              className="group inline-flex min-h-[50px] items-center justify-center gap-2 text-[12.5px] font-bold uppercase tracking-[0.16em] text-[#fff7ea] max-sm:border max-sm:border-[#fff7ea]/40 sm:justify-start"
            >
              <span className="relative">
                See this week&apos;s menu
                <span className="absolute -bottom-1 left-0 hidden h-px w-full origin-left bg-linen transition-transform duration-500 group-hover:scale-x-[0.4] sm:block" />
              </span>
            </Link>
          </motion.div>

          <motion.p {...enter(1.4, 10)} className="mt-5 text-[13px] text-creammuted">
            Walk-ins welcome at the counter. Book ahead for Friday to Sunday.
          </motion.p>
        </div>

        <motion.div
          {...(reduce
            ? {}
            : { initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1, delay: 1.1, ease: EASE } })}
          className="hidden lg:col-span-4 lg:col-start-9 lg:block xl:col-span-4 xl:col-start-9"
        >
          <TonightCard status={status} />
        </motion.div>
      </motion.div>

      {/* ── Info rail ─────────────────────────────────────── */}
      <motion.div
        {...(reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 1, delay: 1.5 } })}
        className="relative hidden border-t border-[#fff7ea]/15 bg-[rgba(22,14,9,0.45)] backdrop-blur-md sm:block"
      >
        <div className="wrap-x grid grid-cols-1 items-center gap-y-3 py-4 text-[11.5px] font-bold uppercase tracking-[0.18em] text-[#efe3cc] sm:grid-cols-[1fr_auto] lg:grid-cols-[auto_auto_1fr_auto] lg:gap-x-10">
          <a
            href={CONTACT.mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 no-underline hover:text-[#fff7ea]"
          >
            <MapPin className="h-3.5 w-3.5 text-linen" aria-hidden="true" />
            {CONTACT.addressShort}
            <ArrowUpRight className="h-3 w-3 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden="true" />
          </a>
          <span className="hidden items-center gap-2.5 lg:inline-flex">
            <span className="h-3 w-px bg-[#fff7ea]/25" aria-hidden="true" />
            Tue to Sun · Lunch &amp; dinner · Mondays closed
          </span>
          <span className="hidden text-creammuted/80 lg:block lg:justify-self-end">Pure vegetarian · Eggless</span>
          <Link
            href="#story"
            aria-label="Scroll to our story"
            className="group hidden items-center gap-3 justify-self-end no-underline hover:text-[#fff7ea] sm:inline-flex"
          >
            Scroll
            <span className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-[#fff7ea]/30 transition-colors group-hover:border-[#fff7ea]/70">
              <ArrowDown className="hero-scroll-arrow h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
