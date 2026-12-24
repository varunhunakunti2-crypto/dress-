"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag, User } from "lucide-react";
import type { RailGarment } from "@/components/ui/product-rail-gallery";
import { useInView, usePageVisible } from "@/lib/visibility";

export interface HeroSlide {
  category: "TOPS" | "HOODIES" | "PANTS";
  targetId: "tops" | "hoodies" | "pants";
  bg: string;
  item: RailGarment;
}

interface FashionHeroProps {
  slides: HeroSlide[];
  bagCount: number;
  onOpenBag: () => void;
  onScrollTo: (id: string) => void;
}

const ARC_TRANSITION = {
  type: "spring" as const,
  stiffness: 115,
  damping: 22,
  mass: 1.05,
};

function slotTarget(offset: number) {
  switch (offset) {
    case 0:
      return { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1, zIndex: 30 };
    case -1:
      return { x: "-33vw", y: 36, scale: 0.44, rotate: -6, opacity: 0.72, zIndex: 20 };
    case 1:
      return { x: "33vw", y: 36, scale: 0.44, rotate: 6, opacity: 0.76, zIndex: 20 };
    case -2:
      return { x: "-52vw", y: 90, scale: 0.28, rotate: -11, opacity: 0, zIndex: 10 };
    default:
      return { x: "52vw", y: 90, scale: 0.28, rotate: 11, opacity: 0, zIndex: 10 };
  }
}

