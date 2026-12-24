"use client";

import * as React from "react";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { FashionHero, type HeroSlide } from "@/components/FashionHero";
import ClothingRailHero from "@/components/ui/product-rail-gallery";
import type { RailGarment } from "@/components/ui/product-rail-gallery";
import { BubbleButton } from "@/components/ui/bubble-button";

export const RAIL_DEMO_ITEMS: RailGarment[] = [
  {
    id: "bone-tee",
    name: "Heavyweight tee · Bone",
    kind: "tee",
    color: "#EFEBE2",
    tag: "$48",
    description: "240 gsm organic cotton with a tonal DHxWHY embroidery on the chest.",
    details: ["240 gsm", "Regular fit", "Tonal embroidery"],
    image: "https://cdn.21st.dev/assets/mirror/14/1485bf44725b18fcdba71bfae54d67d648ab3bff4b24215a042c0cc4c895a2e6.webp",
    backImage: "https://cdn.21st.dev/assets/mirror/69/69937e656430ae33d950303e0d53051273e5b02189750ef1e7429ec4bbf95e20.webp",
    sideImage: "https://cdn.21st.dev/assets/mirror/83/838468c32f16b4acba62e4601276737411156052444712ff2534fefe994a7bed.webp",
  },
  {
    id: "cc-graphic",
    name: "Graphic tee · CCgather",
    kind: "tee",
    color: "#101214",
    tag: "$52",
    description: "Black tee with the CCgather wordmark printed front and back.",
    details: ["240 gsm", "Regular fit", "Screen print"],
    image: "https://cdn.21st.dev/assets/mirror/d7/d769f183472d0fd98a7aff2a643593748cd36ef9da1497d9bf6f0d87d1025a9b.webp",
    backImage: "https://cdn.21st.dev/assets/mirror/fe/fec6f7e96b198cc5b9aad333ca2c4c10968a746d87f6dc11d9c118607b509058.webp",
    sideImage: "https://cdn.21st.dev/assets/mirror/b3/b3b6984ea94b8b8cd19fb15387e89dca457ac0f947115c2a54a33217e4fb4571.webp",
  },
  {
    id: "oxford-sky",
    name: "Oxford shirt · Sky",
    kind: "shirt",
    color: "#A3D3EB",
    tag: "$74",
    description: "Pale sky oxford with a button-down collar and a tiny Maestiq embroidery.",
    details: ["Oxford cotton", "Button-down collar", "Chest pocket"],
    image: "https://cdn.21st.dev/assets/mirror/47/470a7723cef068f81e8a4c09d1ab3f8630c61b734c2168b10f3858e45efbf31f.webp",
    backImage: "https://cdn.21st.dev/assets/mirror/9b/9be14e5dce879756775677e2d82dadc2ad9a1690b7df2f82de360cb3600d0ee5.webp",
    sideImage: "https://cdn.21st.dev/assets/mirror/59/5984d5ca60fd1aeee7e688ec33c2219a1c537fcde90d2accab813c13985f8632.webp",
  },
  {
    id: "cardigan-olive",
    name: "Knit cardigan · Olive",
    kind: "knit",
    color: "#758151",
    tag: "$96",
    description: "Chunky olive wool cardigan with wooden buttons and ribbed trims.",
    details: ["Lambswool", "Wooden buttons", "V-neck"],
    image: "https://cdn.21st.dev/assets/mirror/58/581b13c5ca241c653dc94d2c8048c92a60f022cfbaaf153261076d3a6655827e.webp",
    backImage: "https://cdn.21st.dev/assets/mirror/d9/d9178d906d37268565cf10af3431aee543aacfc73610f7fa7b0fa4758c498cb3.webp",
    sideImage: "https://cdn.21st.dev/assets/mirror/de/dee1c529600e0460413f1a9b07a29bedb7ea7dc96181fce5d9d6501231e6e45d.webp",
  },
  {
    id: "hoodie-heather",
    name: "Hoodie · Maestiq",
    kind: "hoodie",
    color: "#A0A5AB",
    tag: "$88",
    description: "Heather fleece hoodie with the Maestiq wordmark across the chest.",
    details: ["400 gsm fleece", "Kangaroo pocket", "Chest print"],
    image: "https://cdn.21st.dev/assets/mirror/51/51750ba098dd622df46695bca781b3f0ec336a36b93b070e638cc04455def6d6.webp",
    backImage: "https://cdn.21st.dev/assets/mirror/e7/e75c4ac8fb7f14caae756338a31f81f1437bb312b78e0d7d906e9f956e7968fa.webp",
    sideImage: "https://cdn.21st.dev/assets/mirror/a2/a2eb2463d52146c341ede6bb9f6067e917a23eb29b7b1d1d4c40ac084a01c7ce.webp",
  },
  {
    id: "sweat-lilac",
    name: "Crewneck sweatshirt · Lilac",
    kind: "knit",
    color: "#CCB2E0",
    tag: "$78",
    description: "Muted lilac fleece crewneck with a raised DHxWHY puff print.",
    details: ["400 gsm fleece", "Ribbed trims", "Puff print"],
    image: "https://cdn.21st.dev/assets/mirror/8e/8e38660e2add9637c27846d9b8d620f2abb228a5a153ccfd7b1c808b6845e1f8.webp",
    backImage: "https://cdn.21st.dev/assets/mirror/b9/b9214a6e009ce4b3044595a51ea010c299135bab5b26775c43d7175c86e77898.webp",
    sideImage: "https://cdn.21st.dev/assets/mirror/59/591872e42b483c43c1cd08a3ac4d7d40c0b5fa2bc585a36096faded2e696e84e.webp",
  },
  {
    id: "polo-forest",
    name: "Piqué polo · Forest",
    kind: "tee",
    color: "#185B37",
    tag: "$62",
    description: "Forest piqué polo with a bone CCgather embroidery on the chest.",
    details: ["Piqué knit", "Two-button placket", "Embroidered"],
    image: "https://cdn.21st.dev/assets/mirror/19/19fe43cb681195ae227e3164088d86a07a1b6e33cc54c6e35637374736a16894.webp",
    backImage: "https://cdn.21st.dev/assets/mirror/e0/e095182b1a7f04e600c5662aa871b4c055c294b152586817d84e312c22f744cf.webp",
    sideImage: "https://cdn.21st.dev/assets/mirror/00/005a8e10be234bc40917f3153208b8196ba1610c53c987e39942da1f4a7cd808.webp",
  },
  {
    id: "henley-brick",
    name: "Henley · Brick",
    kind: "knit",
    color: "#B05139",
    tag: "$56",
    description: "Dusty brick henley with a three-button placket, worn in from day one.",
    details: ["Slub cotton", "Three buttons", "Long sleeve"],
    image: "https://cdn.21st.dev/assets/mirror/84/84aa4b0e21ed11fcbc083647a607b94ee3a6c21cb66c114cfb1dad0792c15499.webp",
    backImage: "https://cdn.21st.dev/assets/mirror/01/01c299df56a29afca8dad4a64858bd506667338bfbd0435118e6c3698c7881b3.webp",
    sideImage: "https://cdn.21st.dev/assets/mirror/9c/9ca38eeb156aae7d199d3c1ffb7947e395f77d1f094eea006c1b5fbb22352b4e.webp",
  },
  {
    id: "breton",
    name: "Breton long sleeve",
    kind: "knit",
    color: "#E4DFD3",
    tag: "$58",
    description: "Classic ink-and-bone Breton stripe with a boat neck.",
    details: ["220 gsm", "Boat neck", "Long sleeve"],
    image: "https://cdn.21st.dev/assets/mirror/09/096002a95aba7de9c197de4cb5c78cbbe17c1677b19c547cc20c6dbef47a899c.webp",
    backImage: "https://cdn.21st.dev/assets/mirror/74/74408a7dbb4f4fc6761ebb8d6ed93187248cddf75e1c2e70d38d04dfdd328776.webp",
    sideImage: "https://cdn.21st.dev/assets/mirror/ed/eda3afca537071a80d7d82b3f0d1055b56f1f3263c20772224bae6660bf4072c.webp",
  },
  {
    id: "oversized-ochre",
    name: "Oversized tee · CCgather",
    kind: "tee",
    color: "#DE9C31",
    tag: "$52",
    description: "Boxy ochre tee with a small chest mark and a large CCgather back print.",
    details: ["Oversized", "Dropped shoulder", "Back print"],
    image: "https://cdn.21st.dev/assets/mirror/72/7208c811f54e123dd7b1a5c1c3926f43ca832f6c4c20c45de10671ffd544409d.webp",
    backImage: "https://cdn.21st.dev/assets/mirror/d3/d356989b7bc741c5cfc934cac34983dfb24d5d6a6b6e7b8b7f6b27cd3eceae69.webp",
    sideImage: "https://cdn.21st.dev/assets/mirror/bf/bf94beeafb21f9cb21aa45057a67dc8a2e23ba95c7ac0f79dd27ba3ce4a1230c.webp",
  },
];

