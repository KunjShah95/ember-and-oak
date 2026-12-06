"use client";

/**
 * HeroParallax: infinite marquee gallery with scroll-velocity boost.
 *
 * Two rows loop forever in opposite directions: row one drifts right,
 * row two drifts left. Scrolling the page adds speed (and flips direction
 * when scrolling up), so the gallery feels tied to the reader's hand, then
 * eases back to its resting drift. Hovering a row slows it right down so a
 * photo can be looked at. The plane settles from a slight tilt as it enters.
 *
 * transform-only animation; reduced-motion visitors get static rows.
 */
import Image from "next/image";
import { useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";

export interface ParallaxImage {
  src: string;
  alt: string;
  caption: string;
}

const SPRING = { stiffness: 110, damping: 26, mass: 0.45 };

/** wrap v into [min, max) */
const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

function Card({ image, hidden }: { image: ParallaxImage; hidden?: boolean }) {
  return (
    <figure
      aria-hidden={hidden || undefined}
      className="group relative m-0 h-[200px] w-[280px] flex-none overflow-hidden rounded-[3px] bg-espresso shadow-[0_18px_40px_-22px_rgba(33,23,18,0.55)] transition-transform duration-500 ease-[cubic-bezier(0.22,0.61,0.21,1)] hover:-translate-y-2.5 sm:h-[250px] sm:w-[370px] lg:h-[300px] lg:w-[460px]"
    >
      <Image
        src={image.src}
        alt={hidden ? "" : image.alt}
        fill
        sizes="(max-width: 640px) 280px, (max-width: 1024px) 370px, 460px"
        loading="lazy"
        className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,0.61,0.21,1)] group-hover:scale-[1.07]"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_top,rgba(24,15,10,0.82)_0%,rgba(24,15,10,0.15)_45%,transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      <figcaption className="absolute inset-x-0 bottom-0 translate-y-3 p-5 font-display text-[1.15rem] leading-snug text-[#fff7ea] opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
        {image.caption}
      </figcaption>
    </figure>
  );
}

/**
 * One looping row. `direction` 1 drifts right, -1 drifts left.
 * The list is rendered twice; x wraps across one copy's width (-50%..0).
 */
function MarqueeRow({
  images,
  direction,
  baseSpeed = 1.3,
  reduce,
}: {
  images: ParallaxImage[];
  direction: 1 | -1;
  baseSpeed?: number; // percent of one copy per second
  reduce: boolean | null;
}) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const velocityFactor = useTransform(smoothVelocity, [-1000, 0, 1000], [-4, 0, 4], { clamp: false });
  const [hovered, setHovered] = useState(false);
  const hoverFactor = useSpring(1, { stiffness: 120, damping: 20 });
  const dir = useRef<number>(direction);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    hoverFactor.set(hovered ? 0.12 : 1);
    const v = velocityFactor.get();
    // scrolling up reverses the drift, scrolling down restores it
    if (v < -0.05) dir.current = -direction;
    else if (v > 0.05) dir.current = direction;
    const move = dir.current * baseSpeed * (delta / 1000) * (1 + Math.abs(v)) * hoverFactor.get();
    baseX.set(wrap(-50, 0, baseX.get() + move));
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  return (
    <div
      className="overflow-hidden"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.div style={reduce ? undefined : { x }} className="flex w-max">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex flex-none gap-5 pr-5 lg:gap-7 lg:pr-7">
            {images.map((img) => (
              <Card key={`${copy}-${img.src}`} image={img} hidden={copy === 1} />
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function HeroParallax({ images }: { images: ParallaxImage[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  // Plane settles from a slight tilt to flat as it enters view.
  const rotateX = useSpring(useTransform(scrollYProgress, [0, 0.4], [12, 0]), SPRING);
  const opacity = useSpring(useTransform(scrollYProgress, [0, 0.25], [0.7, 1]), SPRING);
  const y = useSpring(useTransform(scrollYProgress, [0, 0.4], [50, 0]), SPRING);

  const half = Math.ceil(images.length / 2);

  return (
    <div
      ref={ref}
      className="relative py-10 [perspective:1400px] [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
    >
      <motion.div
        style={reduce ? undefined : { rotateX, opacity, y }}
        className="flex origin-top flex-col gap-5 [transform-style:preserve-3d] lg:gap-7"
      >
        <MarqueeRow images={images.slice(0, half)} direction={1} reduce={reduce} />
        <MarqueeRow images={images.slice(half)} direction={-1} reduce={reduce} baseSpeed={1.5} />
      </motion.div>
    </div>
  );
}
