import { Registration } from "@/models/Registration";
import { PLANS } from "@/constants/plans";
import dbConnect from "@/lib/db-connect";
import { NextResponse } from "next/server";
import { fetchRazorpayOrderPayments } from "@/lib/razorpay";

export async function GET(req, { params }) {
  try {
    await dbConnect();

    const { orderId } = await params;

    if (!orderId) {
      return NextResponse.json(
        {
          success: false,
          message: "Order ID is required",
        },
        { status: 400 },
      );
    }

    const registration = await Registration.findOne({
      orderId,
    });

    if (!registration) {
      return NextResponse.json(
        {
          success: false,
          message: "Registration not found",
        },
        { status: 404 },
      );
    }

    if (registration.paymentStatus === "PENDING" && registration.razorpayOrderId) {
      try {
        const paymentsRes = await fetchRazorpayOrderPayments(registration.razorpayOrderId);
        const items = paymentsRes?.items || [];
        const captured = items.find((p) => p.status === "captured" || p.status === "authorized");
        const failed = !captured && items.length > 0 && items.every((p) => p.status === "failed");

        if (captured) {
          const paidInr = Math.round((captured.amount || 0) / 100) || registration.amount || 0;
          registration.paymentStatus = "SUCCESS";
          registration.razorpayPaymentId = captured.id;
          await Registration.updateOne(
            { orderId },
            {
              $set: {
                paymentStatus: "SUCCESS",
                razorpayPaymentId: captured.id,
                receivedAmount: paidInr,
                status: "CONVERTED",
              },
            }
          );
        } else if (failed) {
          registration.paymentStatus = "FAILED";
          await Registration.updateOne({ orderId }, { $set: { paymentStatus: "FAILED" } });
        }
      } catch (err) {
        console.error("Failed to check Razorpay order status:", err);
      }
    }

    const plan = PLANS[registration.planId] || null;

    return NextResponse.json({
      success: true,
      registration: {
        _id: registration._id,
        name: registration.name,
        phone: registration.phone,
        email: registration.email,
        orderId: registration.orderId,
        amount: registration.amount,
        paymentStatus: registration.paymentStatus,
        createdAt: registration.createdAt,
      },
      plan,
    });
  } catch (error) {
    console.error("Get Registration Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: error?.message || "Internal Server Error",
      },
      { status: 500 },
    );
  }
}