export const HOODIE_RAIL_ITEMS: RailGarment[] = [
  {
    id: "hoodie-cyberpunk-acid",
    name: "Cyberpunk wings hoodie · Washed Charcoal",
    kind: "hoodie",
    color: "#292A2D",
    trim: "#1B1C1E",
    tag: "$118",
    description: "480 gsm acid-washed fleece hoodie with gothic winged Cyberpunk chest, back, and sleeve prints.",
    details: ["480 gsm fleece", "Acid wash", "Sleeve & back print"],
    image: "/hoodies/cyberpunk-front.webp",
    backImage: "/hoodies/cyberpunk-back.webp",
    sideImage: "/hoodies/cyberpunk-side.webp",
  },
  {
    id: "hoodie-hyperdrive-cream",
    name: "Hyperdrive Apex hoodie · Cream",
    kind: "hoodie",
    color: "#E8E2D5",
    trim: "#1D4ED8",
    tag: "$124",
    description: "Heavyweight cream fleece hoodie with cobalt drawcords, Hyperdrive chest mark, and Apex mecha back print.",
    details: ["480 gsm fleece", "Cobalt cords", "Mecha back print"],
    image: "/hoodies/hyperdrive-front.webp",
    backImage: "/hoodies/hyperdrive-back.webp",
    sideImage: "/hoodies/hyperdrive-side.webp",
  },
  {
    id: "hoodie-neotokyo-plum",
    name: "Neo Tokyo // 1999 hoodie · Plum",
    kind: "hoodie",
    color: "#3F2B4D",
    trim: "#EC4899",
    tag: "$128",
    description: "Acid-washed plum fleece hoodie with neon katakana sleeve print and Night Runners back art.",
    details: ["480 gsm fleece", "Acid-wash plum", "Neon screen print"],
    image: "/hoodies/neotokyo-front.webp",
    backImage: "/hoodies/neotokyo-back.webp",
    sideImage: "/hoodies/neotokyo-side.webp",
  },
  {
    id: "hoodie-solstice-espresso",
    name: "Solstice Earthworks hoodie · Espresso",
    kind: "hoodie",
    color: "#4B382E",
    trim: "#8B9B6E",
    tag: "$122",
    description: "Espresso heavyweight fleece hoodie with botanical compass back art and sleeve print.",
    details: ["480 gsm fleece", "Botanical print", "Espresso wash"],
    image: "/hoodies/solstice-front.webp",
    backImage: "/hoodies/solstice-back.webp",
    sideImage: "/hoodies/solstice-side.webp",
  },
  {
    id: "hoodie-renaissance-olive",
    name: "Neo-Archive Renaissance hoodie · Olive",
    kind: "hoodie",
    color: "#434A37",
    trim: "#B54A3A",
    tag: "$126",
    description: "Washed olive heavyweight hoodie with gothic Neo-Archive crest and Renaissance angel back print.",
    details: ["480 gsm fleece", "Gothic sleeve print", "Olive wash"],
    image: "/hoodies/renaissance-front.webp",
    backImage: "/hoodies/renaissance-back.webp",
    sideImage: "/hoodies/renaissance-side.webp",
  },
  {
    id: "hoodie-cyber-angel-pink",
    name: "Cyber Angel hoodie · Blush Pink",
    kind: "hoodie",
    color: "#E4A3B3",
    trim: "#EC4899",
    tag: "$128",
    description: "Blush pink heavyweight fleece hoodie with chrome barbed-wire wings and Heaven Sent back print.",
    details: ["480 gsm fleece", "Chrome wings", "Angelic // 01"],
    image: "/hoodies/angel-front.webp",
    backImage: "/hoodies/angel-back.webp",
    sideImage: "/hoodies/angel-side.webp",
  },
  {
    id: "hoodie-speedway-ochre",
    name: "Speedway Motor Club hoodie · Ochre",
    kind: "hoodie",
    color: "#D9A43B",
    trim: "#18191B",
    tag: "$126",
    description: "Mustard ochre heavyweight fleece hoodie with checkered sleeve graphics and Apex Racing piston back print.",
    details: ["480 gsm fleece", "Checkered sleeves", "Apex Racing 99"],
    image: "/hoodies/speedway-front.webp",
    backImage: "/hoodies/speedway-back.webp",
    sideImage: "/hoodies/speedway-side.webp",
  },
  {
    id: "hoodie-redwing-crimson",
    name: "Red Wing Boxing Club hoodie · Crimson",
    kind: "hoodie",
    color: "#A3222A",
    trim: "#E8DFC8",
    tag: "$128",
    description: "Washed crimson heavyweight fleece hoodie with cream drawcords and Champions back crest.",
    details: ["480 gsm fleece", "Cream cords", "Red Wing // 82"],
    image: "/hoodies/redwing-front.webp",
    backImage: "/hoodies/redwing-back.webp",
    sideImage: "/hoodies/redwing-side.webp",
  },
];

