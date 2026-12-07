import mongoose, { Schema } from "mongoose";

const leadSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: false,
    },
    restaurantName: {
      type: String,
      required: false,
    },
    city: {
      type: String,
      required: false,
    },
    dailyOrders: {
      type: String,
      required: false,
    },
    meetingDate: {
      type: String,
      required: false,
    },
    meetingSlot: {
      type: String,
      required: false,
    },
    businessActivity: {
      type: String,
      required: false,
    },
    turnover: {
      type: String,
      required: false,
    },
    planId: {
      type: String,
    },
    remarks: {
      type: String,
      required: false,
    },
    status: {
      type: String,
      enum: ["NEW", "CONTACTED", "CALLBACK", "RNR", "CALL_DONE", "QUALIFIED", "CONVERTED", "NOT_INTERESTED"],
      default: "NEW"
    },
    waMessaged: {
      type: Boolean,
      default: false
    },
    callbackDate: {
      type: Date
    },
    // Attribution Tracking (Meta Pixel & CAPI)
    fbp: {
      type: String,
      required: false,
    },
    fbc: {
      type: String,
      required: false,
    },
    fbclid: {
      type: String,
      required: false,
    },
    clientIp: {
      type: String,
      required: false,
    },
    clientUserAgent: {
      type: String,
      required: false,
    },
    landingPage: {
      type: String,
      required: false,
    },
    utmSource: {
      type: String,
      required: false,
    },
    utmMedium: {
      type: String,
      required: false,
    },
    utmCampaign: {
      type: String,
      required: false,
    },
    // Deal & Revenue Tracking
    dealValue: {
      type: Number,
      default: 0,
    },
    receivedAmount: {
      type: Number,
      default: 0,
    },
    pendingAmount: {
      type: Number,
      default: 0,
    },
    chaseDate: {
      type: Date,
      required: false,
    },
    dealStatus: {
      type: String,
      enum: ["OPEN", "QUALIFIED", "WON", "LOST"],
      default: "OPEN",
    },
    dealClosedAt: {
      type: Date,
    },
    qualifiedAt: {
      type: Date,
    },
    contactedAt: {
      type: Date,
    },
    // Payments Ledger (Received Amount Tracking)
    payments: [
      {
        paymentId: { type: String, required: true },
        amount: { type: Number, required: true },
        status: { type: String, enum: ["PENDING", "SUCCESS", "FAILED", "REFUNDED"], default: "SUCCESS" },
        paymentDate: { type: Date, default: Date.now },
        paymentMethod: { type: String, default: "UPI" },
        transactionRef: { type: String, default: "" },
        notes: { type: String, default: "" },
        metaEventSent: { type: Boolean, default: false },
        metaEventId: { type: String },
      },
    ],
    // Meta CAPI Delivery Log
    metaEvents: [
      {
        eventName: { type: String },
        eventId: { type: String },
        sentAt: { type: Date, default: Date.now },
        value: { type: Number },
        status: { type: String },
      },
    ],
  },
  {
    timestamps: true,
  },
);

export const Lead = mongoose.models.Lead || mongoose.model("Lead", leadSchema);

