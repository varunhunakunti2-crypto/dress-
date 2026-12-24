"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ShoppingBag, User } from "lucide-react";
import type { RailGarment } from "@/components/ui/product-rail-gallery";
import { useInView, usePageVisible } from "@/lib/visibility";

export interface HeroSlide {
  category: string;
  targetId: "tops" | "hoodies" | "pants";
  bg: string;
  item: RailGarment;
}

interface FashionHeroProps {
  slides: HeroSlide[];
  bagCount: number;
  activeSection?: string;
  onOpenBag: () => void;
  onScrollTo: (id: string) => void;
}

const ARC_TRANSITION = {
  type: "spring" as const,
  stiffness: 115,
  damping: 22,
  mass: 1.05,
};

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function slotTarget(offset: number, step: number) {
  switch (offset) {
    case 0:
      return { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1, zIndex: 30 };
    case -1:
      return { x: -step, y: 36, scale: 0.44, rotate: -6, opacity: 0.72, zIndex: 20 };
    case 1:
      return { x: step, y: 36, scale: 0.44, rotate: 6, opacity: 0.76, zIndex: 20 };
    case -2:
      return { x: -step * 1.65, y: 90, scale: 0.28, rotate: -11, opacity: 0, zIndex: 10 };
    default:
      return { x: step * 1.65, y: 90, scale: 0.28, rotate: 11, opacity: 0, zIndex: 10 };
  }
}

const NAV_LINKS = [
  { label: "HOME", id: "hero" },
  { label: "TOPS", id: "tops" },
  { label: "HOODIES", id: "hoodies" },
  { label: "PANTS", id: "pants" },
];