export const PANT_RAIL_ITEMS: RailGarment[] = [
  {
    id: "pants-indigo-patchwork",
    name: "Patchwork carpenter · Indigo & Rust",
    kind: "pants",
    color: "#364A66",
    trim: "#8E543E",
    tag: "$158",
    description: "Multi-tone indigo denim and rust duck canvas panelled carpenter pant.",
    details: ["Denim & canvas", "Double-knee", "Copper rivets"],
    image: "/pants/indigo-front.webp",
    backImage: "/pants/indigo-back.webp",
    sideImage: "/pants/indigo-side.webp",
  },
  {
    id: "pants-burgundy-utility",
    name: "Technical utility pant · Burgundy",
    kind: "pants",
    color: "#6C242D",
    trim: "#222426",
    tag: "$168",
    description: "Heavy-duty burgundy canvas workwear pant with zip cargo pocket and Pro-Series knee panels.",
    details: ["Heavy canvas", "Zip cargo", "Pro-Series 04"],
    image: "/pants/burgundy-front.webp",
    backImage: "/pants/burgundy-back.webp",
    sideImage: "/pants/burgundy-side.webp",
  },
  {
    id: "pants-pastel-patchwork",
    name: "Pastel patchwork · Daisy",
    kind: "pants",
    color: "#B4C3B0",
    trim: "#D6A8A8",
    tag: "$162",
    description: "Scalloped pastel canvas carpenter pant with daisy embroidery and contrast panels.",
    details: ["Pastel canvas", "Daisy embroidery", "Scalloped yoke"],
    image: "/pants/pastel-front.webp",
    backImage: "/pants/pastel-back.webp",
    sideImage: "/pants/pastel-side.webp",
  },
  {
    id: "pants-tactical-cargo",
    name: "Tactical cargo pant · Charcoal & Olive",
    kind: "pants",
    color: "#2A2C2E",
    trim: "#4C523E",
    tag: "$172",
    description: "Articulated charcoal canvas cargo pant with olive knee panels, D-ring, and carabiner loop.",
    details: ["Heavy canvas", "Articulated knees", "Utility D-ring"],
    image: "/pants/tactical-front.webp",
    backImage: "/pants/tactical-back.webp",
    sideImage: "/pants/tactical-side.webp",
  },
  {
    id: "pants-procore-08",
    name: "Pro-Core 08 utility pant · Navy & Tan",
    kind: "pants",
    color: "#223E66",
    trim: "#D96B27",
    tag: "$176",
    description: "Reinforced navy canvas workwear pant with contrast khaki knee panels and orange pull-tabs.",
    details: ["Reinforced canvas", "Spec. 08-92", "Orange tabs"],
    image: "/pants/procore-front.webp",
    backImage: "/pants/procore-back.webp",
    sideImage: "/pants/procore-side.webp",
  },
  {
    id: "pants-olive-work",
    name: "Double-knee work pant · Olive",
    kind: "pants",
    color: "#4F533E",
    trim: "#3A3D2D",
    tag: "$148",
    description: "Heavyweight olive cotton twill workwear pant with reinforced double-knee panels.",
    details: ["Heavy twill", "Double-knee", "Relaxed straight"],
    image: "/pants/olive-front.webp",
    backImage: "/pants/olive-back.webp",
    sideImage: "/pants/olive-side.webp",
  },
  {
    id: "pants-patchwork-olive",
    name: "Patchwork carpenter · Olive & Tan",
    kind: "pants",
    color: "#696E52",
    trim: "#4E523C",
    tag: "$154",
    description: "Panelled olive, sage, and tan duck canvas carpenter pant with zigzag stitch work.",
    details: ["Patchwork canvas", "Double-knee", "Copper rivets"],
    image: "/pants/patchwork-front.webp",
    backImage: "/pants/patchwork-back.webp",
    sideImage: "/pants/patchwork-side.webp",
  },
  {
    id: "pants-carpenter-bark",
    name: "Double-knee carpenter · Bark",
    kind: "pants",
    color: "#4F3E33",
    trim: "#3A2D25",
    tag: "$138",
    description: "Washed duck canvas double-knee carpenter pant with copper rivets and utility tool pocket.",
    details: ["12 oz duck canvas", "Double-knee", "Copper rivets"],
    image: "/pants/carpenter-front.webp",
    backImage: "/pants/carpenter-back.webp",
    sideImage: "/pants/carpenter-side.webp",
  },
];

