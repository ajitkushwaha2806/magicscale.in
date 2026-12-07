"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import {
  CheckCircle2,
  Rocket,
  Store,
  FileCheck2,
  UtensilsCrossed,
  Clock,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  PhoneCall,
} from "lucide-react";
import ClientLogoCarousel from "@/components/general/ClientLogoCarousel";
import MenuComparisonGrid from "@/components/audit/MenuComparisonGrid";
import PlatformHub from "@/components/onboarding/PlatformHub";
import DocumentsRequired from "@/components/onboarding/DocumentsRequired";
import ZomatoOutlets from "@/components/general/ZomatoOutlets";
import { GridPattern } from "@/components/ui/grid-pattern";
import { cn } from "@/lib/utils";
import { PLANS } from "@/constants/plans";
import { trackMetaEvent } from "@/lib/meta-pixel";

const BookDemoModal = dynamic(() => import("@/components/general/BookDemoModal"), {
  ssr: false,
});
const Gallery = dynamic(() => import("@/components/general/galllery"));
const Faqs = dynamic(() => import("@/components/general/Faqs"));

const PLATFORMS = [
  {
    name: "Zomato",
    tagline: "India's #1 Food Discovery & Delivery App",
    color: "bg-red-50 border-red-200 text-red-700",
    dot: "bg-red-500",
    points: [
      "Restaurant partner account creation & KYC",
      "Menu upload with high-converting categories",
      "Packaging, GST & commission configuration",
    ],
  },
  {
    name: "Swiggy",
    tagline: "High-Volume Hyperlocal Delivery Network",
    color: "bg-orange-50 border-orange-200 text-orange-700",
    dot: "bg-orange-500",
    points: [
      "Swiggy Partner portal setup & verification",
      "Item pricing, variants & add-ons structuring",
      "Outlet timings, radius & payout bank linking",
    ],
  },
  {
    name: "Toing",
    tagline: "Zero-Hassle Direct & Local Food Ordering",
    color: "bg-emerald-50 border-emerald-200 text-emerald-700",
    dot: "bg-emerald-500",
    points: [
      "Complete store profile & branding setup",
      "Menu sync & category optimization",
      "Live order flow & notification testing",
    ],
  },
  {
    name: "Ownly",
    tagline: "Commission-Friendly Own Delivery Channel",
    color: "bg-indigo-50 border-indigo-200 text-indigo-700",
    dot: "bg-indigo-500",
    points: [
      "Ownly storefront launch & domain/link setup",
      "Direct customer ordering & payment linking",
      "Catalog setup for repeat direct orders",
    ],
  },
];

const PACKAGE_INCLUSIONS = [
  {
    icon: Store,
    title: "All 4 Platforms Included",
    desc: "End-to-end onboarding on Zomato, Swiggy, Toing, and Ownly under one single package.",
  },
  {
    icon: FileCheck2,
    title: "Documentation & KYC Support",
    desc: "Guided verification for FSSAI, PAN, GST/non-GST, and bank details so your approval doesn't get stuck.",
  },
  {
    icon: UtensilsCrossed,
    title: "Complete Menu Setup",
    desc: "Structured categories, dish descriptions, variants, add-ons, and packaging charges configured cleanly.",
  },
  {
    icon: Clock,
    title: "Fast 3–5 Day Go-Live",
    desc: "We handle portal submissions, follow-ups, and menu checks so you start receiving orders fast.",
  },
  {
    icon: ShieldCheck,
    title: "Zero Hidden Charges",
    desc: "Flat ₹5,999 one-time fee for the complete launch package—no surprise add-on costs.",
  },
  {
    icon: PhoneCall,
    title: "Dedicated Launch Specialist",
    desc: "1-on-1 WhatsApp & call support until all your outlets are live and tested.",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Book & Share Details",
    desc: "Complete your ₹5,999 booking and share your basic restaurant details, menu, and KYC documents on WhatsApp.",
  },
  {
    step: "02",
    title: "We Set Up All 4 Platforms",
    desc: "Our onboarding team creates your profiles, structures your menu, and submits everything on Zomato, Swiggy, Toing & Ownly.",
  },
  {
    step: "03",
    title: "Go Live & Take Orders",
    desc: "We verify test orders, pricing, and payouts so your kitchen is live and ready to scale.",
  },
];

