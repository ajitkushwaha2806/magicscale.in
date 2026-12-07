"use client";

import posthog from "posthog-js";

export function capturePostHogEvent(eventName, properties = {}) {
  if (typeof window === "undefined") return;
  try {
    if (posthog.__loaded) {
      posthog.capture(eventName, properties);
    }
  } catch (err) {
    console.warn("PostHog capture error:", err);
  }
}

export function identifyPostHogUser(distinctId, properties = {}) {
  if (typeof window === "undefined" || !distinctId) return;
  try {
    if (posthog.__loaded) {
      posthog.identify(String(distinctId), properties);
    }
  } catch (err) {
    console.warn("PostHog identify error:", err);
  }
}
