import OnboardingPageClient from "./OnboardingPageClient";

export const metadata = {
  title: "Zomato, Swiggy, Toing & Ownly Onboarding at ₹5,999 | MagicScale",
  description:
    "Launch your restaurant or cloud kitchen on Zomato, Swiggy, Toing, and Ownly with our all-in-one onboarding package at just ₹5,999. Complete menu setup, documentation & go-live support.",
  alternates: {
    canonical: "https://magicscale.in/onboarding",
  },
};

export default function OnboardingPage() {
  return <OnboardingPageClient />;
}
