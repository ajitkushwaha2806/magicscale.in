import mongoose, { Schema } from "mongoose";

const registrationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
      required: true,
    },

    email: String,
    address: String,
    city: String,
    restaurantName: String,
    businessName: String,
    businessActivity: String,
    turnover: String,
    dailyOrders: String,
    meetingDate: String,
    meetingSlot: String,
    profilePicUrl: String,
    aadharUrl: String,
    panUrl: String,
    agreedToPrivacy: {
      type: Boolean,
      default: false
    },
    paymentStatus: {
      type: String,
      enum: ["PENDING", "CREATED", "ABANDONED", "DROPPED", "FAILED", "SUCCESS"],
      default: "PENDING",
    },

    planId: {
      type: String,
      required: true,
    },

    orderId: String,
    razorpayOrderId: String,
    razorpayPaymentId: String,
    razorpaySignature: String,
    tickedId: String,
    amount: Number,
    totalAmount: Number,
    advanceAmount: Number,
    remarks: String,
    status: {
      type: String,
      enum: ["NEW", "CALLBACK", "RNR", "CALL_DONE", "CONVERTED", "NOT_INTERESTED"],
      default: "NEW"
    },
    waMessaged: {
      type: Boolean,
      default: false
    },
    callbackDate: {
      type: Date
    },
    dealValue: {
      type: Number,
      default: 0
    },
    receivedAmount: {
      type: Number,
      default: 0
    },
    pendingAmount: {
      type: Number,
      default: 0
    },
    chaseDate: {
      type: Date
    },
    dealStatus: {
      type: String,
      default: "OPEN"
    },
    payments: [
      {
        paymentId: { type: String },
        amount: { type: Number },
        paymentDate: { type: Date, default: Date.now },
        metaEventSent: { type: Boolean, default: false },
        metaEventId: { type: String }
      }
    ],
    metaEvents: [
      {
        eventName: { type: String },
        eventId: { type: String },
        sentAt: { type: Date, default: Date.now },
        value: { type: Number },
        status: { type: String }
      }
    ]
  },
  {
    timestamps: true,
  },
);

export const Registration =
  mongoose.models.Registration ||
  mongoose.model("Registration", registrationSchema);

