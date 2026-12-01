"use client";
import React from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Sparkles, ArrowRight, Zap } from "lucide-react";
import ClientLogoCarousel from "@/components/general/ClientLogoCarousel";
import MenuComparisonGrid from "@/components/audit/MenuComparisonGrid";

export default function AuditHero({ onOpenForm }) {
  const searchParams = useSearchParams();
  const rawName = searchParams.get("name") || searchParams.get("restaurant");
  const rawArea = searchParams.get("area") || searchParams.get("city");

  const restaurantName = rawName ? decodeURIComponent(rawName) : "";
  const area = rawArea ? decodeURIComponent(rawArea) : "Delhi NCR";

  return (
    <div className="relative w-full px-4 sm:px-6 lg:px-8 text-center pt-32 sm:pt-36 pb-10 sm:pb-16 overflow-hidden flex flex-col items-center bg-gradient-to-b from-green-500/5 via-transparent to-transparent">
      {/* Social Proof Badge */}
      <div className="inline-flex items-center gap-2 rounded-md bg-green-500/10 border border-green-500/20 px-3.5 py-1.5 text-xs sm:text-sm font-bold text-green-700 dark:text-green-300 shadow-sm mb-6 animate-in fade-in slide-in-from-top-3 duration-500">
        <Sparkles className="w-4 h-4 text-green-600 dark:text-green-400 shrink-0 animate-pulse" />
        <span className="whitespace-nowrap">Worked with Over 1,000+ Restaurants</span>
      </div>

      {/* Main Headline */}
      <h1 className="w-full max-w-4xl mx-auto text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.18] sm:leading-[1.15] text-zinc-900 dark:text-white animate-in fade-in slide-in-from-top-4 duration-700">
        Stop losing <span className="text-rose-600 underline decoration-rose-500/30 decoration-wavy">40% of orders</span> to text-only menus on Swiggy & Zomato.
      </h1>

      {/* Subheadline */}
      <p className="mt-4 sm:mt-5 text-sm sm:text-lg md:text-xl text-zinc-600 dark:text-zinc-300 max-w-2xl font-medium leading-relaxed mx-auto px-2">
        Hungry diners order with their eyes. We engineer appetizing photos, high-converting descriptions, and profitable add-ons within <span className="text-green-600 dark:text-green-400 font-bold">48 hours</span>.
      </p>

      {/* Single Focused Primary Action Button */}
      <div className="mt-6 sm:mt-7 mb-4 flex justify-center w-full max-w-md sm:max-w-none">
        <button
          onClick={onOpenForm}
          className="w-full sm:w-auto h-12 sm:h-14 px-8 sm:px-12 text-base sm:text-lg font-black text-white bg-green-600 hover:bg-green-700 rounded-md shadow-xl shadow-green-600/25 transition-all hover:scale-105 active:scale-[0.98] flex items-center justify-center gap-2.5 group whitespace-nowrap cursor-pointer uppercase tracking-wider"
        >
          <Zap className="w-5 h-5 text-amber-300 fill-amber-300 shrink-0" />
          <span>Enquire Now</span>
          <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1 shrink-0" />
        </button>
      </div>

      {/* Client Logo Carousel */}
      <div className="w-full my-2 sm:my-3 relative z-10">
        <ClientLogoCarousel />
      </div>

      {/* ─────────────────────────────────────────────────────────────
          MENU TRANSFORMATION SHOWCASE
          Clean, consistent gap (gap-4 on mobile, gap-5/6 on desktop)
          between every card.
      ────────────────────────────────────────────────────────────── */}
      {/* Comparison & Features Grid */}
      <MenuComparisonGrid />

    </div>
  );
}
