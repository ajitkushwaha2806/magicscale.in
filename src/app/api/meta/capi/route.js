import { NextResponse } from "next/server";
import { sendMetaCapiEvent } from "@/lib/meta-capi";

function parseCookie(cookieHeader, name) {
  const match = cookieHeader.match(new RegExp("(^|;\\s*)" + name + "=([^;]*)"));
  return match ? decodeURIComponent(match[2]) : undefined;
}

export async function POST(req) {
  try {
    const body = await req.json();
    const { eventName, eventId, customData = {}, userData = {}, eventSourceUrl } = body;

    if (!eventName) {
      return NextResponse.json({ success: false, message: "eventName required" }, { status: 400 });
    }

    const forwardedFor = req.headers.get("x-forwarded-for");
    const clientIp = forwardedFor
      ? forwardedFor.split(",")[0].trim()
      : req.headers.get("x-real-ip") || undefined;
    const clientUserAgent = req.headers.get("user-agent") || undefined;
    const referer = req.headers.get("referer") || eventSourceUrl || "https://magicscale.in";
    const cookieHeader = req.headers.get("cookie") || "";

    const fbp = userData.fbp || parseCookie(cookieHeader, "_fbp");
    const fbc = userData.fbc || parseCookie(cookieHeader, "_fbc");

    const result = await sendMetaCapiEvent({
      eventName,
      eventId,
      eventSourceUrl: eventSourceUrl || referer,
      customData,
      userData: {
        ...userData,
        clientIp,
        clientUserAgent,
        fbp,
        fbc,
      },
    });

    return NextResponse.json({ success: true, result });
  } catch (error) {
    console.error("CAPI Route Error:", error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
