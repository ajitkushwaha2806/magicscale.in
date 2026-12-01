"use client";

import Image from "next/image";
import {
  ExternalLink,
  MapPin,
  Star,
  TrendingUp,
} from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
// Add / update outlet URLs below.
// Set any platform URL to null to hide that button.
// ─────────────────────────────────────────────────────────────────────────────
export const ZOMATO_OUTLETS = [
  {
    name: "Maya's Pizza & Cafe",
    logo: "/assets/clients/mayas-pizza-cafe.webp",
    foodImage: "/assets/outlets/mayas-pizza-cafe-v2.webp",
    location: "Jhotwara, Jaipur",
    cuisine: "Pizza, Cafe, Fast Food",
    rating: "4.3",
    badge: "Live on Zomato",
    zomato: "https://www.zomato.com/jaipur/mayas-pizza-cafe-jhotwara/order",
    swiggy: "https://www.swiggy.com/city/jaipur/mayas-pizza-and-cafe-jhotwara-rest1475193",
    toing: null,
  },
  {
    name: "Imli by Sandie's",
    logo: "/assets/clients/imli-by-sandies.webp",
    foodImage: "/assets/outlets/imli-by-sandies-v2.webp",
    location: "Uttam Nagar, New Delhi",
    cuisine: "North Indian, Mughlai",
    rating: "4.4",
    badge: "Live on Zomato",
    zomato: "https://www.zomato.com/ncr/imli-by-sandiies-uttam-nagar-new-delhi",
    swiggy: null,
    toing: null,
  },
  {
    name: "Shabab Bait Al Mandi",
    logo: "/assets/clients/shabab-bait-al-mandi.webp",
    foodImage: "/assets/outlets/shabab-bait-al-mandi.webp",
    location: "Abids, Hyderabad",
    cuisine: "Mandi, Arabian, Biryani",
    rating: "4.5",
    badge: "Live on Zomato",
    zomato: "https://www.zomato.com/hyderabad/shabab-bait-al-mandi-abids/order",
    swiggy: "https://www.swiggy.com/city/hyderabad/shabab-bait-al-mandi-abids-kachiguda-rest474711",
    toing: null,
  },
  {
    name: "Cake On Bakery & Cafe",
    logo: "/assets/clients/cake-on-bakery.webp",
    foodImage: "/assets/outlets/cake-on-bakery-v2.webp",
    location: "Kareli, Allahabad",
    cuisine: "Bakery, Desserts, Cafe",
    rating: "4.2",
    badge: "Live on Zomato",
    zomato: "https://www.zomato.com/allahabad/cake-on-bakery-cafe-kareli/order",
    swiggy: null,
    toing: null,
  },
  {
    name: "Dhaba Cash N Curry",
    logo: "/assets/clients/dhaba-cash-n-curry.webp",
    foodImage: "/assets/outlets/dhaba-cash-n-curry.webp",
    location: "Mahipalpur, New Delhi",
    cuisine: "North Indian, Tandoor, Mughlai",
    rating: "4.3",
    badge: "Live on Zomato",
    zomato: "https://www.zomato.com/ncr/dhaba-cash-n-curry-kitchen-mahipalpur-new-delhi/order",
    swiggy: "https://www.swiggy.com/city/delhi/dhaba-cash-and-curry-mahipalpur-rest137348",
    toing: null,
  },
  {
    name: "Dosa Diaries",
    logo: "/assets/clients/dosa-diaries.webp",
    foodImage: "/assets/outlets/dosa-diaries.webp",
    location: "Chembur, Mumbai",
    cuisine: "South Indian, Dosa, Coffee",
    rating: "4.5",
    badge: "Live on Zomato",
    zomato: "https://www.zomato.com/mumbai/dosa-diaries-chembur/order",
    swiggy: "https://www.swiggy.com/city/mumbai/dosa-diaries-gandhi-market-chembur-colony-rest1213643",
    toing: null,
  },
  {
    name: "Cozy Corner Cafe",
    logo: "/assets/clients/cozy-corner-cafe.webp",
    foodImage: "/assets/outlets/cozy-corner-cafe.webp",
    location: "Boisar, Mumbai",
    cuisine: "Cafe, Boba Tea, Beverages",
    rating: "4.4",
    badge: "Live on Zomato",
    zomato: "https://www.zomato.com/mumbai/cozy-corner-cafe-boisar/order",
    swiggy: null,
    toing: null,
  },
];

const PLATFORMS = [
  {
    key: "zomato",
    label: "Zomato",
    logo: "/assets/platforms/zomato.webp",
    bg: "bg-red-50/80 hover:bg-red-100 border-red-200/80 hover:border-red-400",
    text: "text-[#E23744]",
  },
  {
    key: "swiggy",
    label: "Swiggy",
    logo: "/assets/platforms/swiggy.webp",
    bg: "bg-orange-50/80 hover:bg-orange-100 border-orange-200/80 hover:border-orange-400",
    text: "text-orange-600",
  },
  {
    key: "toing",
    label: "Toing",
    logo: "/assets/platforms/toing.webp",
    bg: "bg-emerald-50/80 hover:bg-emerald-100 border-emerald-200/80 hover:border-emerald-400",
    text: "text-emerald-700",
  },
];

