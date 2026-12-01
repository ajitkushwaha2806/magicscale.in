"use client";

import Image from "next/image";

const PLATFORMS = [
  {
    name: "Zomato",
    sub: "KYC + Menu Setup",
    logo: "/assets/platforms/zomato.webp",
    color: "#E23744",
    lightBg: "bg-red-50",
    border: "border-red-200",
    hoverBorder: "hover:border-red-400",
    glow: "shadow-red-200",
    dot: "bg-red-500",
    text: "text-red-600",
    tag: "bg-red-100 text-red-700",
    tagLabel: "Full Setup",
    gridPos: "col-start-1 row-start-1",
  },
  {
    name: "Swiggy",
    sub: "Account + Menu Live",
    logo: "/assets/platforms/swiggy.webp",
    color: "#FC8019",
    lightBg: "bg-orange-50",
    border: "border-orange-200",
    hoverBorder: "hover:border-orange-400",
    glow: "shadow-orange-200",
    dot: "bg-orange-500",
    text: "text-orange-600",
    tag: "bg-orange-100 text-orange-700",
    tagLabel: "Full Setup",
    gridPos: "col-start-3 row-start-1",
  },
  {
    name: "Toing",
    sub: "Storefron",
    logo: "/assets/platforms/toing.webp",
    color: "#16a34a",
    lightBg: "bg-emerald-50",
    border: "border-emerald-200",
    hoverBorder: "hover:border-emerald-400",
    glow: "shadow-emerald-200",
    dot: "bg-emerald-500",
    text: "text-emerald-700",
    tag: "bg-emerald-100 text-emerald-700",
    tagLabel: "Full Setup",
    gridPos: "col-start-1 row-start-3",
  },
  {
    name: "Ownly",
    sub: "Direct App Launch",
    logo: "/assets/platforms/ownly.webp",
    color: "#db2777",
    lightBg: "bg-pink-50",
    border: "border-pink-200",
    hoverBorder: "hover:border-pink-400",
    glow: "shadow-pink-200",
    dot: "bg-pink-500",
    text: "text-pink-600",
    tag: "bg-pink-100 text-pink-700",
    tagLabel: "Full Setup",
    gridPos: "col-start-3 row-start-3",
  },
];

// SVG line endpoints in the 3-col × 3-row grid (percentage-based viewBox 0 0 100 100)
const LINES = [
  { x1: 18, y1: 20, x2: 50, y2: 50 }, // Zomato → center
  { x1: 82, y1: 20, x2: 50, y2: 50 }, // Swiggy → center
  { x1: 18, y1: 80, x2: 50, y2: 50 }, // Toing  → center
  { x1: 82, y1: 80, x2: 50, y2: 50 }, // Ownly  → center
];

