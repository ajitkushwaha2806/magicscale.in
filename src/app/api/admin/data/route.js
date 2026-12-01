import { NextResponse } from "next/server";
import dbConnect from "@/lib/db-connect";
import { Lead } from "@/models/Lead";
import { Registration } from "@/models/Registration";

export async function GET(req) {
  try {
    const adminToken = req.cookies.get("admin_token")?.value;
    if (adminToken !== "authenticated") {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();

    const url = new URL(req.url);
    const page = parseInt(url.searchParams.get("page") || "1");
    const limit = parseInt(url.searchParams.get("limit") || "15");
    const search = url.searchParams.get("search") || "";
    const statusFilter = url.searchParams.get("status") || "ALL";
    const typeFilter = url.searchParams.get("type") || "ALL";
    const dateFilter = url.searchParams.get("date") || "ALL";

    const matchQuery = search ? {
      $or: [
        { name: { $regex: search, $options: "i" } },
        { phone: { $regex: search, $options: "i" } },
        { restaurantName: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ]
    } : {};

    // Fetch matching leads and registrations
    const leads = await Lead.find(matchQuery).lean();
    const registrations = await Registration.find(matchQuery).lean();

    // Unify Leads and Registrations by phone number
    const combinedMap = new Map();

    leads.forEach(lead => {
      const totalReceived = (Number(lead.receivedAmount) || 0) > 0
        ? Number(lead.receivedAmount)
        : (Array.isArray(lead.payments)
          ? lead.payments.filter(p => p.status === "SUCCESS").reduce((sum, p) => sum + (Number(p.amount) || 0), 0)
          : 0);

      const dealVal = Number(lead.dealValue) || 0;
      const pendingVal = Math.max(0, dealVal - totalReceived);

      combinedMap.set(lead.phone, {
        ...lead,
        leadId: lead._id,
        isRegistered: false,
        isMeeting: !!(lead.meetingDate || lead.meetingSlot),
        dealValue: dealVal,
        receivedAmount: totalReceived,
        pendingAmount: pendingVal,
        totalReceived,
        chaseDate: lead.chaseDate || null,
        dealStatus: lead.dealStatus || "OPEN",
        payments: lead.payments || [],
        metaEvents: lead.metaEvents || [],
      });
    });

    registrations.forEach(reg => {
      const existing = combinedMap.get(reg.phone);

      const regReceived = (Number(reg.receivedAmount) || 0) > 0
        ? Number(reg.receivedAmount)
        : (Array.isArray(reg.payments)
          ? reg.payments.filter(p => p.status === "SUCCESS").reduce((sum, p) => sum + (Number(p.amount) || 0), 0)
          : 0);
      const regDeal = Number(reg.dealValue) || 0;

      if (existing) {
        const finalDeal = regDeal > 0 ? regDeal : existing.dealValue;
        const finalReceived = regReceived > 0 ? regReceived : existing.receivedAmount;
        const finalPending = Math.max(0, finalDeal - finalReceived);
        const finalChase = reg.chaseDate || existing.chaseDate || null;

        combinedMap.set(reg.phone, {
          ...existing,
          ...reg, // overwrite with registration details
          restaurantName: reg.restaurantName || reg.businessName || existing.restaurantName,
          leadId: existing.leadId,
          registrationId: reg._id,
          isRegistered: true,
          isMeeting: !!(reg.meetingDate || reg.meetingSlot || existing.meetingDate),
          remarks: reg.remarks || existing.remarks,
          status: reg.status || existing.status,
          callbackDate: reg.callbackDate || existing.callbackDate,
          dealValue: finalDeal,
          receivedAmount: finalReceived,
          pendingAmount: finalPending,
          totalReceived: finalReceived,
          chaseDate: finalChase,
          dealStatus: reg.dealStatus || existing.dealStatus || "OPEN",
          latestDate: reg.createdAt,
        });
      } else {
        const finalPending = Math.max(0, regDeal - regReceived);
        combinedMap.set(reg.phone, {
          ...reg,
          restaurantName: reg.restaurantName || reg.businessName,
          registrationId: reg._id,
          isRegistered: true,
          isMeeting: !!(reg.meetingDate || reg.meetingSlot),
          dealValue: regDeal,
          receivedAmount: regReceived,
          pendingAmount: finalPending,
          totalReceived: regReceived,
          chaseDate: reg.chaseDate || null,
          dealStatus: reg.dealStatus || "OPEN",
          latestDate: reg.createdAt,
        });
      }
    });

    let unifiedData = Array.from(combinedMap.values());

    // Apply Status Filter
    if (statusFilter !== "ALL") {
      unifiedData = unifiedData.filter(item => (item.status || "NEW") === statusFilter);
    }

    // Apply Type Filter
    if (typeFilter === "REGISTRATION") {
      unifiedData = unifiedData.filter(item => item.isRegistered === true);
    } else if (typeFilter === "MEETINGS") {
      unifiedData = unifiedData.filter(item => item.isMeeting === true);
    } else if (typeFilter === "LEADS") {
      unifiedData = unifiedData.filter(item => !item.isRegistered);
    }

    const getLocalDateString = (dateVal) => {
      if (!dateVal) return null;
      try {
        return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(dateVal));
      } catch (e) {
        return null;
      }
    };

    const todayStr = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());

    // Extract active dates including Today and any follow-up / payment chase dates
    const activeDatesSet = new Set();
    activeDatesSet.add(todayStr); // Always ensure Today is available as a tab

    unifiedData.forEach(item => {
      const createdStr = getLocalDateString(item.createdAt);
      if (createdStr) activeDatesSet.add(createdStr);

      const callbackStr = getLocalDateString(item.callbackDate);
      if (callbackStr) activeDatesSet.add(callbackStr);

      const chaseStr = getLocalDateString(item.chaseDate);
      if (chaseStr) activeDatesSet.add(chaseStr);
    });

    const activeDates = Array.from(activeDatesSet).sort((a, b) => new Date(b) - new Date(a));

    const totalUnfiltered = unifiedData.length;

    // Apply Date Filter: match if created today, OR normal callback today, OR payment chase today
    if (dateFilter !== "ALL") {
      unifiedData = unifiedData.filter(item => {
        const createdMatch = getLocalDateString(item.createdAt) === dateFilter;
        const callbackMatch = getLocalDateString(item.callbackDate) === dateFilter;
        const chaseMatch = getLocalDateString(item.chaseDate) === dateFilter;
        return createdMatch || callbackMatch || chaseMatch;
      });
    }

    // Sort: leads with today's action first, then latest date
    unifiedData.sort((a, b) => {
      return new Date(b.latestDate || b.createdAt) - new Date(a.latestDate || a.createdAt);
    });

    // Paginate
    const totalRecords = unifiedData.length;
    const totalPages = Math.max(1, Math.ceil(totalRecords / limit));
    const paginatedData = unifiedData.slice((page - 1) * limit, page * limit);

    return NextResponse.json(
      {
        success: true,
        data: {
          items: paginatedData,
          totalRecords,
          totalUnfiltered,
          todayStr,
          totalPages,
          currentPage: page,
          activeDates,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Admin Data Fetch Error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch data" },
      { status: 500 }
    );
  }
}
