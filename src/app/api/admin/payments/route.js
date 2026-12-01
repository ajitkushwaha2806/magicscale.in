import { NextResponse } from "next/server";
import dbConnect from "@/lib/db-connect";
import { Lead } from "@/models/Lead";

export async function POST(req) {
  try {
    const adminToken = req.cookies.get("admin_token")?.value;
    if (adminToken !== "authenticated") {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();

    const { leadId, amount, paymentDate, paymentMethod = "UPI", transactionRef = "", notes = "" } = await req.json();

    if (!leadId || !amount || Number(amount) <= 0) {
      return NextResponse.json(
        { success: false, message: "Valid leadId and received amount are required" },
        { status: 400 }
      );
    }

    const lead = await Lead.findById(leadId);
    if (!lead) {
      return NextResponse.json({ success: false, message: "Lead not found" }, { status: 404 });
    }

    const numericAmount = Number(amount);
    const dateObj = paymentDate ? new Date(paymentDate) : new Date();
    const paymentId = `pay_${lead._id}_${Date.now()}`;

    const newPayment = {
      paymentId,
      amount: numericAmount,
      status: "SUCCESS",
      paymentDate: dateObj,
      paymentMethod,
      transactionRef: transactionRef.trim(),
      notes: notes.trim(),
      metaEventSent: false,
      metaEventId: paymentId,
    };

    // Add to payments array and update status to CONVERTED if not already
    lead.payments = lead.payments || [];
    lead.payments.push(newPayment);

    if (lead.status !== "CONVERTED") {
      lead.status = "CONVERTED";
    }
    if (lead.dealStatus !== "WON") {
      lead.dealStatus = "WON";
    }

    lead.metaEvents = lead.metaEvents || [];
    lead.metaEvents.push({
      eventName: "Purchase",
      eventId: paymentId,
      sentAt: new Date(),
      value: numericAmount,
      status: capiResult?.success ? "SENT" : capiResult?.skipped ? "SKIPPED_NO_TOKEN" : "FAILED",
    });

    await lead.save();

    return NextResponse.json({
      success: true,
      message: "Payment recorded successfully",
      payment: newPayment,
      capiResult,
      lead,
    });
  } catch (error) {
    console.error("Admin Payment Error:", error);
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

