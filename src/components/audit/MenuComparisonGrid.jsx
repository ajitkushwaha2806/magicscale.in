"use client";

import Image from "next/image";

export default function MenuComparisonGrid() {
  return (
    <div className="w-full max-w-6xl mx-auto px-2 sm:px-4 lg:px-6 relative z-10 mt-3 sm:mt-4">
      {/* ROW 1: Comparison Cards (Before: Text-Only vs After: Photo Menu) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        {/* Card 1: Before Text-Only */}
        <div className="rounded-md border-2 border-rose-200 dark:border-rose-900/60 bg-white dark:bg-[#101018] shadow-md overflow-hidden flex flex-col">
          <div className="px-3.5 py-2.5 bg-rose-50/70 dark:bg-rose-950/20 border-b border-rose-100 dark:border-rose-900/40 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-rose-700 dark:text-rose-400 whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />
              Before: Text-Only
            </span>
            <span className="text-[10px] sm:text-[11px] font-bold text-rose-600 dark:text-rose-400 whitespace-nowrap bg-rose-100/70 dark:bg-rose-950/60 px-2 py-0.5 rounded-md">
              Low Orders
            </span>
          </div>

          <div className="relative w-full aspect-[720/844] bg-white">
            <Image
              src="/assets/compare/text-only-before.webp"
              alt="Text-only menu before MagicScale"
              fill
              sizes="(max-width: 640px) 100vw, 420px"
              className="object-cover object-top"
              priority
            />
          </div>

          <div className="px-3 py-2 bg-rose-50/40 dark:bg-zinc-900/60 border-t border-rose-100 dark:border-zinc-800 text-center">
            <span className="text-xs font-bold text-rose-600 dark:text-rose-400 whitespace-nowrap">
              ✕ Zero photos • 68% scroll past
            </span>
          </div>
        </div>

        {/* Card 2: After Photo Menu */}
        <div className="rounded-md border-2 border-green-500 bg-white dark:bg-[#101018] shadow-xl overflow-hidden flex flex-col">
          <div className="px-3.5 py-2.5 bg-green-50/80 dark:bg-green-950/30 border-b border-green-100 dark:border-green-900/40 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-green-700 dark:text-green-300 whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse shrink-0" />
              After: Photo Menu
            </span>
            <span className="text-[10px] sm:text-[11px] font-black text-green-700 dark:text-green-300 whitespace-nowrap bg-green-100 dark:bg-green-900/50 px-2 py-0.5 rounded-md border border-green-300/40">
              +2.8x Clicks
            </span>
          </div>

          <div className="relative w-full aspect-[718/874] bg-white">
            <Image
              src="/assets/compare/photo-after.webp"
              alt="MagicScale optimized photo menu"
              fill
              sizes="(max-width: 640px) 100vw, 420px"
              className="object-cover object-top"
              priority
            />
          </div>

          <div className="px-3 py-2 bg-green-50/50 dark:bg-zinc-900/60 border-t border-green-100 dark:border-zinc-800 text-center">
            <span className="text-xs font-bold text-green-700 dark:text-green-400 whitespace-nowrap">
              ✓ Rich visuals • Instant add-to-carts
            </span>
          </div>
        </div>
      </div>

      {/* ROW 2: Features 02, 03, 04 with exact same consistent gap */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-4 sm:mt-6">
        {/* Card 02: Solid Descriptions */}
        <div className="rounded-md border-2 border-green-500 bg-white dark:bg-[#101018] shadow-xl overflow-hidden flex flex-col hover:-translate-y-1 transition-all duration-300 group">
          <div className="px-3.5 py-2.5 bg-green-50/80 dark:bg-green-950/30 border-b border-green-100 dark:border-green-900/40 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-green-700 dark:text-green-300 whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse shrink-0" />
              02. Solid Descriptions
            </span>
            <span className="text-[10px] sm:text-[11px] font-black text-green-700 dark:text-green-300 whitespace-nowrap bg-green-100 dark:bg-green-900/50 px-2 py-0.5 rounded-md border border-green-300/40">
              100% Clarity
            </span>
          </div>

          <div className="relative w-full aspect-[720/759] bg-white">
            <Image
              src="/assets/menu-work/mouthwatering-descriptions.webp"
              alt="Solid sensory description for Dal Fry Rice Bowl"
              fill
              sizes="(max-width: 640px) 100vw, 420px"
              className="object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
            />
          </div>

          <div className="px-3 py-2.5 bg-green-50/50 dark:bg-zinc-900/60 border-t border-green-100 dark:border-zinc-800 text-center">
            <span className="text-xs font-bold text-green-700 dark:text-green-400 whitespace-nowrap">
              ✓ Sensory copy • 650 ml portion clarity
            </span>
          </div>
        </div>

        {/* Card 03: Smart Upselling */}
        <div className="rounded-md border-2 border-green-500 bg-white dark:bg-[#101018] shadow-xl overflow-hidden flex flex-col hover:-translate-y-1 transition-all duration-300 group">
          <div className="px-3.5 py-2.5 bg-green-50/80 dark:bg-green-950/30 border-b border-green-100 dark:border-green-900/40 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-green-700 dark:text-green-300 whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse shrink-0" />
              03. Smart Upselling
            </span>
            <span className="text-[10px] sm:text-[11px] font-black text-green-700 dark:text-green-300 whitespace-nowrap bg-green-100 dark:bg-green-900/50 px-2 py-0.5 rounded-md border border-green-300/40">
              +₹120 AOV
            </span>
          </div>

          <div className="relative w-full aspect-[720/759] bg-white">
            <Image
              src="/assets/menu-work/smart-addons-upselling.webp"
              alt="Smart add-ons and upselling"
              fill
              sizes="(max-width: 640px) 100vw, 420px"
              className="object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
            />
          </div>

          <div className="px-3 py-2.5 bg-green-50/50 dark:bg-zinc-900/60 border-t border-green-100 dark:border-zinc-800 text-center">
            <span className="text-xs font-bold text-green-700 dark:text-green-400 whitespace-nowrap">
              ✓ High-margin dessert &amp; beverage upsells
            </span>
          </div>
        </div>

        {/* Card 04: 90+ Menu Score Optimization */}
        <div className="rounded-md border-2 border-green-500 bg-white dark:bg-[#101018] shadow-xl overflow-hidden flex flex-col sm:col-span-2 lg:col-span-1 max-w-md sm:mx-auto lg:max-w-none w-full hover:-translate-y-1 transition-all duration-300 group">
          <div className="px-3.5 py-2.5 bg-green-50/80 dark:bg-green-950/30 border-b border-green-100 dark:border-green-900/40 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-green-700 dark:text-green-300 whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse shrink-0" />
              04. 90+ Menu Score
            </span>
            <span className="text-[10px] sm:text-[11px] font-black text-green-700 dark:text-green-300 whitespace-nowrap bg-green-100 dark:bg-green-900/50 px-2 py-0.5 rounded-md border border-green-300/40">
              Top 10%
            </span>
          </div>

          <div className="relative w-full aspect-[720/759] bg-[#050505] flex items-center justify-center p-3 sm:p-4">
            <Image
              src="/assets/menu-work/menu-score-optimization.webp"
              alt="90+ Menu Score optimization gauge showing 93% Excellent"
              fill
              sizes="(max-width: 640px) 100vw, 420px"
              className="object-contain p-2 sm:p-3 group-hover:scale-[1.02] transition-transform duration-500"
            />
          </div>

          <div className="px-3 py-2.5 bg-green-50/50 dark:bg-zinc-900/60 border-t border-green-100 dark:border-zinc-800 text-center">
            <span className="text-xs font-bold text-green-700 dark:text-green-400 whitespace-nowrap">
              ✓ 93% Excellent score • Algorithmic boost
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
