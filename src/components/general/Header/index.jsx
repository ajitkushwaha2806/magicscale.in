"use client";
import Link from "next/link";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { Menu, X, Flame, Clock, Zap, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import { Logo } from "@/components/general/logo";
import { PLANS } from "@/constants/plans";
import {
  homeNavLinks,
  homeMobileLinks,
  onboardingNavLinks,
  onboardingMobileLinks,
} from "./helper/constants";
import PayButton from "../Payment/PayButton";

const BookDemoModal = dynamic(() => import("../BookDemoModal"), {
  ssr: false,
});

const SALE_END_MS = new Date("2026-12-05T23:59:59+05:30").getTime();

function getTimeLeft() {
  const diff = Math.max(0, SALE_END_MS - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    expired: diff === 0,
  };
}

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [payModalOpen, setPayModalOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState(null);
  const pathname = usePathname();

  useEffect(() => {
    setTimeLeft(getTimeLeft());
    const timer = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => isOpen && setIsOpen(false);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isOpen]);

  const isOnboarding = pathname?.startsWith("/onboarding");
  const navLinks = isOnboarding ? onboardingNavLinks : homeNavLinks;
  const navMobileLinks = isOnboarding ? onboardingMobileLinks : homeMobileLinks;

  const pad = (n) => String(n).padStart(2, "0");

  return (
    <header className="fixed top-2.5 sm:top-3.5 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-6xl rounded-sm backdrop-blur-md bg-white/90 dark:bg-darkBackground/75 border border-slate-200/90 dark:border-zinc-700 shadow-lg font-poppins overflow-hidden transition-all duration-300">
      {/* Top Sale Countdown Strip */}
      {(!timeLeft || !timeLeft.expired) && (
        <Link
          href="/onboarding#pricing"
          className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-white px-3 py-1.5 text-[10px] sm:text-xs border-b border-emerald-500/30 hover:brightness-110 transition-all"
        >
          <span className="inline-flex items-center gap-1 font-extrabold tracking-wide text-amber-300">
            <Flame className="w-3 h-3 text-amber-400 fill-amber-400 shrink-0" />
            Biggest December Dhamaka Sale
          </span>
          <span className="text-white/40 hidden sm:inline">•</span>
          <span className="font-bold text-white">
            Only{" "}
            <span className="text-emerald-400 font-black">₹5,999</span>{" "}
            <span className="text-white/60 font-medium">(1st – 5th Dec)</span>
          </span>

          {timeLeft && (
            <span className="inline-flex items-center gap-1 font-mono font-bold text-[10px] sm:text-[11px] bg-white/10 border border-white/15 px-1.5 py-0.5 rounded-sm tabular-nums text-emerald-300">
              <Clock className="w-2.5 h-2.5 text-emerald-400 shrink-0" />
              {timeLeft.days}d : {pad(timeLeft.hours)}h : {pad(timeLeft.minutes)}m : {pad(timeLeft.seconds)}s
            </span>
          )}
        </Link>
      )}

      <div className="px-3.5 sm:px-5">
      <div className="flex items-center justify-between py-2.5 sm:py-3">
        <Link href={isOnboarding ? "/onboarding" : "/"} className="group flex items-center gap-2.5">
          <Logo />
          <div className="text-xl sm:text-2xl cursor-pointer font-extrabold tracking-tight flex items-center">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-zinc-300">
              MagicScale
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-4 lg:space-x-6">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : !link.href.includes("#") && pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative inline-flex items-center gap-1.5 text-xs lg:text-sm font-semibold transition-colors py-1 group ${
                  isActive
                    ? "text-green-600 dark:text-green-400"
                    : "text-slate-700 dark:text-zinc-200 hover:text-green-600 dark:hover:text-green-400"
                }`}
              >
                <span>{link.title}</span>
                {link.badge && (
                  <span className="text-[10px] font-extrabold bg-green-50 text-green-700 border border-green-200 px-1.5 py-0.5 rounded-sm leading-none">
                    {link.badge}
                  </span>
                )}
                <span
                  className={`absolute left-0 -bottom-0.5 h-0.5 bg-green-500 transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3 md:gap-4">
          <div className="hidden md:block">
            {isOnboarding ? (
              <button
                type="button"
                onClick={() => setPayModalOpen(true)}
                className="group inline-flex items-center justify-center rounded-sm bg-green-600 px-4 py-2 font-bold text-white shadow-lg shadow-green-600/20 transition-all duration-300 hover:bg-green-700 active:scale-[0.98] text-sm whitespace-nowrap cursor-pointer uppercase tracking-wider"
              >
                <span className="inline-flex items-center justify-center gap-2 whitespace-nowrap">
                  <Zap className="w-3.5 h-3.5 text-amber-300 fill-amber-300 shrink-0" />
                  <span>Launch Now</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </button>
            ) : (
              <PayButton className="rounded-sm">Get Free Preview</PayButton>
            )}
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            className="md:hidden p-1.5 rounded-sm text-slate-800 dark:text-white hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden px-1 pb-4 pt-2 space-y-1 border-t border-slate-200 dark:border-zinc-800 animate-in fade-in slide-in-from-top-2 duration-200">
          {navMobileLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : !link.href.includes("#") && pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center justify-between py-2.5 px-2 rounded-sm text-sm font-semibold border-b border-slate-100 dark:border-zinc-800/80 last:border-b-0 ${
                  isActive
                    ? "text-green-600 bg-green-50/60"
                    : "text-slate-800 dark:text-zinc-100 hover:bg-slate-50"
                }`}
              >
                <span>{link.title}</span>
                {link.badge && (
                  <span className="text-[10px] font-extrabold bg-green-100 text-green-700 px-1.5 py-0.5 rounded-sm">
                    {link.badge}
                  </span>
                )}
              </Link>
            );
          })}
          <div className="pt-2">
            {isOnboarding ? (
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  setPayModalOpen(true);
                }}
                className="group w-full inline-flex items-center justify-center rounded-sm bg-green-600 px-4 py-2.5 font-bold text-white shadow-lg shadow-green-600/20 transition-all duration-300 hover:bg-green-700 active:scale-[0.98] text-sm whitespace-nowrap cursor-pointer uppercase tracking-wider"
              >
                <span className="inline-flex items-center justify-center gap-2 whitespace-nowrap">
                  <Zap className="w-3.5 h-3.5 text-amber-300 fill-amber-300 shrink-0" />
                  <span>Launch Now • ₹5,999</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </button>
            ) : (
              <PayButton className="w-full rounded-sm">Get Free Preview</PayButton>
            )}
          </div>
        </div>
      )}
      </div>

      {payModalOpen && (
        <BookDemoModal
          open={payModalOpen}
          onOpenChange={setPayModalOpen}
          selectedPlan={PLANS["platform-onboarding"]}
        />
      )}
    </header>
  );
}