export default function ZomatoOutlets({ className = "" }) {
  return (
    <section
      id="outlets"
      className={`py-10 sm:py-16 bg-gradient-to-b from-white via-slate-50/50 to-white border-b border-slate-100 font-poppins scroll-mt-24 ${className}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#E23744] bg-red-50/90 border border-red-200/80 px-3 py-1 rounded-sm mb-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E23744] animate-pulse" />
            Our Customers · Live on Zomato
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Restaurants We&apos;ve Launched &amp;{" "}
            <span className="inline-block bg-red-50 border-b-2 border-[#E23744] text-[#E23744] px-1.5 rounded-sm">
              Scaled
            </span>
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-500 max-w-lg mx-auto leading-relaxed">
            Tap any restaurant card to view their live Zomato listing — launched &amp; menu-engineered by MagicScale.
          </p>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {ZOMATO_OUTLETS.map((outlet) => {
            const activePlatforms = PLATFORMS.filter((p) => outlet[p.key]);
            const primaryUrl = outlet.zomato ?? outlet.swiggy ?? outlet.toing ?? "#";

            return (
              <div
                key={outlet.name}
                onClick={() => window.open(primaryUrl, "_blank", "noopener,noreferrer")}
                role="link"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    window.open(primaryUrl, "_blank", "noopener,noreferrer");
                  }
                }}
                className="group rounded-sm bg-white border border-slate-200/80 hover:border-slate-300 shadow-[0_2px_12px_rgba(15,23,42,0.05)] hover:shadow-[0_12px_28px_rgba(15,23,42,0.12)] transition-all duration-300 overflow-hidden flex flex-col cursor-pointer"
              >
                  {/* Top: Best Dish Photo */}
                  <div className="relative w-full aspect-[16/10] bg-slate-100 overflow-hidden">
                    <Image
                      src={outlet.foodImage}
                      alt={`${outlet.name} signature dish`}
                      fill
                      sizes="(max-width: 640px) 82vw, (max-width: 1024px) 48vw, 360px"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Smooth bottom vignette for tag contrast */}
                    <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 via-black/15 to-transparent pointer-events-none" />

                    {/* Top-Left: Clean Restaurant Logo Badge */}
                    <div className="absolute top-2.5 left-2.5 w-10 h-10 rounded-sm bg-white shadow-md ring-1 ring-black/10 flex items-center justify-center overflow-hidden">
                      {outlet.logo ? (
                        <Image
                          src={outlet.logo}
                          alt={`${outlet.name} logo`}
                          width={40}
                          height={40}
                          className="w-full h-full object-contain p-0.5"
                        />
                      ) : (
                        <span className="font-black text-xs text-slate-700">
                          {outlet.initials ?? outlet.name.slice(0, 2).toUpperCase()}
                        </span>
                      )}
                    </div>

                    {/* Bottom-Left: Zomato-style Blue Offer/Growth Tag */}
                    <div className="absolute bottom-2.5 left-0 bg-gradient-to-r from-[#256FEF] to-[#1D5ED8] text-white text-[10px] sm:text-[11px] font-bold tracking-wide px-2.5 py-1 rounded-r-sm shadow-md flex items-center gap-1">
                      <TrendingUp className="w-3 h-3 shrink-0" />
                      {outlet.badge}
                    </div>
                  </div>

                  {/* Bottom: Restaurant Info */}
                  <div className="p-3.5 sm:p-4 flex flex-col gap-1 flex-1">
                    {/* Row 1: Name + Green Zomato Rating Pill */}
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-bold text-[15px] sm:text-base text-slate-900 leading-snug truncate group-hover:text-[#E23744] transition-colors">
                        {outlet.name}
                      </h3>
                      <span className="shrink-0 inline-flex items-center gap-0.5 bg-[#267E3E] text-white text-[11px] font-bold px-1.5 py-0.5 rounded-sm shadow-xs">
                        {outlet.rating}
                        <Star className="w-2.5 h-2.5 fill-white text-white" />
                      </span>
                    </div>

                    {/* Row 2: Cuisine */}
                    <p className="text-xs text-slate-500 truncate">
                      {outlet.cuisine}
                    </p>

                    {/* Row 3: Location */}
                    <div className="flex items-center gap-1 text-[11px] text-slate-400 font-medium mt-0.5">
                      <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                      <span className="truncate">{outlet.location}</span>
                    </div>

                    {/* Row 4: Platform Pills + View Action */}
                    <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        {activePlatforms.map((p) => (
                          <a
                            key={p.key}
                            href={outlet[p.key]}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-sm border text-[10px] font-bold transition-all ${p.bg} ${p.text}`}
                          >
                            <span className="relative w-3.5 h-3.5 rounded-[2px] overflow-hidden shrink-0">
                              <Image
                                src={p.logo}
                                alt={p.label}
                                fill
                                className="object-cover"
                                sizes="14px"
                              />
                            </span>
                            {p.label}
                          </a>
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 group-hover:text-[#E23744] transition-colors shrink-0">
                        View Menu
                        <ExternalLink className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </section>
  );
}