export function FashionHero({
  slides,
  bagCount,
  activeSection = "hero",
  onOpenBag,
  onScrollTo,
}: FashionHeroProps) {
  const [index, setIndex] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const [orbitStep, setOrbitStep] = React.useState(240);
  const sectionRef = React.useRef<HTMLElement | null>(null);
  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const centerImgRef = React.useRef<HTMLImageElement | null>(null);
  const touchStart = React.useRef<{ x: number; y: number } | null>(null);
  const resumeTimer = React.useRef<number | undefined>(undefined);
  const inView = useInView(sectionRef);
  const pageVisible = usePageVisible();
  const activeNow = inView && pageVisible;
  const preloaded = React.useRef(new Set<string>());
  const total = slides.length;
  const current = slides[index] ?? slides[0];

  const resumeLater = React.useCallback(() => {
    if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    setPaused(true);
    resumeTimer.current = window.setTimeout(() => setPaused(false), 6000);
  }, []);

  const go = React.useCallback(
    (delta: number) => {
      resumeLater();
      setIndex((prevIdx) => (prevIdx + delta + total) % total);
    },
    [resumeLater, total],
  );

  React.useEffect(() => () => {
    if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
  }, []);

  // Keep side previews spaced from the centre garment and inside the stage at every width.
  React.useLayoutEffect(() => {
    const stage = stageRef.current;
    const img = centerImgRef.current;
    if (!stage || !img) return;
    const measure = () => {
      const centerW = img.offsetWidth || 200;
      const sideW = centerW * 0.44;
      const gap = clamp(stage.clientWidth * 0.14, 56, 170);
      const ideal = centerW / 2 + sideW / 2 + gap;
      const maxFit = Math.max(160, stage.clientWidth / 2 - sideW / 2 - 16);
      setOrbitStep(Math.round(clamp(ideal, 160, maxFit)));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    observer.observe(img);
    return () => observer.disconnect();
  }, [current?.item.id]);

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
    }, 2600);
    return () => window.clearInterval(timer);
  }, [paused, activeNow, total]);

  const onTouchStart = (event: React.TouchEvent) => {
    const touch = event.touches[0];
    if (touch) touchStart.current = { x: touch.clientX, y: touch.clientY };
  };

  const onTouchEnd = (event: React.TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    const touch = event.changedTouches[0];
    if (!start || !touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      go(dx < 0 ? 1 : -1);
    }
  };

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
      className="relative flex min-h-svh w-full flex-col justify-between overflow-hidden px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] pt-[max(1rem,env(safe-area-inset-top))] text-[#111111] transition-[background-color] duration-1000 ease-out sm:px-6 md:px-14 md:py-8"
    >
      {/* Top Navigation Bar */}
      <header className="relative z-20 flex items-center justify-between gap-2 border-b border-[#d6d0c2] pb-3 sm:pb-4">
        <button
          type="button"
          onClick={() => onScrollTo("hero")}
          className="-my-1 inline-flex min-h-10 items-center font-display text-2xl uppercase tracking-[-0.02em] text-[#111111] transition-opacity hover:opacity-70 md:text-3xl"
        >
          Fashion.
        </button>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex lg:gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => onScrollTo(link.id)}
                aria-current={isActive ? "true" : undefined}
                className={`relative pb-1 text-[13px] font-medium tracking-[-0.02em] transition-colors ${
                  isActive
                    ? "text-[#111111] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-[#111111]"
                    : "text-[#5c5850] hover:text-[#111111]"
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-1 sm:gap-3">
          <button
            type="button"
            onClick={() => onScrollTo("tops")}
            aria-label="Browse collection"
            className="inline-flex size-10 items-center justify-center rounded-full border border-transparent text-[#111111] transition-colors hover:border-[#d6d0c2] hover:bg-[#f5f2ea] sm:size-9"
          >
            <User className="size-4.5" strokeWidth={1.7} />
          </button>

          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Open bag (${bagCount} items)`}
            className="relative inline-flex size-10 items-center justify-center rounded-full border border-transparent text-[#111111] transition-colors hover:border-[#d6d0c2] hover:bg-[#f5f2ea] sm:size-9"
          >
            <ShoppingBag className="size-4.5" strokeWidth={1.7} />
            <span className="absolute -right-0.5 -top-0.5 inline-flex min-w-4 items-center justify-center rounded-full bg-[#e4332a] px-1 text-[10px] font-semibold leading-4 text-white">
              {bagCount}
            </span>
          </button>
        </div>
      </header>

      {/* Compact collection navigation on phones and small tablets */}
      <nav
        aria-label="Mobile collection navigation"
        className="hero-mobile-nav scrollbar-none relative z-20 -mx-4 flex items-center justify-start gap-1 overflow-x-auto border-b border-[#d6d0c2]/60 px-4 py-1.5 sm:-mx-6 sm:px-6 md:hidden"
      >
        {NAV_LINKS.map((link) => {
          const isActive = activeSection === link.id;
          return (
            <button
              key={link.id}
              type="button"
              onClick={() => onScrollTo(link.id)}
              aria-current={isActive ? "true" : undefined}
              className={`relative inline-flex min-h-10 shrink-0 items-center rounded-full px-3 text-[11px] font-medium uppercase tracking-[0.06em] transition-colors ${
                isActive
                  ? "bg-[#111111] text-[#ece8dc]"
                  : "text-[#5c5850] hover:text-[#111111]"
              }`}
            >
              {link.label}
            </button>
          );
        })}
      </nav>

      {/* Center Stage with Massive Compressed Display Watermark & Smooth Circular Orbit */}
      <div className="hero-center relative my-auto flex flex-1 flex-col items-center justify-center py-3 sm:py-4">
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
              className={`hero-watermark font-display uppercase leading-[0.8] tracking-[-0.02em] text-[#111111]/[0.06] ${
                current.category === "T-SHIRT"
                  ? "text-[19vw] md:text-[16vw]"
                  : "text-[25vw] md:text-[21vw]"
              }`}
            >
              {current.category}
            </motion.span>
          </AnimatePresence>
        </div>

        <div
          ref={stageRef}
          className="hero-stage relative z-10 flex h-[48vh] min-h-[280px] max-h-[520px] w-full max-w-6xl items-center justify-center md:h-[58vh]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <AnimatePresence initial={false}>
            {visibleSlots.map(({ offset, slide }) => {
              const target = slotTarget(offset, orbitStep);
              const isCenter = offset === 0;
              const isSide = Math.abs(offset) === 1;
              return (
                <motion.button
                  key={slide.item.id}
                  type="button"
                  initial={slotTarget(offset > 0 ? 2 : -2, orbitStep)}
                  animate={target}
                  exit={slotTarget(offset < 0 ? -2 : 2, orbitStep)}
                  transition={ARC_TRANSITION}
                  onClick={() => {
                    if (isCenter) onScrollTo(slide.targetId);
                    else if (offset === -1) go(-1);
                    else if (offset === 1) go(1);
                  }}
                  aria-label={isCenter ? `Inspect ${slide.item.name}` : `View ${slide.item.name}`}
                  style={{ zIndex: target.zIndex }}
                  className={`absolute flex items-center justify-center outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] ${
                    isCenter ? "flex" : isSide ? "hero-orbit" : "hero-orbit pointer-events-none"
                  }`}
                >
                  {slide.item.image && (
                    <img
                      ref={isCenter ? centerImgRef : undefined}
                      src={slide.item.image}
                      alt={slide.item.name}
                      width={600}
                      height={930}
                      loading={isCenter ? "eager" : "lazy"}
                      fetchPriority={isCenter ? "high" : "auto"}
                      decoding="async"
                      draggable={false}
                      className={`hero-garment h-[44vh] min-h-[250px] max-h-[490px] w-auto select-none object-contain md:h-[54vh] ${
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

        {/* Manual slide controls for touch devices and reduced-motion visitors */}
        <div className="relative z-20 flex items-center justify-center gap-4 pb-1 md:hidden">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous featured piece"
            className="inline-flex size-11 items-center justify-center rounded-full border border-[#d6d0c2] bg-[#f5f2ea] text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-[#ece8dc]"
          >
            <ArrowLeft className="size-4" strokeWidth={1.8} />
          </button>
          <span className="min-w-[4ch] text-center text-[11px] font-medium tabular-nums tracking-[0.12em] text-[#5c5850]">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next featured piece"
            className="inline-flex size-11 items-center justify-center rounded-full border border-[#d6d0c2] bg-[#f5f2ea] text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-[#ece8dc]"
          >
            <ArrowRight className="size-4" strokeWidth={1.8} />
          </button>
        </div>
      </div>

      {/* Bottom Bar: Title/Description Left · Explore More Right */}
      <div className="hero-bottom relative z-20 flex flex-col items-start justify-between gap-4 border-t border-[#d6d0c2] pt-4 sm:gap-6 sm:pt-5 md:flex-row md:items-end">
        {/* Bottom-left editorial copy */}
        <div className="min-h-0 max-w-sm sm:min-h-[88px]">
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
        <div className="flex w-full items-center justify-start gap-3 md:w-auto md:justify-end">
          <span aria-hidden="true" className="hidden h-[2px] w-8 bg-[#111111] sm:block" />
          <button
            type="button"
            onClick={() => onScrollTo(current.targetId)}
            className="rounded-full border border-[#111111] px-6 py-2.5 font-display text-lg uppercase tracking-[0.04em] text-[#111111] transition-colors duration-200 hover:bg-[#111111] hover:text-[#ece8dc]"
          >
            Explore More
          </button>
          <span aria-hidden="true" className="h-[2px] w-5 bg-[#111111] sm:w-8" />
        </div>
      </div>
    </section>
  );
}
