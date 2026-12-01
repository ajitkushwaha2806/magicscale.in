import { NextResponse } from "next/server";
import dbConnect from "@/lib/db-connect";
import { Lead } from "@/models/Lead";
import { Registration } from "@/models/Registration";

export async function POST(req) {
  try {
    const adminToken = req.cookies.get("admin_token")?.value;
    if (adminToken !== "authenticated") {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();

    const { leadId, registrationId, phone, dealValue, receivedAmount, chaseDate, dealStatus } = await req.json();

    if (!leadId && !registrationId && !phone) {
      return NextResponse.json({ success: false, message: "leadId, registrationId, or phone is required" }, { status: 400 });
    }

    let lead = null;
    if (leadId) {
      lead = await Lead.findById(leadId);
    }
    if (!lead && phone) {
      lead = await Lead.findOne({ phone });
    }

    let registration = null;
    if (registrationId) {
      registration = await Registration.findById(registrationId);
    }
    if (!registration && phone) {
      registration = await Registration.findOne({ phone });
    }

    if (!lead && !registration) {
      return NextResponse.json({ success: false, message: "Lead or Registration not found" }, { status: 404 });
    }

    const numericDeal = Math.max(0, Number(dealValue) || 0);
    const numericReceived = Math.max(0, Number(receivedAmount) || 0);
    const numericPending = Math.max(0, numericDeal - numericReceived);
    const parsedChaseDate = chaseDate ? new Date(chaseDate) : null;

    let targetStatus = dealStatus || "OPEN";
    if (numericReceived >= numericDeal && numericDeal > 0) {
      targetStatus = "WON";
    }

    let purchaseCapiResult = null;

    // 1. Process Lead if exists
    if (lead) {
      const prevReceived = Number(lead.receivedAmount) || (
        Array.isArray(lead.payments)
          ? lead.payments.filter(p => p.status === "SUCCESS").reduce((sum, p) => sum + (Number(p.amount) || 0), 0)
          : 0
      );

      const incrementalPayment = numericReceived - prevReceived;

      // Deal value and pending amount are tracked STRICTLY internally in CRM database
      // NEVER send deal amount to Meta - only send actual received cash
      lead.dealValue = numericDeal;
      lead.receivedAmount = numericReceived;
      lead.pendingAmount = numericPending;
      lead.chaseDate = parsedChaseDate;
      lead.dealStatus = targetStatus;

      // If new money received, record payment and fire Meta Purchase for actual sales only
      if (incrementalPayment > 0) {
        const paymentId = `pay_${lead._id}_${Date.now()}`;
        lead.payments = lead.payments || [];
        lead.payments.push({
          paymentId,
          amount: incrementalPayment,
          status: "SUCCESS",
          paymentDate: new Date(),
          paymentMethod: "Direct / Admin",
          transactionRef: "",
          notes: "Updated from Admin Deal",
          metaEventSent: false,
          metaEventId: paymentId,
        });

        if (targetStatus === "WON") {
          lead.status = "CONVERTED";
        }
      }

      if (targetStatus === "WON" && !lead.dealClosedAt) {
        lead.dealClosedAt = new Date();
      }

      await lead.save();
    }

    // 2. Also sync to Registration if present
    if (registration) {
      registration.dealValue = numericDeal;
      registration.receivedAmount = numericReceived;
      registration.pendingAmount = numericPending;
      registration.chaseDate = parsedChaseDate;
      registration.dealStatus = targetStatus;
      if (targetStatus === "WON") {
        registration.status = "CONVERTED";
      }
      await registration.save();
    }

    return NextResponse.json({
      success: true,
      message: "Deal and payment updated successfully",
      data: {
        dealValue: numericDeal,
        receivedAmount: numericReceived,
        pendingAmount: numericPending,
        chaseDate: parsedChaseDate,
        dealStatus: targetStatus,
      },
      purchaseCapiResult,
    });
  } catch (error) {
    console.error("Admin Deal Update Error:", error);
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

