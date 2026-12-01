"use client";

import Image from "next/image";
import {
  FileCheck2,
  MapPin,
  Store,
  Landmark,
  UtensilsCrossed,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const DOCUMENTS = [
  {
    num: "01",
    title: "FSSAI License",
    icon: FileCheck2,
    image: "/assets/documents/fssai-sample.webp",
  },
  {
    num: "02",
    title: "Outlet Address",
    icon: MapPin,
    image: "/assets/documents/address-pin-v2.webp",
  },
  {
    num: "03",
    title: "Shop / Brand Name",
    icon: Store,
    image: "/assets/documents/shop-brand-logo.webp",
  },
  {
    num: "04",
    title: "Cancelled Cheque",
    icon: Landmark,
    image: "/assets/documents/cancelled-cheque.webp",
  },
  {
    num: "05",
    title: "Restaurant Menu",
    icon: UtensilsCrossed,
    image: "/assets/documents/menu-sample-v2.webp",
  },
];

export default function DocumentsRequired({ onGetStarted }) {
  return (
    <section
      id="documents"
      className="py-12 sm:py-16 bg-white border-b border-slate-100 font-poppins scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-green-700 bg-green-50 border border-green-200 px-3 py-1 rounded-sm mb-2.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
            Simple 5-Item Checklist
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Documents{" "}
            <span className="inline-block bg-green-50 border-b-2 border-green-500 text-green-600 px-1.5 rounded-sm">
              Required
            </span>{" "}
            to Go Live
          </h2>
        </div>

        {/* 5 Visual Document Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {DOCUMENTS.map((doc) => {
            const Icon = doc.icon;
            return (
              <div
                key={doc.num}
                className="group rounded-sm border border-slate-200 bg-white hover:border-green-400 shadow-xs hover:shadow-md transition-all duration-250 overflow-hidden flex flex-col"
              >
                {/* Square Image Preview */}
                <div className="relative w-full aspect-square bg-slate-50 border-b border-slate-100 overflow-hidden">
                  <Image
                    src={doc.image}
                    alt={doc.title}
                    fill
                    sizes="(max-width: 640px) 48vw, (max-width: 1024px) 30vw, 220px"
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-2 left-2 text-[10px] font-extrabold text-white bg-slate-900/80 backdrop-blur-xs px-1.5 py-0.5 rounded-sm">
                    {doc.num}
                  </span>
                </div>

                {/* Title Footer */}
                <div className="p-2.5 sm:p-3 flex items-center gap-2 bg-white">
                  <div className="w-7 h-7 rounded-sm bg-green-50 border border-green-200 text-green-600 flex items-center justify-center shrink-0 group-hover:bg-green-600 group-hover:text-white group-hover:border-green-600 transition-colors">
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <h3 className="font-bold text-xs sm:text-[13px] text-slate-900 leading-tight">
                    {doc.title}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Reassurance Strip */}
        <div className="mt-7 rounded-sm bg-green-50/70 border border-green-200/80 px-4 py-3.5 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="text-xs sm:text-sm text-slate-700 font-medium">
            <span className="font-bold text-green-700">Missing FSSAI or menu photos?</span>{" "}
            No worries — we assist with FSSAI registration &amp; menu formatting too.
          </p>
          {onGetStarted && (
            <button
              type="button"
              onClick={onGetStarted}
              className="shrink-0 inline-flex items-center gap-1.5 rounded-sm bg-green-600 hover:bg-green-700 text-white text-xs font-bold px-4 py-2 shadow-sm transition-colors cursor-pointer"
            >
              <span>Start Onboarding</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