export default function PlatformHub() {
  return (
    <section
      id="platforms"
      className="py-10 sm:py-16 bg-white border-b border-slate-100 font-poppins overflow-hidden scroll-mt-24"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6">

        {/* Heading */}
        <div className="text-center mb-10 sm:mb-14">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-green-600 bg-green-50 border border-green-200 px-3 py-1 rounded-sm mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            Done-For-You Onboarding &amp; Menu Work
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            1 Team.{" "}
            <span className="inline-block bg-green-50 border-b-2 border-green-500 text-green-600 px-2 py-0.5 rounded-sm">
              4 Platforms
            </span>{" "}
            Launched.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-500 max-w-md mx-auto leading-relaxed">
            We handle your complete KYC, menu upload, dish photos &amp; descriptions across all 4 apps — zero hassle for you.
          </p>
        </div>

        {/* Hub Diagram */}
        <div className="relative w-full" style={{ aspectRatio: "1 / 0.78" }}>
          {/* SVG lines underneath */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-0"
            viewBox="0 0 100 78"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id="lg-tl" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#E23744" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#22c55e" stopOpacity="0.7" />
              </linearGradient>
              <linearGradient id="lg-tr" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FC8019" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#22c55e" stopOpacity="0.7" />
              </linearGradient>
              <linearGradient id="lg-bl" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#16a34a" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#22c55e" stopOpacity="0.7" />
              </linearGradient>
              <linearGradient id="lg-br" x1="100%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#db2777" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#22c55e" stopOpacity="0.7" />
              </linearGradient>
            </defs>

            {/* Animated dashed lines */}
            <line x1="19" y1="16" x2="47" y2="37" stroke="url(#lg-tl)" strokeWidth="0.9" strokeDasharray="3 3">
              <animate attributeName="stroke-dashoffset" from="0" to="-12" dur="1.8s" repeatCount="indefinite" />
            </line>
            <line x1="81" y1="16" x2="53" y2="37" stroke="url(#lg-tr)" strokeWidth="0.9" strokeDasharray="3 3">
              <animate attributeName="stroke-dashoffset" from="0" to="-12" dur="2.1s" repeatCount="indefinite" />
            </line>
            <line x1="19" y1="62" x2="47" y2="41" stroke="url(#lg-bl)" strokeWidth="0.9" strokeDasharray="3 3">
              <animate attributeName="stroke-dashoffset" from="0" to="-12" dur="1.5s" repeatCount="indefinite" />
            </line>
            <line x1="81" y1="62" x2="53" y2="41" stroke="url(#lg-br)" strokeWidth="0.9" strokeDasharray="3 3">
              <animate attributeName="stroke-dashoffset" from="0" to="-12" dur="2.4s" repeatCount="indefinite" />
            </line>

            {/* Subtle circle pulse at center */}
            <circle cx="50" cy="39" r="6" fill="none" stroke="#22c55e" strokeWidth="0.5" strokeOpacity="0.3">
              <animate attributeName="r" values="5;9;5" dur="2.5s" repeatCount="indefinite" />
              <animate attributeName="stroke-opacity" values="0.4;0;0.4" dur="2.5s" repeatCount="indefinite" />
            </circle>
          </svg>

          {/* Grid layout: 3 cols × 3 rows */}
          <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-2 sm:gap-3 z-10">

            {/* Platform Cards */}
            {PLATFORMS.map((p) => (
              <div
                key={p.name}
                className={`${p.gridPos} flex items-center justify-center`}
              >
                <div
                  className={`w-full rounded-sm border-2 ${p.border} ${p.hoverBorder} ${p.lightBg} shadow-md ${p.glow} hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 p-2.5 sm:p-3 flex flex-col items-center gap-1.5`}
                >
                  {/* Logo */}
                  <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-sm overflow-hidden border border-white shadow-sm shrink-0">
                    <Image
                      src={p.logo}
                      alt={p.name}
                      fill
                      className="object-cover"
                      sizes="52px"
                    />
                  </div>
                  <div className="text-center">
                    <div className={`text-[11px] sm:text-xs font-black ${p.text} leading-tight`}>
                      {p.name}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Center spacers (top-middle, middle-left, middle-right, bottom-middle) */}
            <div className="col-start-2 row-start-1" />
            <div className="col-start-1 row-start-2" />
            <div className="col-start-3 row-start-2" />
            <div className="col-start-2 row-start-3" />

            {/* Center MagicScale Hub */}
            <div className="col-start-2 row-start-2 flex items-center justify-center">
              <div className="relative flex flex-col items-center justify-center">
                {/* Outer glow ring */}
                <div className="absolute inset-0 rounded-sm bg-green-400/10 animate-pulse scale-125" />
                <div className="relative rounded-sm bg-slate-900 border-2 border-green-500 shadow-xl shadow-green-500/30 p-2.5 sm:p-3.5 flex flex-col items-center gap-1 z-10">
                  <div className="relative w-10 h-10 sm:w-14 sm:h-14 rounded-sm overflow-hidden">
                    <Image
                      src="/icon.png"
                      alt="MagicScale"
                      fill
                      className="object-contain"
                      sizes="56px"
                    />
                  </div>
                  <span className="text-[8px] sm:text-[9px] font-black text-green-400 uppercase tracking-widest whitespace-nowrap">
                    Full Setup
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom stat strip */}
        <div className="mt-8 sm:mt-10 grid grid-cols-3 divide-x divide-slate-200 border border-slate-200 rounded-sm bg-slate-50 overflow-hidden text-center">
          {[
            { val: "4", label: "Platforms" },
            { val: "100%", label: "Menu & Photo Work" },
            { val: "3–5 Days", label: "Go-Live Time" },
          ].map(({ val, label }) => (
            <div key={label} className="py-3 px-2">
              <div className="text-base sm:text-xl font-extrabold text-green-600">{val}</div>
              <div className="text-[10px] sm:text-xs text-slate-500 font-medium mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
