import { NextResponse } from "next/server";
import dbConnect from "@/lib/db-connect";
import { Registration } from "@/models/Registration";
import { verifyRazorpayWebhookSignature } from "@/lib/razorpay";

export async function POST(req) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-razorpay-signature");

    if (process.env.RAZORPAY_WEBHOOK_SECRET) {
      const isValid = verifyRazorpayWebhookSignature(rawBody, signature);
      if (!isValid) {
        return NextResponse.json(
          { success: false, message: "Invalid webhook signature" },
          { status: 400 }
        );
      }
    }

    const event = JSON.parse(rawBody);
    const eventType = event?.event;
    const paymentEntity = event?.payload?.payment?.entity;
    const razorpayOrderId = paymentEntity?.order_id;
    const razorpayPaymentId = paymentEntity?.id;

    if (!razorpayOrderId) {
      return NextResponse.json({ received: true });
    }

    await dbConnect();
    const registration = await Registration.findOne({ razorpayOrderId });
    if (!registration) {
      return NextResponse.json({ received: true });
    }

    if (eventType === "payment.captured" && registration.paymentStatus !== "SUCCESS") {
      const paidInr = Math.round((paymentEntity.amount || 0) / 100) || registration.amount || 0;
      const totalInr = registration.totalAmount || paidInr;

      registration.paymentStatus = "SUCCESS";
      registration.razorpayPaymentId = razorpayPaymentId;
      registration.dealValue = registration.dealValue || totalInr;
      registration.receivedAmount = Math.max(registration.receivedAmount || 0, paidInr);
      registration.pendingAmount = Math.max(0, registration.dealValue - registration.receivedAmount);
      registration.status = "CONVERTED";

      const alreadyLogged = registration.payments?.some(
        (p) => p.paymentId === razorpayPaymentId
      );
      if (!alreadyLogged && razorpayPaymentId) {
        registration.payments.push({
          paymentId: razorpayPaymentId,
          amount: paidInr,
          paymentDate: new Date(),
        });
      }
      await registration.save();
    } else if (eventType === "payment.failed" && registration.paymentStatus === "PENDING") {
      registration.paymentStatus = "FAILED";
      await registration.save();
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Razorpay Webhook Error:", error);
    return NextResponse.json(
      { success: false, message: "Webhook error" },
      { status: 500 }
    );
  }
}