interface BagItem {
  item: RailGarment;
  size: string;
  qty: number;
}

function parsePrice(tag?: string): number {
  if (!tag) return 0;
  const n = Number.parseFloat(tag.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

const SECTION_BG: Record<string, string> = {
  hero: "#ece8dc",
  tops: "#f3efe6",
  hoodies: "#e6e0d2",
  pants: "#ddd6c5",
};

export default function ClothingRailHeroDemo({ autoplay = true }: { autoplay?: boolean }) {
  const [bag, setBag] = React.useState<BagItem[]>([]);
  const [bagOpen, setBagOpen] = React.useState(false);
  const [checkedOut, setCheckedOut] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState<keyof typeof SECTION_BG>("hero");
  const [showFloatingBag, setShowFloatingBag] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 100;
      setShowFloatingBag((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    if (!bagOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setBagOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [bagOpen]);

  const heroSlides = React.useMemo<HeroSlide[]>(() => {
    const hoodies = HOODIE_RAIL_ITEMS.map((item) => ({
      category: "HOODIES" as const,
      targetId: "hoodies" as const,
      bg: "#e6e0d2",
      item,
    }));
    const tops = RAIL_DEMO_ITEMS.map((item) => ({
      category: "T-SHIRT" as const,
      targetId: "tops" as const,
      bg: "#f3efe6",
      item,
    }));
    const pants = PANT_RAIL_ITEMS.map((item) => ({
      category: "PANTS" as const,
      targetId: "pants" as const,
      bg: "#ddd6c5",
      item,
    }));
    return [...hoodies, ...tops, ...pants];
  }, []);

  React.useEffect(() => {
    const ids = ["hero", "tops", "hoodies", "pants"] as const;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const best = visible[0];
        if (best) {
          const id = best.target.id as keyof typeof SECTION_BG;
          if (id in SECTION_BG) setActiveSection((prev) => (prev === id ? prev : id));
        }
      },
      { rootMargin: "-35% 0px -35% 0px", threshold: [0, 0.1, 0.25, 0.45] },
    );

    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const totalCount = bag.reduce((sum, entry) => sum + entry.qty, 0);
  const subtotal = bag.reduce((sum, entry) => sum + parsePrice(entry.item.tag) * entry.qty, 0);

  const handleAddToBag = React.useCallback((item: RailGarment, size: string) => {
    setCheckedOut(false);
    setBag((prev) => {
      const idx = prev.findIndex((e) => e.item.id === item.id && e.size === size);
      if (idx >= 0) {
        return prev.map((e, i) => (i === idx ? { ...e, qty: e.qty + 1 } : e));
      }
      return [...prev, { item, size, qty: 1 }];
    });
  }, []);

  const updateQty = (index: number, delta: number) => {
    setBag((prev) =>
      prev
        .map((e, i) => (i === index ? { ...e, qty: e.qty + delta } : e))
        .filter((e) => e.qty > 0),
    );
  };

  const scrollToSection = React.useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <div
      data-rail-demo
      style={{ backgroundColor: SECTION_BG[activeSection] }}
      className="flex min-h-svh w-full flex-col divide-y divide-border/60 text-foreground transition-[background-color] duration-700 ease-out"
    >
      {/* Floating Bag button (only shown after scrolling past the Hero header) */}
      {showFloatingBag && (
        <BubbleButton
          onClick={() => setBagOpen(true)}
          aria-label={`Open bag (${totalCount} items)`}
          bubbleColor="#e4332a"
          className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-40 px-4 py-2 text-xs sm:bottom-auto sm:right-5 sm:top-[max(1.25rem,env(safe-area-inset-top))]"
        >
          <ShoppingBag className="size-3.5" />
          <span>Bag</span>
          <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-[#e4332a] px-1.5 py-0.5 text-[10px] font-semibold text-white">
            {totalCount}
          </span>
        </BubbleButton>
      )}

      {/* Reference-matched First-Page Hero (3 Hoodies · 3 Tops · 3 Pants) */}
      <FashionHero
        slides={heroSlides}
        bagCount={totalCount}
        activeSection={activeSection}
        onOpenBag={() => setBagOpen(true)}
        onScrollTo={scrollToSection}
      />

      <ClothingRailHero
        id="tops"
        className="bg-transparent"
        items={RAIL_DEMO_ITEMS}
        hanger="none"
        eyebrow="New season · Tops & Tees"
        heading="A clothing rail you can handle, right on the page."
        caption="Brush along the rail, slide a hanger, lift a piece to see the back."
        autoplay={autoplay}
        onAddToBag={handleAddToBag}
        action={
          <BubbleButton onClick={() => scrollToSection("hoodies")} bubbleColor="#17376f" className="text-sm">
            Explore hoodies &darr;
          </BubbleButton>
        }
      />

      <ClothingRailHero
        id="hoodies"
        className="bg-transparent"
        items={HOODIE_RAIL_ITEMS}
        hanger="wood"
        eyebrow="Heavyweight fleece · Hoodies"
        heading="Hoodies on the rail."
        caption="Brush along the rail, slide a hanger, lift a hoodie to inspect the back."
        autoplay={false}
        onAddToBag={handleAddToBag}
        action={
          <BubbleButton onClick={() => scrollToSection("pants")} bubbleColor="#0f766e" className="text-sm">
            Explore pants &darr;
          </BubbleButton>
        }
      />

      <ClothingRailHero
        id="pants"
        className="bg-transparent"
        items={PANT_RAIL_ITEMS}
        hanger="wood"
        eyebrow="Tailored & Utility · Pants"
        heading="Pants on the rail."
        caption="Brush along the rail, slide a hanger, lift a pair to see the back."
        autoplay={false}
        onAddToBag={handleAddToBag}
        action={
          <BubbleButton onClick={() => setBagOpen(true)} bubbleColor="#7c3aed" className="text-sm">
            View bag ({totalCount})
          </BubbleButton>
        }
      />

      {/* Slide-over Bag Drawer */}
      {bagOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping bag">
          <div className="fixed inset-0 bg-black/40" onClick={() => setBagOpen(false)} />
          <div className="relative z-10 flex h-[100dvh] w-full max-w-md flex-col border-l border-[#d6d0c2] bg-[#f5f2ea] pb-[max(0rem,env(safe-area-inset-bottom))] text-[#111111] shadow-[0_32px_68px_rgb(0_0_0_/_0.22)]">
            <div className="flex items-center justify-between border-b border-[#d6d0c2] px-4 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-6 sm:pb-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="size-4 text-[#111111]" />
                <h2 className="text-sm font-semibold tracking-tight">Your Bag ({totalCount})</h2>
              </div>
              <button
                type="button"
                onClick={() => setBagOpen(false)}
                aria-label="Close bag"
                className="inline-flex size-10 items-center justify-center rounded-full border border-[#d6d0c2] bg-[#ece8dc] text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#ece8dc] sm:size-9"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-3 sm:px-6 sm:py-4">
              {checkedOut ? (
                <div className="flex h-full flex-col items-center justify-center gap-2 text-center">
                  <p className="font-display text-2xl uppercase text-[#111111]">Order Reserved</p>
                  <p className="max-w-[28ch] text-xs leading-relaxed text-[#5c5850]">
                    Thanks for shopping the rail. Your pieces have been reserved.
                  </p>
                </div>
              ) : bag.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-2 text-center">
                  <p className="text-sm font-medium">Your bag is empty</p>
                  <p className="max-w-[26ch] text-xs text-[#5c5850]">
                    Click any piece on the rail to inspect it and add a size to your bag.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-[#d6d0c2]">
                  {bag.map((entry, idx) => (
                    <li key={`${entry.item.id}-${entry.size}`} className="flex items-center gap-4 py-4">
                      {entry.item.image && (
                        <img
                          src={entry.item.image}
                          alt={entry.item.name}
                          width={600}
                          height={930}
                          loading="lazy"
                          decoding="async"
                          className="size-16 shrink-0 rounded-[6px] border border-[#d6d0c2] bg-[#ece8dc] object-contain p-1"
                        />
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">{entry.item.name}</p>
                        <p className="mt-0.5 text-xs text-[#5c5850]">
                          Size {entry.size} · {entry.item.tag ?? "$0"}
                        </p>
                        <div className="mt-2 inline-flex items-center gap-1 rounded-full border border-[#d6d0c2] bg-[#ece8dc] px-1 py-0.5">
                          <button type="button" onClick={() => updateQty(idx, -1)} aria-label="Decrease quantity" className="inline-flex size-8 items-center justify-center rounded-full text-[#5c5850] hover:text-[#111111]">
                            <Minus className="size-3" />
                          </button>
                          <span className="min-w-4 text-center text-xs font-medium">{entry.qty}</span>
                          <button type="button" onClick={() => updateQty(idx, 1)} aria-label="Increase quantity" className="inline-flex size-8 items-center justify-center rounded-full text-[#5c5850] hover:text-[#111111]">
                            <Plus className="size-3" />
                          </button>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => updateQty(idx, -entry.qty)}
                        aria-label={`Remove ${entry.item.name}`}
                        className="inline-flex size-9 shrink-0 items-center justify-center rounded-full text-[#5c5850] hover:bg-[#ece8dc] hover:text-[#e4332a]"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {bag.length > 0 && !checkedOut && (
              <div className="border-t border-[#d6d0c2] bg-[#ece8dc] px-4 py-3 sm:px-6 sm:py-4">
                <div className="mb-3 flex items-center justify-between text-sm">
                  <span className="text-[#5c5850]">Subtotal</span>
                  <span className="font-semibold text-[#111111]">${subtotal.toFixed(2)}</span>
                </div>
                <BubbleButton
                  onClick={() => {
                    setCheckedOut(true);
                    setBag([]);
                  }}
                  bubbleColor="#2f6f3e"
                  className="w-full text-sm"
                >
                  Checkout - ${subtotal.toFixed(2)}
                </BubbleButton>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
