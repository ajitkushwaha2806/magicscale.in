"use client";

import { useState } from "react";
import { createRegistration } from "@/services/payment";

const RAZORPAY_SCRIPT_URL = "https://checkout.razorpay.com/v1/checkout.js";

const loadRazorpayScript = () => {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined") {
      reject(new Error("Razorpay checkout requires a browser environment"));
      return;
    }
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const existing = document.getElementById("razorpay-checkout-js");
    if (existing) {
      existing.addEventListener("load", () => resolve(true));
      existing.addEventListener("error", () =>
        reject(new Error("Failed to load Razorpay SDK"))
      );
      return;
    }

    const script = document.createElement("script");
    script.id = "razorpay-checkout-js";
    script.src = RAZORPAY_SCRIPT_URL;
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => reject(new Error("Failed to load Razorpay SDK"));
    document.body.appendChild(script);
  });
};

export const useRegistration = () => {
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  const mutateAsync = async (payload) => {
    setIsPending(true);
    setError(null);

    try {
      const responseData = await createRegistration(payload);

      if (!responseData?.success) {
        throw new Error(responseData?.message || "Failed to create order");
      }

      setData(responseData);

      const {
        orderId,
        razorpayOrderId,
        amount,
        currency,
        keyId,
        planTitle,
        prefill,
      } = responseData.data;

      if (!razorpayOrderId || !keyId) {
        throw new Error("Razorpay order details missing from server response");
      }

      await loadRazorpayScript();

      if (!window.Razorpay) {
        throw new Error("Razorpay SDK failed to initialize");
      }

      const options = {
        key: keyId,
        amount,
        currency: currency || "INR",
        name: "MagicScale",
        description: planTitle || "MagicScale Onboarding Package",
        image: "/icon.png",
        order_id: razorpayOrderId,
        prefill: {
          name: prefill?.name || "",
          email: prefill?.email || "",
          contact: prefill?.contact || "",
        },
        notes: {
          orderId,
        },
        theme: {
          color: "#16a34a",
        },
        handler: async function (rzpResponse) {
          try {
            const verifyRes = await fetch("/api/payments/razorpay/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                orderId,
                razorpay_order_id: rzpResponse.razorpay_order_id,
                razorpay_payment_id: rzpResponse.razorpay_payment_id,
                razorpay_signature: rzpResponse.razorpay_signature,
              }),
            });

            const verifyJson = await verifyRes.json();
            if (verifyJson?.success) {
              window.location.href = `/payment-status?order_id=${orderId}`;
            } else {
              window.location.href = `/payment-status/failed?order_id=${orderId}`;
            }
          } catch (verifyErr) {
            console.error("Verification error:", verifyErr);
            window.location.href = `/payment-status?order_id=${orderId}`;
          }
        },
        modal: {
          ondismiss: function () {
            window.dispatchEvent(new Event("razorpay-dismissed"));
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", function (resp) {
        console.error("Razorpay payment failed:", resp?.error);
        window.location.href = `/payment-status/failed?order_id=${orderId}`;
      });

      rzp.open();
      window.dispatchEvent(new Event("razorpay-opened"));

      return responseData;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setIsPending(false);
    }
  };

  return {
    registration: {
      mutateAsync,
      isPending,
      error,
      data,
    },
  };
};
