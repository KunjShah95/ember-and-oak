"use client";

/**
 * LensImage: Aceternity-style image lens. A circular magnifier follows the
 * cursor (desktop pointers only) at 1.8x zoom. Touch devices keep the plain
 * photograph, so nothing is hidden behind the interaction.
 */
import Image from "next/image";
import { useState, type MouseEvent } from "react";

const LENS = 180;
const ZOOM = 1.8;

export function LensImage({
  src,
  alt,
  className,
  sizes = "900px",
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
}) {
  const [lens, setLens] = useState<{ x: number; y: number; w: number; h: number } | null>(null);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setLens({ x: e.clientX - rect.left, y: e.clientY - rect.top, w: rect.width, h: rect.height });
  };

  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={() => setLens(null)}
      className={`group/lens relative overflow-hidden ${className ?? ""}`}
    >
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" loading="lazy" />
      {lens && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-10 hidden overflow-hidden rounded-full border border-cream/70 shadow-[0_18px_50px_rgba(24,15,10,0.35)] md:block"
          style={{ width: LENS, height: LENS, left: lens.x - LENS / 2, top: lens.y - LENS / 2 }}
        >
          <div
            className="absolute"
            style={{
              width: lens.w * ZOOM,
              height: lens.h * ZOOM,
              left: -(lens.x * ZOOM - LENS / 2),
              top: -(lens.y * ZOOM - LENS / 2),
            }}
          >
            <Image src={src} alt="" fill sizes="900px" className="object-cover" loading="lazy" />
          </div>
        </div>
      )}
      <span className="absolute bottom-3 right-3 z-10 hidden bg-espresso/60 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-cream opacity-0 transition-opacity duration-300 group-hover/lens:opacity-100 md:block">
        Hover to zoom
      </span>
    </div>
  );
}