const FAQS = [
  {
    q: "What is included in the ₹5,999 onboarding package?",
    a: "You get complete restaurant onboarding and menu setup across Zomato, Swiggy, Toing, and Ownly—including documentation guidance, menu structuring, pricing/packaging setup, and go-live support.",
  },
  {
    q: "What documents do I need to get started?",
    a: "You'll need your FSSAI license/registration, PAN card, bank account details (cancelled cheque/passbook), and GST certificate (if applicable). Don't worry if you're missing something—our team guides you.",
  },
  {
    q: "How long does it take to go live?",
    a: "Once your documents and menu are shared, we typically complete setup within 3–5 business days, subject to platform verification timelines.",
  },
  {
    q: "Is ₹5,999 a monthly fee or one-time?",
    a: "₹5,999 is a one-time onboarding & launch package fee. There are no recurring charges for this setup.",
  },
];

export default function OnboardingPageClient() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [modalPlan, setModalPlan] = useState(null);

  const openEnquirySheet = () => {
    const key = "meta_contact_onboarding_tracked";
    if (typeof sessionStorage === "undefined" || !sessionStorage.getItem(key)) {
      if (typeof sessionStorage !== "undefined") sessionStorage.setItem(key, "1");
      trackMetaEvent("Contact", {
        content_name: "Talk to Onboarding Expert",
        content_category: "onboarding",
      });
    }
    setModalPlan(null);
    setDemoModalOpen(true);
  };

  const openPaymentSheet = () => {
    const key = "meta_ic_onboarding_tracked";
    if (typeof sessionStorage === "undefined" || !sessionStorage.getItem(key)) {
      if (typeof sessionStorage !== "undefined") sessionStorage.setItem(key, "1");
      trackMetaEvent("InitiateCheckout", {
        content_name: "All-in-One 4-Platform Onboarding",
        content_category: "onboarding",
        content_ids: ["platform-onboarding"],
        value: 5999,
        currency: "INR",
      });
    }
    setModalPlan(PLANS["platform-onboarding"]);
    setDemoModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-poppins">
      {demoModalOpen && (
        <BookDemoModal
          open={demoModalOpen}
          onOpenChange={setDemoModalOpen}
          selectedPlan={modalPlan}
        />
      )}

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white pt-32 pb-6 sm:pt-36 sm:pb-8 border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-1.5 rounded-sm bg-green-50 border border-green-200 px-3.5 py-1 text-[11px] sm:text-sm font-semibold text-green-700 mb-4 sm:mb-6">
            <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>All-in-One Restaurant Launch Package</span>
          </div>

          <h1 className="text-[28px] sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 max-w-4xl mx-auto leading-[1.15]">
            Launch on{" "}
            <span className="text-red-600">Zomato</span>,{" "}
            <span className="text-orange-500">Swiggy</span>,{" "}
            <span className="text-emerald-600">Toing</span> &amp;{" "}
            <span className="text-indigo-600">Ownly</span>{" "}
            at Just{" "}
            <span className="inline-block bg-green-50 border-b-2 border-green-500 text-green-600 px-2.5 py-0.5 rounded-sm">
              ₹5,999
            </span>
          </h1>

          <p className="mt-3.5 sm:mt-5 text-sm sm:text-lg text-slate-600 max-w-xl mx-auto leading-relaxed">
            Complete onboarding, KYC, menu setup, and go-live across all 4 platforms—at one flat price.
          </p>

          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-4">
            <button
              onClick={openPaymentSheet}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-sm sm:rounded-sm bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-3.5 sm:py-4 text-sm sm:text-base shadow-lg shadow-green-600/25 transition-all active:scale-95 cursor-pointer"
            >
              <Rocket className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>Get Started at ₹5,999</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={openEnquirySheet}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-sm sm:rounded-sm bg-white hover:bg-slate-50 text-slate-800 font-semibold px-7 py-3.5 sm:py-4 text-sm sm:text-base border border-slate-200 shadow-sm transition-all active:scale-95 cursor-pointer"
            >
              <PhoneCall className="w-4 h-4 text-green-600" />
              <span>Talk to Onboarding Expert</span>
            </button>
          </div>
        </div>
      </section>

      <ClientLogoCarousel />

      {/* Center Hub Connecting All 4 Platforms */}
      <PlatformHub />

      {/* Menu Comparison & Features */}
      <section id="menu-work" className="pt-2 pb-10 sm:pt-4 sm:pb-14 bg-white scroll-mt-24">
        <MenuComparisonGrid />
      </section>

      {/* Live Zomato Outlets We've Set Up */}
      <ZomatoOutlets />

      {/* Documents Required Checklist */}
      <DocumentsRequired onGetStarted={openEnquirySheet} />

      {/* Simple, Transparent Pricing */}
      <section
        id="pricing"
        className="relative overflow-hidden py-16 sm:py-24 bg-zinc-50/70 font-poppins border-y border-zinc-200/70 scroll-mt-24"
      >
        <GridPattern
          width={40}
          height={40}
          x={-1}
          y={-1}
          strokeDasharray={"4 2"}
          className={cn(
            "pointer-events-none absolute inset-0 h-full w-full stroke-emerald-600/15 fill-emerald-600/10 z-0",
            "[mask-image:linear-gradient(to_bottom,white,transparent_85%)]"
          )}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Simple, transparent{" "}
              <span className="inline-block bg-green-50 border-b-2 border-green-500 text-green-600 px-2.5 py-0.5 rounded-sm">
                pricing
              </span>
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base font-medium">
              Choose the complete launch package for your restaurant. No hidden fees, no surprises.
            </p>
          </div>

          {/* Pricing Card */}
          <div className="max-w-md mx-auto">
            <div className="relative rounded-sm bg-white border-2 border-green-500 p-7 sm:p-8 shadow-xl shadow-green-600/10 flex flex-col">
              {/* Floating Top Pill */}
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                <span className="inline-flex items-center gap-1.5 rounded-sm bg-green-600 px-4 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-md shadow-green-600/25 whitespace-nowrap">
                  MOST POPULAR • LAUNCH PACKAGE
                </span>
              </div>

              <div className="mt-2">
                <h3 className="text-xl font-bold text-slate-900">
                  All-in-One Onboarding Plan
                </h3>
                <p className="mt-1 text-sm text-slate-500 leading-relaxed">
                  Complete setup &amp; go-live on Zomato, Swiggy, Toing &amp; Ownly.
                </p>
              </div>

              {/* Price */}
              <div className="mt-6 pb-5 border-b border-slate-100">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
                    ₹5,999
                  </span>
                  <span className="text-sm font-medium text-slate-500">
                    / one-time
                  </span>
                </div>
                <div className="mt-1.5 flex items-center gap-2 text-xs font-semibold">
                  <span className="uppercase tracking-wider text-slate-400">
                    ALL 4 PLATFORMS
                  </span>
                  <span className="text-slate-900 font-bold">₹5,999</span>
                  <span className="text-slate-400 line-through">₹9,999</span>
                </div>
              </div>

              {/* Features Checklist */}
              <ul className="mt-6 space-y-3.5 text-sm text-slate-700">
                {[
                  "Zomato Partner Onboarding & KYC",
                  "Swiggy Partner Onboarding & Setup",
                  "Toing Storefront Launch & Sync",
                  "Ownly Direct Ordering Channel",
                  "Complete Menu, Variants & Add-ons Upload",
                  "FSSAI, PAN & Bank Verification Support",
                  "3–5 Days Fast Go-Live & Testing",
                ].map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-green-50 text-green-600 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </span>
                    <span className="font-medium leading-snug">{feat}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button
                onClick={openPaymentSheet}
                className="mt-8 w-full inline-flex items-center justify-center gap-2 rounded-sm bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3.5 text-sm sm:text-base shadow-lg shadow-green-600/25 transition-all hover:scale-[1.01] active:scale-[0.98] cursor-pointer"
              >
                <span>Get Started</span>
                <span>•</span>
                <span>₹5,999</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Team & Gallery Section */}
      <Gallery />

      {/* FAQs */}
      <Faqs />

      {/* Sticky Mobile App Bottom Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 sm:hidden bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-2.5 flex items-center justify-between gap-3 shadow-[0_-6px_24px_rgba(0,0,0,0.08)]">
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-500" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-green-700">
              All 4 Platforms
            </span>
          </div>
          <div className="flex items-baseline gap-1.5 mt-0.5">
            <span className="text-lg font-extrabold text-slate-900 leading-none">₹5,999</span>
            <span className="text-[11px] text-slate-400 line-through">₹9,999</span>
            <span className="text-[10px] font-semibold text-slate-500">one-time</span>
          </div>
        </div>
        <button
          onClick={openPaymentSheet}
          className="inline-flex items-center justify-center gap-1.5 rounded-sm bg-green-600 hover:bg-green-700 text-white font-bold px-5 py-2.5 text-sm shadow-sm shadow-green-600/20 active:scale-95 transition-all cursor-pointer shrink-0"
        >
          <span>Launch Now</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
