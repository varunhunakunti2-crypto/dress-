"use client";

import * as React from "react";
import { ArrowLeft, ArrowRight, ShoppingBag, User } from "lucide-react";
import type { RailGarment } from "@/components/ui/product-rail-gallery";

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

export function FashionHero({ slides, bagCount, onOpenBag, onScrollTo }: FashionHeroProps) {
  const [index, setIndex] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const total = slides.length;
  const current = slides[index] ?? slides[0];
  const prev = slides[(index - 1 + total) % total] ?? slides[0];
  const next = slides[(index + 1) % total] ?? slides[0];

  const go = React.useCallback(
    (delta: number) => {
      setIndex((prevIdx) => (prevIdx + delta + total) % total);
    },
    [total],
  );

  React.useEffect(() => {
    if (paused || total <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setIndex((prevIdx) => (prevIdx + 1) % total);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [paused, total]);

  if (!current) return null;

  return (
    <section
      id="hero"
      aria-label="Featured showcase"
      style={{ backgroundColor: current.bg }}
      className="relative flex min-h-svh w-full flex-col justify-between overflow-hidden px-4 py-4 text-[#111111] transition-[background-color] duration-700 ease-out sm:px-6 sm:py-5 md:px-14 md:py-8"
    >
      {/* Top Navigation Bar */}
      <header className="relative z-20 flex items-center justify-between border-b border-[#d6d0c2] pb-3 sm:pb-4">
        <button
          type="button"
          onClick={() => onScrollTo("hero")}
          className="font-display text-xl uppercase tracking-[-0.02em] text-[#111111] transition-opacity hover:opacity-70 sm:text-2xl md:text-3xl"
        >
          Fashion.
        </button>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex lg:gap-8">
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

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => onScrollTo("tops")}
            aria-label="Browse collection"
            className="rounded-[4px] border border-transparent p-1.5 text-[#111111] transition-colors hover:border-[#d6d0c2] hover:bg-[#f5f2ea]"
          >
            <User className="size-4.5" strokeWidth={1.7} />
          </button>

          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Open bag (${bagCount} items)`}
            className="relative rounded-[4px] border border-transparent p-1.5 text-[#111111] transition-colors hover:border-[#d6d0c2] hover:bg-[#f5f2ea]"
          >
            <ShoppingBag className="size-4.5" strokeWidth={1.7} />
            <span className="absolute -right-1 -top-0.5 inline-flex min-w-4 items-center justify-center rounded-full bg-[#e4332a] px-1 text-[10px] font-semibold leading-4 text-white">
              {bagCount}
            </span>
          </button>
        </div>
      </header>

      {/* Compact collection nav on small screens */}
      <nav aria-label="Mobile collection navigation" className="relative z-20 flex items-center justify-between gap-1 overflow-x-auto border-b border-[#d6d0c2]/60 py-2 md:hidden">
        {[
          { label: "HOME", id: "hero" },
          { label: "TOPS", id: "tops" },
          { label: "HOODIES", id: "hoodies" },
          { label: "PANTS", id: "pants" },
        ].map((link) => (
          <button
            key={link.id}
            type="button"
            onClick={() => onScrollTo(link.id)}
            className="shrink-0 rounded-[3px] px-2 py-1 text-[11px] font-medium uppercase tracking-[0.04em] text-[#5c5850] transition-colors hover:text-[#111111]"
          >
            {link.label}
          </button>
        ))}
      </nav>

      {/* Center Stage with Massive Compressed Display Watermark & Circular Orbit Garments */}
      <div className="hero-center relative my-auto flex flex-1 items-center justify-center py-2 sm:py-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex select-none items-center justify-center overflow-hidden"
        >
          <span
            key={current.category}
            className="hero-watermark animate-in fade-in font-display text-[25vw] uppercase leading-[0.8] tracking-[-0.02em] text-[#111111]/[0.06] md:text-[21vw]"
          >
            {current.category}
          </span>
        </div>

        {/* Main Active Garment + Left/Right Circular Orbit Previews */}
        <div
          className="relative z-10 flex w-full max-w-5xl items-center justify-center"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Previous Garment on Left Arc */}
          {prev && prev.item.id !== current.item.id && (
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={`Previous: ${prev.item.name}`}
              className="hero-orbit group absolute left-[3%] top-[56%] -translate-y-1/2 flex-col items-center opacity-75 transition-all duration-500 hover:scale-105 hover:opacity-100 lg:left-[6%]"
            >
              {prev.item.image && (
                <img
                  key={prev.item.id}
                  src={prev.item.image}
                  alt={prev.item.name}
                  draggable={false}
                  className="hero-prev-enter h-[24vh] max-h-[220px] w-auto object-contain drop-shadow-[0_14px_18px_rgba(0,0,0,0.14)]"
                />
              )}
            </button>
          )}

          {/* Active Center Garment */}
          <button
            type="button"
            onClick={() => onScrollTo(current.targetId)}
            aria-label={`Inspect ${current.item.name}`}
            className="group relative flex flex-col items-center outline-none"
          >
            {current.item.image && (
              <img
                key={current.item.id}
                src={current.item.image}
                alt={current.item.name}
                draggable={false}
                className="hero-garment hero-enter h-[min(38dvh,320px)] min-h-[150px] max-h-[420px] w-auto object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,0.16)] transition-transform duration-500 group-hover:scale-[1.03] sm:h-[min(46dvh,440px)] md:h-[56vh] md:max-h-[500px]"
              />
            )}
          </button>

          {/* Next Garment on Right Arc */}
          {next && next.item.id !== current.item.id && (
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={`Next: ${next.item.name}`}
              className="hero-orbit group absolute right-[3%] top-[56%] -translate-y-1/2 flex-col items-center opacity-80 transition-all duration-500 hover:scale-105 hover:opacity-100 lg:right-[6%]"
            >
              {next.item.image && (
                <img
                  key={next.item.id}
                  src={next.item.image}
                  alt={next.item.name}
                  draggable={false}
                  className="hero-preview-enter h-[24vh] max-h-[220px] w-auto object-contain drop-shadow-[0_14px_18px_rgba(0,0,0,0.14)]"
                />
              )}
            </button>
          )}
        </div>
      </div>

      {/* Bottom Bar: Title/Description Left · Arrows Center · Explore More Right */}
      <div className="hero-bottom relative z-20 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-3 border-t border-[#d6d0c2] pt-3 sm:gap-x-4 sm:pt-4 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-6 md:pt-5">
        {/* Bottom-left editorial copy */}
        <div key={current.item.id} className="animate-in fade-in col-span-2 max-w-sm md:col-span-1">
          <span className="inline-block rounded-full bg-[#e4332a] px-2.5 py-0.5 text-[10px] font-medium text-white sm:text-[11px]">
            {current.category} · {current.item.tag ?? "NEW"}
          </span>
          <h1 className="mt-1.5 font-display text-2xl uppercase leading-[0.95] tracking-[-0.02em] text-[#111111] sm:mt-2 sm:text-4xl">
            {current.item.name}
          </h1>
          {current.item.description && (
            <p className="mt-1 text-[11px] font-medium leading-snug text-[#5c5850] sm:mt-1.5 sm:text-[14px] sm:leading-relaxed">
              {current.item.description}
            </p>
          )}
        </div>

        {/* Bottom-center circular arrow controls */}
        <div className="flex items-center justify-start gap-2.5 sm:gap-3 md:justify-center">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous featured piece"
            className="flex size-10 items-center justify-center rounded-full border border-[#d6d0c2] bg-[#f5f2ea] text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-[#ece8dc] sm:size-11"
          >
            <ArrowLeft className="size-4" strokeWidth={1.8} />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next featured piece"
            className="flex size-10 items-center justify-center rounded-full border border-[#d6d0c2] bg-[#f5f2ea] text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-[#ece8dc] sm:size-11"
          >
            <ArrowRight className="size-4" strokeWidth={1.8} />
          </button>
        </div>

        {/* Bottom-right Explore More CTA */}
        <div className="flex items-center justify-end gap-2 sm:gap-3">
          <span aria-hidden="true" className="hidden h-[2px] w-8 bg-[#111111] sm:block" />
          <button
            type="button"
            onClick={() => onScrollTo(current.targetId)}
            className="rounded-[4px] border border-[#111111] px-2 py-1.5 font-display text-base uppercase tracking-[0.04em] text-[#111111] transition-colors duration-200 hover:bg-[#111111] hover:text-[#ece8dc] sm:px-4 sm:py-2 sm:text-lg"
          >
            Explore More
          </button>
          <span aria-hidden="true" className="h-[2px] w-4 bg-[#111111] sm:w-8" />
        </div>
      </div>
    </section>
  );
}
