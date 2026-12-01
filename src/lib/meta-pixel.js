"use client";

export function generateEventId(prefix = "evt") {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

function getCookie(name) {
  if (typeof document === "undefined") return undefined;
  const match = document.cookie.match(new RegExp("(^|;\\s*)" + name + "=([^;]*)"));
  return match ? decodeURIComponent(match[2]) : undefined;
}

/**
 * Fires a Meta Pixel event in the browser AND sends the matching
 * Conversions API (CAPI) event with the same eventId for deduplication.
 */
export function trackMetaEvent(
  eventName,
  customData = {},
  { eventId, userData = {}, sendCapi = true } = {}
) {
  if (typeof window === "undefined") return null;

  const finalEventId = eventId || generateEventId(eventName.toLowerCase());

  try {
    if (typeof window.fbq === "function") {
      window.fbq("track", eventName, customData, { eventID: finalEventId });
    }
  } catch (err) {
    console.warn("Meta Pixel track error:", err);
  }

  if (sendCapi) {
    const fbp = getCookie("_fbp");
    const fbc = getCookie("_fbc");

    fetch("/api/meta/capi", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        eventName,
        eventId: finalEventId,
        eventSourceUrl: window.location.href,
        customData,
        userData: {
          ...userData,
          fbp,
          fbc,
        },
      }),
    }).catch(() => {});
  }

  return finalEventId;
}
