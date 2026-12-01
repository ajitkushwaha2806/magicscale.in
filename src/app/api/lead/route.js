import { Lead } from "@/models/Lead";
import dbConnect from "@/lib/db-connect";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    await dbConnect();

    const body = await req.json();
    const {
      name,
      phone,
      email,
      restaurantName,
      city,
      dailyOrders,
      meetingDate,
      meetingSlot,
      businessActivity,
      turnover,
      planId,
      fbp,
      fbc,
      fbclid,
      landingPage,
      utmSource,
      utmMedium,
      utmCampaign,
    } = body;

    if (!name?.trim() || !phone?.trim()) {
      return NextResponse.json(
        { success: false, message: "Name and Phone are required" },
        { status: 400 }
      );
    }

    // Extract headers for Meta CAPI matching
    const forwardedFor = req.headers.get("x-forwarded-for");
    const clientIp = forwardedFor ? forwardedFor.split(",")[0].trim() : req.headers.get("x-real-ip") || "";
    const clientUserAgent = req.headers.get("user-agent") || "";
    const referer = req.headers.get("referer") || landingPage || "https://magicscale.in";

    // Read fbp / fbc cookies if not passed in body
    const cookieHeader = req.headers.get("cookie") || "";
    const parseCookie = (name) => {
      const match = cookieHeader.match(new RegExp("(^|;\\s*)" + name + "=([^;]*)"));
      return match ? decodeURIComponent(match[2]) : null;
    };

    const finalFbp = fbp || parseCookie("_fbp") || "";
    const finalFbc = fbc || parseCookie("_fbc") || "";

    // Find existing lead to preserve original attribution if present
    const existingLead = await Lead.findOne({ phone: phone.trim() });

    const updateFields = {
      name: name.trim(),
      phone: phone.trim(),
      email: email?.trim() || existingLead?.email || "",
      restaurantName: restaurantName?.trim() || existingLead?.restaurantName || "",
      city: city?.trim() || existingLead?.city || "",
      dailyOrders: dailyOrders?.trim() || existingLead?.dailyOrders || "",
      meetingDate: meetingDate?.trim() || existingLead?.meetingDate || "",
      meetingSlot: meetingSlot?.trim() || existingLead?.meetingSlot || "",
      businessActivity: businessActivity?.trim() || existingLead?.businessActivity || "",
      turnover: turnover?.trim() || existingLead?.turnover || "",
      planId: planId || existingLead?.planId || "website-enquiry",
      // Attribution preservation: keep original if already set
      fbp: existingLead?.fbp || finalFbp || "",
      fbc: existingLead?.fbc || finalFbc || "",
      fbclid: existingLead?.fbclid || fbclid || "",
      clientIp: clientIp || existingLead?.clientIp || "",
      clientUserAgent: clientUserAgent || existingLead?.clientUserAgent || "",
      landingPage: existingLead?.landingPage || landingPage || referer,
      utmSource: existingLead?.utmSource || utmSource || "",
      utmMedium: existingLead?.utmMedium || utmMedium || "",
      utmCampaign: existingLead?.utmCampaign || utmCampaign || "",
    };

    const lead = await Lead.findOneAndUpdate(
      { phone: phone.trim() },
      updateFields,
      { returnDocument: 'after', upsert: true }
    );

    return NextResponse.json(
      {
        success: true,
        message: "Lead saved successfully",
        data: {
          leadId: lead._id,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Lead Capture Error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to capture lead" },
      { status: 500 }
    );
  }
}

