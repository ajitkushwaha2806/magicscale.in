import { NextResponse } from "next/server";
import dbConnect from "@/lib/db-connect";
import { Registration } from "@/models/Registration";
import { verifyRazorpaySignature } from "@/lib/razorpay";
import { sendMetaCapiEvent } from "@/lib/meta-capi";

export async function POST(req) {
  try {
    await dbConnect();

    const {
      orderId,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = await req.json();

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json(
        { success: false, message: "Missing Razorpay verification fields." },
        { status: 400 }
      );
    }

    const isValid = verifyRazorpaySignature({
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    });

    const query = orderId
      ? { orderId }
      : { razorpayOrderId: razorpay_order_id };
    const registration = await Registration.findOne(query);

    if (!registration) {
      return NextResponse.json(
        { success: false, message: "Registration record not found." },
        { status: 404 }
      );
    }

    if (!isValid) {
      registration.paymentStatus = "FAILED";
      await registration.save();
      return NextResponse.json(
        { success: false, message: "Invalid payment signature." },
        { status: 400 }
      );
    }

    // Idempotent update if already marked SUCCESS
    if (registration.paymentStatus !== "SUCCESS") {
      const paidInr = registration.amount || registration.advanceAmount || 0;
      const totalInr = registration.totalAmount || paidInr;

      registration.paymentStatus = "SUCCESS";
      registration.razorpayOrderId = razorpay_order_id;
      registration.razorpayPaymentId = razorpay_payment_id;
      registration.razorpaySignature = razorpay_signature;
      registration.dealValue = registration.dealValue || totalInr;
      registration.receivedAmount = Math.max(registration.receivedAmount || 0, paidInr);
      registration.pendingAmount = Math.max(0, registration.dealValue - registration.receivedAmount);
      registration.status = "CONVERTED";

      const alreadyLogged = registration.payments?.some(
        (p) => p.paymentId === razorpay_payment_id
      );
      if (!alreadyLogged) {
        registration.payments.push({
          paymentId: razorpay_payment_id,
          amount: paidInr,
          paymentDate: new Date(),
        });
      }

      await registration.save();

      // Fire server-side Purchase event for Meta CAPI (deduplicated with browser purchase_<orderId>)
      const forwardedFor = req.headers.get("x-forwarded-for");
      const clientIp = forwardedFor ? forwardedFor.split(",")[0].trim() : undefined;
      const cookieHeader = req.headers.get("cookie") || "";
      const parseCookie = (cname) => {
        const m = cookieHeader.match(new RegExp("(^|;\\s*)" + cname + "=([^;]*)"));
        return m ? decodeURIComponent(m[2]) : undefined;
      };
      await sendMetaCapiEvent({
        eventName: "Purchase",
        eventId: `purchase_${registration.orderId}`,
        eventSourceUrl: req.headers.get("referer") || "https://magicscale.in/onboarding",
        customData: {
          value: paidInr,
          currency: "INR",
          order_id: registration.orderId,
          content_ids: [registration.planId || "platform-onboarding"],
          content_type: "product",
        },
        userData: {
          name: registration.name,
          phone: registration.phone,
          email: registration.email,
          city: registration.city,
          externalId: String(registration._id),
          fbp: parseCookie("_fbp"),
          fbc: parseCookie("_fbc"),
          clientIp,
          clientUserAgent: req.headers.get("user-agent") || undefined,
        },
      });
    }

    return NextResponse.json({
      success: true,
      message: "Payment verified successfully.",
      data: {
        orderId: registration.orderId,
        paymentStatus: registration.paymentStatus,
        razorpayPaymentId: razorpay_payment_id,
      },
    });
  } catch (error) {
    console.error("Razorpay Verify Error:", error);
    return NextResponse.json(
      { success: false, message: error?.message || "Payment verification failed." },
      { status: 500 }
    );
  }
}