export function FashionHero({ slides, bagCount, onOpenBag, onScrollTo }: FashionHeroProps) {
  const [index, setIndex] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const sectionRef = React.useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef);
  const pageVisible = usePageVisible();
  const activeNow = inView && pageVisible;
  const preloaded = React.useRef(new Set<string>());
  const total = slides.length;
  const current = slides[index] ?? slides[0];

  const go = React.useCallback(
    (delta: number) => {
      setIndex((prevIdx) => (prevIdx + delta + total) % total);
    },
    [total],
  );

  // Preload only the next couple of slide images, once per URL
  React.useEffect(() => {
    if (total === 0) return;
    for (const offset of [-1, 0, 1, 2]) {
      const src = slides[(index + offset + total) % total]?.item.image;
      if (src && !preloaded.current.has(src)) {
        preloaded.current.add(src);
        const img = new Image();
        img.src = src;
      }
    }
  }, [index, slides, total]);

  React.useEffect(() => {
    if (paused || !activeNow || total <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setIndex((prevIdx) => (prevIdx + 1) % total);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [paused, activeNow, total]);

  if (!current) return null;

  // Render 5 circular slots (-2, -1, 0, +1, +2) keyed by slide.item.id so items glide smoothly along the arc
  const visibleSlots = [-2, -1, 0, 1, 2].map((offset) => {
    const slideIndex = (index + offset + total) % total;
    return { offset, slide: slides[slideIndex]!, slideIndex };
  });

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Featured showcase"
      style={{ backgroundColor: current.bg }}
      className="relative flex min-h-svh w-full flex-col justify-between overflow-hidden px-6 py-6 text-[#111111] transition-[background-color] duration-1000 ease-out md:px-14 md:py-8"
    >
      {/* Top Navigation Bar */}
      <header className="relative z-20 flex items-center justify-between border-b border-[#d6d0c2] pb-4">
        <button
          type="button"
          onClick={() => onScrollTo("hero")}
          className="font-display text-2xl uppercase tracking-[-0.02em] text-[#111111] transition-opacity hover:opacity-70 md:text-3xl"
        >
          Fashion.
        </button>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {[
            { label: "HOME", id: "hero", active: true },
            { label: "TOPS", id: "tops", active: false },
            { label: "HOODIES", id: "hoodies", active: false },
            { label: "PANTS", id: "pants", active: false },
          ].map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => onScrollTo(link.id)}
              className={`relative pb-1 text-[13px] font-medium tracking-[-0.02em] transition-colors ${
                link.active
                  ? "text-[#111111] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-[#111111]"
                  : "text-[#5c5850] hover:text-[#111111]"
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onScrollTo("tops")}
            aria-label="Browse collection"
            className="rounded-full border border-transparent p-1.5 text-[#111111] transition-colors hover:border-[#d6d0c2] hover:bg-[#f5f2ea]"
          >
            <User className="size-4.5" strokeWidth={1.7} />
          </button>

          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Open bag (${bagCount} items)`}
            className="relative rounded-full border border-transparent p-1.5 text-[#111111] transition-colors hover:border-[#d6d0c2] hover:bg-[#f5f2ea]"
          >
            <ShoppingBag className="size-4.5" strokeWidth={1.7} />
            <span className="absolute -right-1 -top-0.5 inline-flex min-w-4 items-center justify-center rounded-full bg-[#e4332a] px-1 text-[10px] font-semibold leading-4 text-white">
              {bagCount}
            </span>
          </button>
        </div>
      </header>

      {/* Center Stage with Massive Compressed Display Watermark & Smooth Circular Orbit */}
      <div className="relative my-auto flex flex-1 items-center justify-center py-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex select-none items-center justify-center overflow-hidden"
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={current.category}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[25vw] uppercase leading-[0.8] tracking-[-0.02em] text-[#111111]/[0.06] md:text-[21vw]"
            >
              {current.category}
            </motion.span>
          </AnimatePresence>
        </div>

        <div
          className="relative z-10 flex h-[48vh] min-h-[280px] max-h-[520px] w-full max-w-6xl items-center justify-center md:h-[58vh]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <AnimatePresence initial={false}>
            {visibleSlots.map(({ offset, slide }) => {
              const target = slotTarget(offset);
              const isCenter = offset === 0;
              const isSide = Math.abs(offset) === 1;
              return (
                <motion.button
                  key={slide.item.id}
                  type="button"
                  initial={slotTarget(offset > 0 ? 2 : -2)}
                  animate={target}
                  exit={slotTarget(offset < 0 ? -2 : 2)}
                  transition={ARC_TRANSITION}
                  onClick={() => {
                    if (isCenter) onScrollTo(slide.targetId);
                    else if (offset === -1) go(-1);
                    else if (offset === 1) go(1);
                  }}
                  aria-label={isCenter ? `Inspect ${slide.item.name}` : `View ${slide.item.name}`}
                  style={{ zIndex: target.zIndex }}
                  className={`absolute flex items-center justify-center outline-none ${
                    isSide ? "hidden md:flex" : isCenter ? "flex" : "pointer-events-none hidden md:flex"
                  }`}
                >
                  {slide.item.image && (
                    <img
                      src={slide.item.image}
                      alt={slide.item.name}
                      width={600}
                      height={930}
                      loading={isCenter ? "eager" : "lazy"}
                      fetchPriority={isCenter ? "high" : "auto"}
                      decoding="async"
                      draggable={false}
                      className={`h-[44vh] min-h-[250px] max-h-[490px] w-auto select-none object-contain md:h-[54vh] ${
                        isCenter
                          ? "drop-shadow-[0_26px_32px_rgba(0,0,0,0.16)]"
                          : "drop-shadow-[0_14px_18px_rgba(0,0,0,0.12)]"
                      }`}
                    />
                  )}
                </motion.button>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Bar: Title/Description Left · Explore More Right */}
      <div className="relative z-20 flex flex-col items-start justify-between gap-6 border-t border-[#d6d0c2] pt-5 md:flex-row md:items-end">
        {/* Bottom-left editorial copy */}
        <div className="min-h-[88px] max-w-sm">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="inline-block rounded-full bg-[#e4332a] px-2.5 py-0.5 text-[11px] font-medium text-white">
                {current.category} · {current.item.tag ?? "NEW"}
              </span>
              <h1 className="mt-2 font-display text-3xl uppercase leading-[0.95] tracking-[-0.02em] text-[#111111] sm:text-4xl">
                {current.item.name}
              </h1>
              {current.item.description && (
                <p className="mt-1.5 text-xs font-medium leading-relaxed text-[#5c5850] sm:text-[14px]">
                  {current.item.description}
                </p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom-right Explore More CTA */}
        <div className="flex items-center justify-start gap-3 md:justify-end">
          <span aria-hidden="true" className="h-[2px] w-8 bg-[#111111]" />
          <button
            type="button"
            onClick={() => onScrollTo(current.targetId)}
            className="rounded-full border border-[#111111] px-6 py-2.5 font-display text-lg uppercase tracking-[0.04em] text-[#111111] transition-colors duration-200 hover:bg-[#111111] hover:text-[#ece8dc]"
          >
            Explore More
          </button>
          <span aria-hidden="true" className="h-[2px] w-8 bg-[#111111]" />
        </div>
      </div>
    </section>
  );
}
