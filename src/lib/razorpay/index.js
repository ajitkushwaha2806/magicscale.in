import Razorpay from "razorpay";
import crypto from "crypto";

/**
 * Resolve Razorpay credentials from environment variables.
 * Supports both standard RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET
 * and RAZORPAY_LIKE_KEY / RAZORPAY_LIKE_SECRET.
 */
export function getRazorpayCredentials() {
  const keyId =
    process.env.RAZORPAY_KEY_ID ||
    process.env.RAZORPAY_LIKE_KEY ||
    process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
  const keySecret =
    process.env.RAZORPAY_KEY_SECRET ||
    process.env.RAZORPAY_LIKE_SECRET;

  if (!keyId || !keySecret) {
    throw new Error(
      "Razorpay credentials missing. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET (or RAZORPAY_LIKE_KEY / RAZORPAY_LIKE_SECRET) in .env."
    );
  }

  return { keyId, keySecret };
}

export function getRazorpayPublicKey() {
  const { keyId } = getRazorpayCredentials();
  return keyId;
}

export function getRazorpayClient() {
  const { keyId, keySecret } = getRazorpayCredentials();
  return new Razorpay({
    key_id: keyId,
    key_secret: keySecret,
  });
}

/**
 * Create a Razorpay Order on the server (amount in INR -> converted to paise).
 */
export async function createRazorpayOrder({
  amountInr,
  receipt,
  notes = {},
  currency = "INR",
}) {
  const client = getRazorpayClient();
  const amountPaise = Math.round(Number(amountInr) * 100);

  if (!Number.isFinite(amountPaise) || amountPaise < 100) {
    throw new Error("Invalid payment amount for Razorpay order.");
  }

  return client.orders.create({
    amount: amountPaise,
    currency,
    receipt,
    notes,
  });
}

/**
 * Verify Razorpay checkout signature using HMAC-SHA256 + timing-safe comparison.
 */
export function verifyRazorpaySignature({
  razorpay_order_id,
  razorpay_payment_id,
  razorpay_signature,
}) {
  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return false;
  }

  const { keySecret } = getRazorpayCredentials();
  const expected = crypto
    .createHmac("sha256", keySecret)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest("hex");

  const expectedBuf = Buffer.from(expected, "utf8");
  const actualBuf = Buffer.from(razorpay_signature, "utf8");

  if (expectedBuf.length !== actualBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, actualBuf);
}

/**
 * Fetch payments for a Razorpay order to reconcile pending orders.
 */
export async function fetchRazorpayOrderPayments(razorpayOrderId) {
  if (!razorpayOrderId) return null;
  const client = getRazorpayClient();
  return client.orders.fetchPayments(razorpayOrderId);
}

/**
 * Verify Razorpay webhook signature (when RAZORPAY_WEBHOOK_SECRET is configured).
 */
export function verifyRazorpayWebhookSignature(rawBody, signature) {
  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!webhookSecret || !signature) return false;

  const expected = crypto
    .createHmac("sha256", webhookSecret)
    .update(rawBody)
    .digest("hex");

  const expectedBuf = Buffer.from(expected, "utf8");
  const actualBuf = Buffer.from(signature, "utf8");

  if (expectedBuf.length !== actualBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, actualBuf);
}
