import crypto from "crypto";

function sha256(val) {
  if (!val) return undefined;
  const clean = String(val).trim().toLowerCase();
  if (!clean) return undefined;
  return crypto.createHash("sha256").update(clean).digest("hex");
}

function normalizePhone(phone) {
  if (!phone) return undefined;
  const digits = String(phone).replace(/\D/g, "");
  if (!digits) return undefined;
  // Prefix India country code for 10-digit numbers
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

export function buildMetaUserData({
  email,
  phone,
  name,
  city,
  externalId,
  clientIp,
  clientUserAgent,
  fbp,
  fbc,
} = {}) {
  const userData = {};

  const hashedEmail = sha256(email);
  if (hashedEmail) userData.em = [hashedEmail];

  const normPhone = normalizePhone(phone);
  const hashedPhone = sha256(normPhone);
  if (hashedPhone) userData.ph = [hashedPhone];

  if (name) {
    const parts = String(name).trim().split(/\s+/);
    const fn = sha256(parts[0]);
    const ln = parts.length > 1 ? sha256(parts.slice(1).join(" ")) : undefined;
    if (fn) userData.fn = [fn];
    if (ln) userData.ln = [ln];
  }

  const hashedCity = sha256(city);
  if (hashedCity) userData.ct = [hashedCity];

  const hashedExternalId = sha256(externalId);
  if (hashedExternalId) userData.external_id = [hashedExternalId];

  userData.country = [sha256("in")];

  if (clientIp) userData.client_ip_address = clientIp;
  if (clientUserAgent) userData.client_user_agent = clientUserAgent;
  if (fbp) userData.fbp = fbp;
  if (fbc) userData.fbc = fbc;

  return userData;
}

export async function sendMetaCapiEvent({
  eventName,
  eventId,
  eventSourceUrl = "https://magicscale.in",
  customData = {},
  userData = {},
}) {
  const pixelId = process.env.META_PIXEL_ID || process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const accessToken = process.env.META_ACCESS_TOKEN;

  if (!pixelId || !accessToken || !eventName) {
    return { skipped: true };
  }

  const payload = {
    data: [
      {
        event_name: eventName,
        event_time: Math.floor(Date.now() / 1000),
        event_id: eventId,
        event_source_url: eventSourceUrl,
        action_source: "website",
        user_data: buildMetaUserData(userData),
        custom_data: customData,
      },
    ],
  };

  try {
    const res = await fetch(
      `https://graph.facebook.com/v21.0/${pixelId}/events?access_token=${accessToken}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );

    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      console.error("Meta CAPI error:", json);
    }
    return json;
  } catch (err) {
    console.error("Meta CAPI request failed:", err);
    return { error: err?.message };
  }
}
