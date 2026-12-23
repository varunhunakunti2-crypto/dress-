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
  const total = slides.length;
  const current = slides[index] ?? slides[0];
  const next = slides[(index + 1) % total] ?? slides[0];

  const go = React.useCallback(
    (delta: number) => {
      setIndex((prev) => (prev + delta + total) % total);
    },
    [total],
  );

  if (!current) return null;

  return (
    <section
      id="hero"
      aria-label="Featured showcase"
      style={{ backgroundColor: current.bg }}
      className="relative flex min-h-svh w-full flex-col justify-between overflow-hidden px-6 py-6 text-foreground transition-[background-color] duration-700 ease-out md:px-14 md:py-8"
    >
      {/* Top Navigation Bar */}
      <header className="relative z-20 flex items-center justify-between">
        <button
          type="button"
          onClick={() => onScrollTo("hero")}
          className="text-xl font-bold tracking-tight text-foreground md:text-2xl"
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
              className={`relative pb-1 text-[11px] font-semibold tracking-[0.18em] transition-colors ${
                link.active
                  ? "text-foreground after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => onScrollTo("tops")}
            aria-label="Browse collection"
            className="rounded-full p-1.5 text-foreground/80 transition-colors hover:bg-foreground/5 hover:text-foreground"
          >
            <User className="size-4.5" strokeWidth={1.7} />
          </button>

          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Open bag (${bagCount} items)`}
            className="relative rounded-full p-1.5 text-foreground/80 transition-colors hover:bg-foreground/5 hover:text-foreground"
          >
            <ShoppingBag className="size-4.5" strokeWidth={1.7} />
            <span className="absolute -right-1 -top-0.5 inline-flex min-w-4 items-center justify-center rounded-full bg-red-600 px-1 text-[9px] font-bold leading-4 text-white">
              {bagCount}
            </span>
          </button>
        </div>
      </header>

      {/* Center Stage with Massive Watermark & Floating Garments */}
      <div className="relative my-auto flex flex-1 items-center justify-center py-4">
        {/* Giant background watermark text */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex select-none items-center justify-center overflow-hidden"
        >
          <span
            key={current.category}
            className="animate-in fade-in text-[21vw] font-black uppercase leading-none tracking-[-0.04em] text-foreground/[0.06] md:text-[17vw]"
          >
            {current.category}
          </span>
        </div>

        {/* Main Active Garment + Secondary Preview Garment */}
        <div className="relative z-10 flex w-full max-w-5xl items-center justify-center">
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
                className="animate-in fade-in h-[46vh] min-h-[260px] max-h-[500px] w-auto object-contain drop-shadow-[0_22px_28px_rgba(0,0,0,0.14)] transition-transform duration-500 group-hover:scale-[1.03] md:h-[56vh]"
              />
            )}
            {/* Soft studio floor shadow */}
            <div className="mt-2 h-4 w-44 rounded-full bg-black/15 blur-md md:w-56" />
          </button>

          {/* Secondary Next Garment Preview on Right */}
          {next && next.item.id !== current.item.id && (
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={`Next: ${next.item.name}`}
              className="group absolute right-[2%] top-1/2 hidden -translate-y-1/2 flex-col items-center opacity-85 transition-all duration-500 hover:scale-105 hover:opacity-100 md:flex lg:right-[6%]"
            >
              {next.item.image && (
                <img
                  key={next.item.id}
                  src={next.item.image}
                  alt={next.item.name}
                  draggable={false}
                  className="h-[24vh] max-h-[230px] w-auto object-contain drop-shadow-[0_14px_18px_rgba(0,0,0,0.12)]"
                />
              )}
              <div className="mt-1 h-2.5 w-24 rounded-full bg-black/12 blur-sm" />
            </button>
          )}
        </div>
      </div>

      {/* Bottom Bar: Title/Description Left · Arrows Center · Explore More Right */}
      <div className="relative z-20 grid grid-cols-1 items-end gap-6 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
        {/* Bottom-left editorial copy */}
        <div key={current.item.id} className="animate-in fade-in max-w-sm">
          <h1 className="text-xl font-black uppercase tracking-tight text-foreground sm:text-2xl">
            {current.item.name}
          </h1>
          {current.item.description && (
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
              {current.item.description}
            </p>
          )}
        </div>

        {/* Bottom-center circular arrow controls */}
        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous featured piece"
            className="flex size-11 items-center justify-center rounded-full border border-foreground/25 bg-transparent text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
          >
            <ArrowLeft className="size-4" strokeWidth={1.6} />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next featured piece"
            className="flex size-11 items-center justify-center rounded-full border border-foreground/25 bg-transparent text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
          >
            <ArrowRight className="size-4" strokeWidth={1.6} />
          </button>
        </div>

        {/* Bottom-right Explore More CTA */}
        <div className="flex items-center justify-start gap-4 md:justify-end">
          <span aria-hidden="true" className="hidden h-px w-12 bg-foreground/30 sm:block" />
          <button
            type="button"
            onClick={() => onScrollTo(current.targetId)}
            className="rounded-full border border-foreground/35 px-6 py-2.5 text-xs font-medium tracking-wide text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
          >
            Explore More
          </button>
        </div>
      </div>
    </section>
  );
}
