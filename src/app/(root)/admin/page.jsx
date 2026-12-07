"use client";

import { useEffect, useState } from "react";
import { 
  Loader2, 
  Users, 
  Search, 
  CheckCircle2, 
  ChevronLeft, 
  ChevronRight, 
  CreditCard, 
  Video, 
  X, 
  Store, 
  MapPin, 
  Calendar as CalendarIcon,
  ShoppingBag,
  TrendingUp,
  MessageSquare,
  Sparkles,
  Receipt,
  Plus,
  IndianRupee
} from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import toast from "react-hot-toast";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { format } from "date-fns";
import { trackMetaEvent } from "@/lib/meta-pixel";

export default function AdminDashboard() {
  const [data, setData] = useState({ items: [], totalRecords: 0, totalPages: 1, currentPage: 1 });
  const [activeDates, setActiveDates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const todayStr = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  const [dateFilter, setDateFilter] = useState(todayStr);
  const [savingRemark, setSavingRemark] = useState(null);
  const [savingStatus, setSavingStatus] = useState(null);
  const [savingWaTag, setSavingWaTag] = useState(null);
  const [dealModalLead, setDealModalLead] = useState(null);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;

  useEffect(() => {
    fetchData();
  }, [currentPage]);

  // Debounced Search & Filters
  useEffect(() => {
    const handler = setTimeout(() => {
      if (currentPage !== 1) {
        setCurrentPage(1);
      } else {
        fetchData();
      }
    }, 400);
    return () => clearTimeout(handler);
  }, [searchTerm, statusFilter, typeFilter, dateFilter]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/admin/data?page=${currentPage}&limit=${itemsPerPage}&search=${encodeURIComponent(searchTerm)}&status=${encodeURIComponent(statusFilter)}&type=${encodeURIComponent(typeFilter)}&date=${encodeURIComponent(dateFilter)}`);
      if (res.ok) {
        const result = await res.json();
        setData(result.data);
        if (result.data.activeDates) {
          setActiveDates(result.data.activeDates);
        }
      } else {
        toast.error("Failed to fetch data");
      }
    } catch (error) {
      toast.error("Error loading dashboard");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveRemark = async (id, type, newRemark) => {
    setSavingRemark(id);
    try {
      const res = await fetch("/api/admin/remarks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, type, remarks: newRemark }),
      });

      if (res.ok) {
        toast.success("Remark saved!");
        setData((prev) => {
          const newData = { ...prev };
          const items = [...newData.items];
          const index = items.findIndex(
            (item) => (item.registrationId || item.leadId) === id
          );
          if (index !== -1) items[index].remarks = newRemark;
          newData.items = items;
          return newData;
        });
      } else {
        toast.error("Failed to save remark");
      }
    } catch (error) {
      toast.error("An error occurred");
    } finally {
      setSavingRemark(null);
    }
  };

  const handleSaveStatus = async (id, type, newStatus, callbackDate = null) => {
    setSavingStatus(id);
    try {
      const res = await fetch("/api/admin/status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, type, status: newStatus, callbackDate }),
      });

      if (res.ok) {
        toast.success("Status updated!");
        fetchData();
      } else {
        toast.error("Failed to update status");
      }
    } catch (error) {
      toast.error("An error occurred");
    } finally {
      setSavingStatus(null);
    }
  };

  const handleWaTag = async (id, type, newVal) => {
    setSavingWaTag(id);
    try {
      const res = await fetch("/api/admin/wa-tag", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, type, waMessaged: newVal }),
      });
      if (res.ok) {
        toast.success(newVal ? "Marked as WA Sent!" : "WA tag removed");
        setData((prev) => {
          const newData = { ...prev };
          const items = [...newData.items];
          const index = items.findIndex(
            (item) => (item.registrationId || item.leadId) === id
          );
          if (index !== -1) items[index].waMessaged = newVal;
          newData.items = items;
          return newData;
        });
      } else {
        toast.error("Failed to update WA tag");
      }
    } catch (error) {
      toast.error("An error occurred");
    } finally {
      setSavingWaTag(null);
    }
  };

  const paginatedData = data.items || [];
  const totalPages = data.totalPages || 1;
  const totalRecords = data.totalRecords || 0;

  if (loading && paginatedData.length === 0) {
    return (
      <div className="min-h-screen bg-zinc-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-green-600" />
          <p className="text-zinc-600 font-medium">Loading MagicScale Admin...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-[#0a0a12] pb-16">
      {/* Top Header */}
      <header className="bg-white dark:bg-[#101018] border-b border-zinc-200 dark:border-zinc-800 sticky top-0 z-30 shadow-sm">
        <div className="w-full px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 bg-green-600 rounded-md flex items-center justify-center shadow-md shadow-green-600/20">
              <TrendingUp className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-black text-zinc-900 dark:text-white tracking-tight">MagicScale Admin</h1>
              <p className="text-[11px] font-semibold text-green-600 dark:text-green-400">Restaurant Growth & Leads</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative flex items-center group">
              <Search className="absolute left-3.5 h-4 w-4 text-zinc-400 group-focus-within:text-green-600 transition-colors" />
              <input
                type="text"
                placeholder="Search restaurant, name, phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-8 py-2 bg-zinc-100 dark:bg-zinc-900 border border-transparent focus:border-green-500 rounded-md text-xs font-medium text-zinc-900 dark:text-white placeholder:text-zinc-400 outline-none transition-all w-64 sm:w-72"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  className="absolute right-2.5 p-1 rounded-md text-zinc-400 hover:text-zinc-700"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[130px] h-[36px] bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-md font-semibold text-xs text-zinc-700 dark:text-zinc-300">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent className="rounded-md shadow-xl border-zinc-200 dark:border-zinc-800 z-[100] bg-white dark:bg-zinc-900">
                <SelectItem value="ALL" className="font-semibold text-xs cursor-pointer">All Status</SelectItem>
                <SelectItem value="NEW" className="font-semibold text-xs text-blue-600 cursor-pointer">NEW</SelectItem>
                <SelectItem value="CALLBACK" className="font-semibold text-xs text-purple-600 cursor-pointer">CALLBACK</SelectItem>
                <SelectItem value="RNR" className="font-semibold text-xs text-orange-600 cursor-pointer">RNR</SelectItem>
                <SelectItem value="CONVERTED" className="font-semibold text-xs text-green-600 cursor-pointer">CONVERTED</SelectItem>
                <SelectItem value="NOT_INTERESTED" className="font-semibold text-xs text-rose-600 cursor-pointer">NOT INTERESTED</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Date Filter Tabs */}
        {activeDates.length > 0 && (
          <div className="w-full px-4 sm:px-6 lg:px-8 py-2 border-t border-zinc-100 dark:border-zinc-800/60 bg-zinc-50/80 dark:bg-zinc-900/50 backdrop-blur-sm">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 snap-x no-scrollbar">
              <button
                onClick={() => setDateFilter("ALL")}
                className={`snap-start whitespace-nowrap px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all border shrink-0 ${
                  dateFilter === "ALL" 
                    ? "bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 border-zinc-900 shadow-sm" 
                    : "bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100"
                }`}
              >
                All Dates
              </button>
              {activeDates.map((dateStr) => {
                const isToday = dateStr === todayStr;
                const dateObj = new Date(dateStr);
                const displayDate = isToday
                  ? `Today (${dateObj.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' })})`
                  : dateObj.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });

                return (
                  <button
                    key={dateStr}
                    onClick={() => setDateFilter(dateStr)}
                    className={`snap-start whitespace-nowrap px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all border shrink-0 flex items-center gap-1.5 ${
                      dateFilter === dateStr 
                        ? "bg-green-600 text-white border-green-600 shadow-md shadow-green-600/20" 
                        : isToday
                        ? "bg-green-50 dark:bg-green-950/40 text-green-700 dark:text-green-300 border-green-300 dark:border-green-800 hover:bg-green-100 font-black"
                        : "bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-green-400"
                    }`}
                  >
                    {isToday && (
                      <span className={`w-2 h-2 rounded-full ${dateFilter === dateStr ? "bg-white animate-pulse" : "bg-green-600"}`} />
                    )}
                    <span>{displayDate}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </header>

      <main className="w-full px-4 sm:px-6 lg:px-8 mt-6">
        
        {/* Navigation / Filter Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-5">
          <div>
            <h2 className="text-2xl font-black text-zinc-900 dark:text-white tracking-tight">Leads & Enquiries</h2>
            <p className="text-xs text-zinc-500 font-medium mt-0.5">Manage incoming restaurant leads, customer enquiries, and growth plan subscriptions.</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center bg-zinc-100 dark:bg-zinc-800/80 px-3 py-1.5 rounded-md border border-zinc-200 dark:border-zinc-700">
              <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                Total Leads: <strong className="text-green-600 dark:text-green-400 font-black">{totalRecords}</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Table Container */}
        <div className="bg-white dark:bg-[#101018] rounded-md shadow-sm border border-zinc-200 dark:border-zinc-800 overflow-hidden flex flex-col relative">
          {loading && paginatedData.length > 0 && (
            <div className="absolute inset-0 bg-white/50 dark:bg-black/50 backdrop-blur-[1px] z-20 flex items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-green-600" />
            </div>
          )}
          
          <div className="overflow-x-auto min-h-[480px]">
            <table className="w-full text-left text-xs text-zinc-600 dark:text-zinc-300">
              <thead className="bg-zinc-50 dark:bg-zinc-900/80 text-[11px] uppercase text-zinc-500 dark:text-zinc-400 border-b border-zinc-200 dark:border-zinc-800 font-extrabold tracking-wider">
                <tr>
                  <th className="px-4 py-3.5 w-32 whitespace-nowrap">Date / Time</th>
                  <th className="px-4 py-3.5 w-44 whitespace-nowrap">Owner & Contact</th>
                  <th className="px-4 py-3.5 w-48 whitespace-nowrap">Restaurant & City</th>
                  <th className="px-4 py-3.5 w-56 whitespace-nowrap">Requirement & Platforms</th>
                  <th className="px-4 py-3.5 w-44 whitespace-nowrap">Deal & Recv (₹)</th>
                  <th className="px-4 py-3.5 w-36 whitespace-nowrap">Lead Status</th>
                  <th className="px-4 py-3.5 min-w-[220px]">Follow-up & Remarks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/60">
                {paginatedData.map((item) => (
                  <TableRow
                    key={item.registrationId || item.leadId}
                    item={item}
                    todayStr={todayStr}
                    savingRemark={savingRemark}
                    onSaveRemark={handleSaveRemark}
                    savingStatus={savingStatus}
                    onSaveStatus={handleSaveStatus}
                    savingWaTag={savingWaTag}
                    onWaTag={handleWaTag}
                    onOpenDealModal={setDealModalLead}
                  />
                ))}
                
                {paginatedData.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="px-6 py-16 text-center">
                      <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-zinc-100 dark:bg-zinc-800 mb-3 text-zinc-400">
                        <CalendarIcon className="h-6 w-6 text-green-600" />
                      </div>
                      <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                        {dateFilter === todayStr 
                          ? "No follow-ups or leads scheduled for Today" 
                          : "No records found for this filter"}
                      </h3>
                      <p className="text-xs text-zinc-500 mt-1 max-w-sm mx-auto">
                        {dateFilter === todayStr 
                          ? "There are no incoming leads, regular callbacks, or payment chases due today yet." 
                          : "Try selecting a different date or search keyword."}
                      </p>
                      {dateFilter !== "ALL" && (
                        <button
                          type="button"
                          onClick={() => setDateFilter("ALL")}
                          className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-xs font-black shadow-sm hover:opacity-90 transition-all cursor-pointer"
                        >
                          <span>View All Dates ({data.totalUnfiltered || 0} Leads)</span>
                        </button>
                      )}
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="bg-zinc-50 dark:bg-zinc-900/60 border-t border-zinc-200 dark:border-zinc-800 px-5 py-3 flex items-center justify-between">
              <span className="text-xs text-zinc-500 font-medium">
                Showing <span className="text-zinc-900 dark:text-white font-bold">{(currentPage - 1) * itemsPerPage + 1}</span> to <span className="text-zinc-900 dark:text-white font-bold">{Math.min(currentPage * itemsPerPage, totalRecords)}</span> of <span className="text-zinc-900 dark:text-white font-bold">{totalRecords}</span> entries
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="p-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-600 hover:bg-zinc-50 disabled:opacity-40 transition-all"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                
                <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300 px-2">
                  Page {currentPage} of {totalPages}
                </span>

                <button
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="p-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-600 hover:bg-zinc-50 disabled:opacity-40 transition-all"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Deal & Payment Management Modal */}
        <DealPaymentsModal
          lead={dealModalLead}
          open={!!dealModalLead}
          onOpenChange={(val) => {
            if (!val) setDealModalLead(null);
          }}
          onSaved={() => {
            fetchData();
          }}
        />
      </main>
    </div>
  );
}

function TableRow({ item, todayStr, savingRemark, onSaveRemark, savingStatus, onSaveStatus, savingWaTag, onWaTag, onOpenDealModal }) {
  const [localRemark, setLocalRemark] = useState(item.remarks || "");
  const isChanged = localRemark !== (item.remarks || "");
  const [callbackModalOpen, setCallbackModalOpen] = useState(false);
  const [pendingCallbackStatus, setPendingCallbackStatus] = useState(
    item.status === "RNR" ? "RNR" : "CALLBACK"
  );
  const [callbackDate, setCallbackDate] = useState(item.callbackDate ? new Date(item.callbackDate) : null);
  const [callbackTime, setCallbackTime] = useState(() => {
    if (!item.callbackDate) return "11:00";
    const d = new Date(item.callbackDate);
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    return `${hh}:${mm}`;
  });

  const targetId = item.registrationId || item.leadId;
  const targetType = item.registrationId ? "registration" : "lead";

  const dateToUse = item.latestDate || item.createdAt;
  const isNew = new Date(dateToUse).getTime() > Date.now() - 24 * 60 * 60 * 1000;

  const getLocalDateString = (dateVal) => {
    if (!dateVal) return null;
    try {
      return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(dateVal));
    } catch (e) {
      return null;
    }
  };

  const isCallbackToday = item.callbackDate && getLocalDateString(item.callbackDate) === todayStr;
  const isChaseToday = item.chaseDate && getLocalDateString(item.chaseDate) === todayStr;
  const isCreatedToday = getLocalDateString(item.createdAt) === todayStr;

  const handleSaveRemarkLocal = () => {
    if (isChanged) {
      onSaveRemark(targetId, targetType, localRemark);
    }
  };

  const handleStatusChange = (val) => {
    if (val === "CALLBACK" || val === "RNR") {
      setPendingCallbackStatus(val);
      setCallbackModalOpen(true);
    } else if (val === "CONVERTED") {
      onSaveStatus(targetId, targetType, "CONVERTED");
      onOpenDealModal(item);
    } else {
      onSaveStatus(targetId, targetType, val);
    }
  };

  const handleCallbackSave = () => {
    if (!callbackDate) return toast.error("Please select a follow-up date!");
    const combined = new Date(callbackDate);
    if (callbackTime) {
      const [hours, minutes] = callbackTime.split(":").map(Number);
      if (!Number.isNaN(hours) && !Number.isNaN(minutes)) {
        combined.setHours(hours, minutes, 0, 0);
      }
    }
    onSaveStatus(targetId, targetType, pendingCallbackStatus, combined);
    setCallbackModalOpen(false);
  };

  const statusColors = {
    NEW: "bg-blue-600 text-white",
    CONTACTED: "bg-indigo-600 text-white",
    CALLBACK: "bg-purple-600 text-white",
    RNR: "bg-orange-600 text-white",
    CALL_DONE: "bg-cyan-600 text-white",
    QUALIFIED: "bg-emerald-600 text-white",
    CONVERTED: "bg-green-600 text-white",
    NOT_INTERESTED: "bg-rose-600 text-white",
  };

  const restaurantName = item.restaurantName || item.businessName || "Unnamed Restaurant";
  const waGreeting = `Hi ${item.name || "there"}, this is regarding your Zomato & Swiggy Growth session for ${restaurantName} with MagicScale!`;

  return (
    <tr className={`transition-colors ${isNew || isCallbackToday || isChaseToday ? 'bg-green-50/20 dark:bg-green-950/10 hover:bg-green-50/40' : 'hover:bg-zinc-50/80 dark:hover:bg-zinc-900/50'}`}>
      
      {/* Date & Time */}
      <td className="px-5 py-4 whitespace-nowrap">
        <div className="font-bold text-zinc-900 dark:text-white">
          {new Date(dateToUse).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
        </div>
        <div className="text-[11px] text-zinc-500 mt-0.5 font-medium">
          {new Date(dateToUse).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
        </div>

        {/* Priority Action Badges */}
        <div className="flex flex-col gap-1 mt-1.5">
          {isChaseToday && (
            <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300 text-[10px] font-black px-1.5 py-0.5 rounded w-fit">
              💰 Payment Chase Due Today
            </span>
          )}
          {isCallbackToday && (
            <span className="inline-flex items-center gap-1 bg-purple-100 text-purple-800 dark:bg-purple-950/70 dark:text-purple-300 text-[10px] font-black px-1.5 py-0.5 rounded w-fit">
              📞 Callback Due Today
            </span>
          )}
          {isCreatedToday && !isChaseToday && !isCallbackToday && (
            <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 dark:bg-green-950/60 dark:text-green-300 text-[10px] font-black px-1.5 py-0.5 rounded uppercase w-fit">
              ✨ New Lead Today
            </span>
          )}
        </div>
      </td>
      
      {/* Name & WhatsApp Contact */}
      <td className="px-5 py-4 whitespace-nowrap">
        <div className="font-extrabold text-zinc-900 dark:text-white text-sm">{item.name}</div>
        <a 
          href={`https://wa.me/91${item.phone?.replace(/\D/g, "")}?text=${encodeURIComponent(waGreeting)}`} 
          target="_blank" 
          rel="noreferrer" 
          className="text-green-600 hover:text-green-700 font-bold hover:underline mt-0.5 flex items-center gap-1 text-xs"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          {item.phone}
        </a>
        {item.email && (
          <span className="text-[11px] text-zinc-500 truncate max-w-[160px] block mt-0.5">
            {item.email}
          </span>
        )}
        
        <button
          onClick={() => onWaTag(targetId, targetType, !item.waMessaged)}
          disabled={savingWaTag === targetId}
          className={`mt-1.5 inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-md border transition-all ${
            item.waMessaged
              ? "bg-green-100 text-green-700 border-green-300 dark:bg-green-950/60 dark:text-green-300"
              : "bg-zinc-100 text-zinc-600 border-zinc-200 dark:bg-zinc-800 dark:text-zinc-400"
          }`}
        >
          {savingWaTag === targetId ? <Loader2 className="w-2.5 h-2.5 animate-spin" /> : <span>{item.waMessaged ? "✓" : "+"}</span>}
          WA Sent
        </button>
      </td>

      {/* Restaurant & Location */}
      <td className="px-5 py-4 whitespace-nowrap">
        <div className="flex items-center gap-1.5 font-bold text-zinc-900 dark:text-white">
          <Store className="w-3.5 h-3.5 text-green-600 shrink-0" />
          <span className="truncate max-w-[170px]">{restaurantName}</span>
        </div>
        {item.city && (
          <div className="flex items-center gap-1 text-[11px] text-zinc-500 mt-1">
            <MapPin className="w-3 h-3 text-zinc-400 shrink-0" />
            <span>{item.city}</span>
          </div>
        )}
        {item.dailyOrders && (
          <div className="flex items-center gap-1 text-[10px] font-semibold text-zinc-600 dark:text-zinc-400 mt-1">
            <ShoppingBag className="w-3 h-3 text-green-600 shrink-0" />
            <span>{item.dailyOrders}</span>
          </div>
        )}
      </td>

      {/* Requirement & Platforms */}
      <td className="px-5 py-4 whitespace-nowrap">
        {item.dailyOrders ? (
          <div className="flex flex-col gap-1">
            <span className="text-xs font-black text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-950/40 border border-green-200 dark:border-green-800/60 px-2 py-0.5 rounded-md w-fit">
              {item.dailyOrders}
            </span>
            <span className="text-[11px] text-zinc-500">
              Free Website Enquiry
            </span>
          </div>
        ) : item.meetingDate || item.meetingSlot ? (
          <div className="flex flex-col gap-1">
            <div className="inline-flex items-center gap-1.5 bg-green-50 dark:bg-green-950/50 border border-green-200 dark:border-green-800/60 px-2 py-1 rounded-md text-[11px] font-bold text-green-800 dark:text-green-300 w-fit">
              <Video className="w-3.5 h-3.5 text-green-600" />
              <span>Google Meet</span>
            </div>
            <div className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 mt-0.5">
              {item.meetingDate} {item.meetingSlot}
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-1">
            <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200">
              {item.planId || "General Enquiry"}
            </span>
            <span className="text-[11px] text-zinc-500">
              {item.businessActivity || "Growth Plan Enquiry"}
            </span>
          </div>
        )}
      </td>
      
      {/* Deal & Received Amount */}
      <td className="px-4 py-4 whitespace-nowrap">
        <div className="flex flex-col gap-1">
          {((item.dealValue || 0) > 0 || (item.receivedAmount || 0) > 0 || (item.totalReceived || 0) > 0) ? (
            <div className="space-y-0.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-zinc-900 dark:text-white">
                <span className="text-[10px] text-zinc-400 font-semibold uppercase">Total:</span>
                <span>₹{(item.dealValue || 0).toLocaleString('en-IN')}</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-green-600 dark:text-green-400">
                <span className="text-[10px] text-zinc-400 font-semibold uppercase">Recv:</span>
                <span>₹{((item.receivedAmount || item.totalReceived || 0)).toLocaleString('en-IN')}</span>
              </div>
              {((item.dealValue || 0) - (item.receivedAmount || item.totalReceived || 0)) > 0 ? (
                <div className="text-[10px] font-bold text-amber-600 dark:text-amber-400">
                  Pending: ₹{((item.dealValue || 0) - (item.receivedAmount || item.totalReceived || 0)).toLocaleString('en-IN')}
                </div>
              ) : (item.dealValue || 0) > 0 ? (
                <span className="inline-block px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-300 w-fit">
                  Paid in Full ✓
                </span>
              ) : null}
            </div>
          ) : (
            <span className="text-[11px] text-zinc-400 font-medium">No Deal Set</span>
          )}

          {item.chaseDate && (
            <div className="flex items-center gap-1 text-[10px] font-bold text-blue-600 dark:text-blue-400 mt-0.5">
              <CalendarIcon className="w-3 h-3 shrink-0" />
              <span>Chase: {new Date(item.chaseDate).toLocaleDateString(undefined, { month: "short", day: "numeric" })}</span>
            </div>
          )}

          <button
            type="button"
            onClick={() => onOpenDealModal(item)}
            className="mt-1 px-2.5 py-1 bg-green-50 hover:bg-green-100 dark:bg-green-950/50 dark:hover:bg-green-900/60 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-300 rounded-md text-[11px] font-black tracking-wide flex items-center justify-center gap-1.5 transition-all cursor-pointer active:scale-95 shadow-xs"
          >
            <IndianRupee className="w-3.5 h-3.5 shrink-0" />
            <span>Update Amount / Chase</span>
          </button>
        </div>
      </td>

      {/* Status Selector */}
      <td className="px-5 py-4 whitespace-nowrap">
        <div className="flex flex-col gap-1.5">
          <Select 
            value={item.status || "NEW"} 
            onValueChange={handleStatusChange}
            disabled={savingStatus === targetId}
          >
            <SelectTrigger className={`w-[130px] h-8 rounded-md border-0 text-[11px] font-extrabold uppercase shadow-sm ${statusColors[item.status || "NEW"]}`}>
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent className="rounded-md shadow-xl border-zinc-200 dark:border-zinc-800 z-[100] bg-white dark:bg-zinc-900">
              <SelectItem value="NEW" className="font-semibold text-xs text-blue-600 cursor-pointer">NEW</SelectItem>
              <SelectItem value="CALLBACK" className="font-semibold text-xs text-purple-600 cursor-pointer">CALLBACK</SelectItem>
              <SelectItem value="RNR" className="font-semibold text-xs text-orange-600 cursor-pointer">RNR</SelectItem>
              <SelectItem value="CONVERTED" className="font-semibold text-xs text-green-600 cursor-pointer">CONVERTED</SelectItem>
              <SelectItem value="NOT_INTERESTED" className="font-semibold text-xs text-rose-600 cursor-pointer">NOT INTERESTED</SelectItem>
            </SelectContent>
          </Select>
          
          {(item.status === "CALLBACK" || item.status === "RNR") && (
            <button 
              onClick={() => {
                setPendingCallbackStatus(item.status);
                setCallbackModalOpen(true);
              }}
              className={`text-[10px] font-bold px-2 py-0.5 rounded-md border flex items-center gap-1 w-fit ${
                item.status === "RNR"
                  ? "text-orange-700 bg-orange-50 hover:bg-orange-100 border-orange-200"
                  : "text-purple-700 bg-purple-50 hover:bg-purple-100 border-purple-200"
              }`}
            >
              <CalendarIcon className="w-3 h-3" />
              {item.callbackDate
                ? `${new Date(item.callbackDate).toLocaleDateString(undefined, { month: "short", day: "numeric" })}, ${new Date(item.callbackDate).toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" })}`
                : "Set Date & Time"}
            </button>
          )}
        </div>
      </td>

      {/* Remarks */}
      <td className="px-5 py-4">
        <div className="relative group">
          <textarea
            value={localRemark}
            onChange={(e) => setLocalRemark(e.target.value)}
            placeholder="Add follow-up remark..."
            className="w-full border border-zinc-200 dark:border-zinc-800 rounded-md px-2.5 py-1.5 text-xs text-zinc-800 dark:text-zinc-200 bg-zinc-50 dark:bg-zinc-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 resize-none min-h-[46px]"
          />
          {isChanged && (
            <button
              onClick={handleSaveRemarkLocal}
              disabled={savingRemark === targetId}
              className="absolute bottom-2 right-2 bg-green-600 text-white p-1.5 rounded-md shadow-md hover:bg-green-700 transition-all disabled:opacity-50"
              title="Save Remark"
            >
              {savingRemark === targetId ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <CheckCircle2 className="h-3.5 w-3.5" />}
            </button>
          )}
        </div>
        
        {/* Callback Date Dialog */}
        <Dialog open={callbackModalOpen} onOpenChange={setCallbackModalOpen}>
          <DialogContent className="sm:max-w-[400px] bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl rounded-md z-[200]">
            <DialogHeader className="border-b border-zinc-100 dark:border-zinc-800 pb-3">
              <DialogTitle className="text-lg font-bold text-zinc-900 dark:text-white">
                {pendingCallbackStatus === "RNR" ? "RNR — Set Callback Date & Time" : "Set Follow-up Callback"}
              </DialogTitle>
              <DialogDescription className="text-xs text-zinc-500 mt-1">
                Select callback date and time for <strong className="text-zinc-900 dark:text-white">{item.name}</strong> ({restaurantName}).
              </DialogDescription>
            </DialogHeader>
            <div className="flex flex-col gap-3 py-4">
              <Popover>
                <PopoverTrigger asChild>
                  <button
                    className="w-full text-left font-semibold flex items-center gap-3 border border-zinc-200 dark:border-zinc-800 hover:border-green-500 px-3.5 py-2.5 rounded-md text-xs text-zinc-800 dark:text-zinc-200 bg-zinc-50 dark:bg-zinc-900"
                  >
                    <CalendarIcon className="h-4 w-4 text-green-600" />
                    {callbackDate ? format(callbackDate, "PPP") : <span>Select a date from calendar</span>}
                  </button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-2 z-[250] bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl rounded-md" align="center">
                  <Calendar
                    mode="single"
                    selected={callbackDate}
                    onSelect={setCallbackDate}
                    disabled={(date) => {
                      const today = new Date();
                      today.setHours(0, 0, 0, 0);
                      return date < today;
                    }}
                    initialFocus
                    className="bg-white dark:bg-zinc-900"
                  />
                </PopoverContent>
              </Popover>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                  Callback Time
                </label>
                <input
                  type="time"
                  value={callbackTime}
                  onChange={(e) => setCallbackTime(e.target.value)}
                  className="w-full border border-zinc-200 dark:border-zinc-800 hover:border-green-500 focus:border-green-500 px-3.5 py-2 rounded-md text-xs font-semibold text-zinc-800 dark:text-zinc-200 bg-zinc-50 dark:bg-zinc-900 outline-none"
                />
              </div>
            </div>
            <DialogFooter className="border-t border-zinc-100 dark:border-zinc-800 pt-3">
              <button
                onClick={handleCallbackSave}
                className="bg-green-600 text-white px-5 py-2 rounded-md text-xs font-bold hover:bg-green-700 w-full transition-all"
              >
                Confirm Date &amp; Time
              </button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </td>
    </tr>
  );
}

function DealPaymentsModal({ lead, open, onOpenChange, onSaved }) {
  const [totalAmount, setTotalAmount] = useState("");
  const [receivedAmount, setReceivedAmount] = useState("");
  const [chaseDate, setChaseDate] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (lead) {
      setTotalAmount(lead.dealValue !== undefined && lead.dealValue > 0 ? lead.dealValue : "");
      const currentRecv = (Number(lead.receivedAmount) || 0) > 0 
        ? lead.receivedAmount 
        : (lead.totalReceived && lead.totalReceived > 0 ? lead.totalReceived : "");
      setReceivedAmount(currentRecv);

      let initChase = "";
      if (lead.chaseDate) {
        initChase = new Date(lead.chaseDate).toISOString().split("T")[0];
      }
      setChaseDate(initChase);
    }
  }, [lead]);

  if (!lead) return null;

  const targetId = lead.leadId || lead._id;
  const restaurantName = lead.restaurantName || lead.businessName || "Unnamed Restaurant";

  // Auto-calculated pending balance
  const numTotal = Math.max(0, Number(totalAmount) || 0);
  const numReceived = Math.max(0, Number(receivedAmount) || 0);
  const pendingBalance = Math.max(0, numTotal - numReceived);

  const handleSetPresetDate = (daysAhead) => {
    const d = new Date();
    d.setDate(d.getDate() + daysAhead);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    setChaseDate(`${yyyy}-${mm}-${dd}`);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/deal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leadId: targetId,
          registrationId: lead.registrationId,
          phone: lead.phone,
          dealValue: numTotal,
          receivedAmount: numReceived,
          chaseDate: chaseDate || null,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        if (data.purchaseCapiResult?.eventId && data.purchaseCapiResult?.value > 0) {
          trackMetaEvent(
            "Purchase",
            {
              value: data.purchaseCapiResult.value,
              currency: "INR",
              order_id: data.purchaseCapiResult.eventId,
              content_name: lead.dailyOrders || restaurantName,
              content_category: lead.planId || "crm_conversion",
              content_ids: [lead.planId || "crm-deal"],
              content_type: "product",
            },
            {
              eventId: data.purchaseCapiResult.eventId,
              sendCapi: false,
            }
          );
        }
        const capiMsg = data.purchaseCapiResult
          ? data.purchaseCapiResult.success
            ? ` • Meta Purchase ₹${data.purchaseCapiResult.value?.toLocaleString("en-IN")} INR sent ✓`
            : ` • Meta CAPI failed: ${data.purchaseCapiResult.error?.message || "check token"}`
          : "";
        toast.success(
          `Updated! Total: ₹${numTotal.toLocaleString("en-IN")}, Recv: ₹${numReceived.toLocaleString("en-IN")}${capiMsg}`
        );
        onSaved();
        onOpenChange(false);
      } else {
        toast.error(data.message || "Failed to save");
      }
    } catch (err) {
      toast.error("Error saving deal & payment details");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[460px] w-[95vw] p-0 overflow-hidden bg-white dark:bg-[#0e0e18] border border-zinc-200 dark:border-zinc-800 shadow-2xl rounded-2xl z-[200]">
        {/* Header */}
        <div className="p-5 pb-4 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-green-600 text-white flex items-center justify-center shadow-md shadow-green-600/20 shrink-0">
              <IndianRupee className="w-5 h-5" />
            </div>
            <div>
              <DialogTitle className="text-base font-black text-zinc-900 dark:text-white">
                Deal &amp; Payment Ledger
              </DialogTitle>
              <DialogDescription className="text-xs text-zinc-500 font-medium">
                {lead.name} • <strong className="text-zinc-800 dark:text-zinc-200">{restaurantName}</strong> ({lead.phone})
              </DialogDescription>
            </div>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSave} className="p-5 sm:p-6 space-y-4">
          {/* Total Amount & Received Amount */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                Total Deal Amount (₹)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-xs text-zinc-400 font-bold">₹</span>
                <input
                  type="number"
                  min="0"
                  placeholder="e.g. 50000"
                  value={totalAmount}
                  onChange={(e) => setTotalAmount(e.target.value)}
                  className="w-full h-10 pl-7 pr-3 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm font-bold text-zinc-900 dark:text-white outline-none focus:border-green-500 transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                Amount Received (₹)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-xs text-green-600 font-black">₹</span>
                <input
                  type="number"
                  min="0"
                  placeholder="e.g. 20000"
                  value={receivedAmount}
                  onChange={(e) => setReceivedAmount(e.target.value)}
                  className="w-full h-10 pl-7 pr-3 rounded-lg border border-green-300 dark:border-green-800 bg-white dark:bg-zinc-900 text-sm font-black text-green-700 dark:text-green-400 outline-none focus:border-green-600 transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Auto-Calculated Pending Balance */}
          <div className={`p-3.5 rounded-xl border flex items-center justify-between transition-all ${
            numTotal > 0 && pendingBalance === 0
              ? "bg-green-50 dark:bg-green-950/40 border-green-200 dark:border-green-800/80 shadow-xs"
              : pendingBalance > 0
              ? "bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800/60"
              : "bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800"
          }`}>
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wide text-zinc-500 block">
                Pending Balance (Auto)
              </span>
              <span className="text-[10px] text-zinc-400 font-medium">
                {numTotal > 0 && pendingBalance === 0 
                  ? "Fully Collected" 
                  : numTotal > 0 
                  ? `₹${numTotal.toLocaleString("en-IN")} − ₹${numReceived.toLocaleString("en-IN")}` 
                  : "Enter deal amount"}
              </span>
            </div>
            <div className="text-right">
              <span className={`text-lg font-black ${
                numTotal > 0 && pendingBalance === 0
                  ? "text-green-700 dark:text-green-400"
                  : pendingBalance > 0
                  ? "text-amber-700 dark:text-amber-400"
                  : "text-zinc-700 dark:text-zinc-300"
              }`}>
                ₹{pendingBalance.toLocaleString("en-IN")}
              </span>
              {numTotal > 0 && pendingBalance === 0 && (
                <span className="block text-[10px] font-black text-green-600 dark:text-green-400">
                  Paid in Full ✓
                </span>
              )}
            </div>
          </div>

          {/* Chase Date Section */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
                <CalendarIcon className="w-3.5 h-3.5 text-green-600" />
                <span>Chase Date (Follow-up)</span>
              </label>
              <span className="text-[10px] font-semibold text-zinc-400">Past dates disabled</span>
            </div>

            {/* Interactive Popover with Calendar (No Past Dates) */}
            <Popover>
              <PopoverTrigger asChild>
                <button
                  type="button"
                  className="w-full h-11 px-3.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 hover:bg-white dark:hover:bg-zinc-900/80 hover:border-green-500 transition-all text-left flex items-center justify-between group cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <CalendarIcon className="w-4 h-4 text-green-600 shrink-0" />
                    {chaseDate ? (
                      <span className="text-xs font-bold text-zinc-900 dark:text-white">
                        {format(new Date(chaseDate), "EEEE, dd MMM yyyy")}
                      </span>
                    ) : (
                      <span className="text-xs font-medium text-zinc-400">
                        Pick a follow-up date...
                      </span>
                    )}
                  </div>
                  {chaseDate && (
                    <span
                      onClick={(e) => {
                        e.stopPropagation();
                        setChaseDate("");
                      }}
                      className="text-[10px] font-bold text-zinc-400 hover:text-rose-600 px-1.5 py-0.5 rounded hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors"
                      title="Clear chase date"
                    >
                      Clear
                    </span>
                  )}
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-2 z-[300] bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-2xl rounded-xl" align="start">
                <Calendar
                  mode="single"
                  selected={chaseDate ? new Date(chaseDate) : undefined}
                  onSelect={(d) => {
                    if (d) {
                      const yyyy = d.getFullYear();
                      const mm = String(d.getMonth() + 1).padStart(2, '0');
                      const dd = String(d.getDate()).padStart(2, '0');
                      setChaseDate(`${yyyy}-${mm}-${dd}`);
                    }
                  }}
                  disabled={(date) => {
                    const today = new Date();
                    today.setHours(0, 0, 0, 0);
                    return date < today;
                  }}
                  initialFocus
                  className="rounded-lg"
                />
              </PopoverContent>
            </Popover>

            {/* Quick Chase Presets */}
            <div className="flex items-center gap-2 pt-0.5">
              <span className="text-[10px] text-zinc-400 font-semibold uppercase">Quick:</span>
              <button
                type="button"
                onClick={() => handleSetPresetDate(1)}
                className="px-2.5 py-1 rounded-md text-[10px] font-bold bg-zinc-100 hover:bg-green-100 hover:text-green-800 dark:bg-zinc-800 dark:hover:bg-green-950/60 dark:hover:text-green-300 text-zinc-600 dark:text-zinc-300 transition-all cursor-pointer active:scale-95"
              >
                Tomorrow
              </button>
              <button
                type="button"
                onClick={() => handleSetPresetDate(3)}
                className="px-2.5 py-1 rounded-md text-[10px] font-bold bg-zinc-100 hover:bg-green-100 hover:text-green-800 dark:bg-zinc-800 dark:hover:bg-green-950/60 dark:hover:text-green-300 text-zinc-600 dark:text-zinc-300 transition-all cursor-pointer active:scale-95"
              >
                In 3 Days
              </button>
              <button
                type="button"
                onClick={() => handleSetPresetDate(7)}
                className="px-2.5 py-1 rounded-md text-[10px] font-bold bg-zinc-100 hover:bg-green-100 hover:text-green-800 dark:bg-zinc-800 dark:hover:bg-green-950/60 dark:hover:text-green-300 text-zinc-600 dark:text-zinc-300 transition-all cursor-pointer active:scale-95"
              >
                In 1 Week
              </button>
            </div>
          </div>

          {/* Action Button */}
          <button
            type="submit"
            disabled={saving}
            className="w-full h-11 bg-green-600 hover:bg-green-700 text-white text-xs font-black uppercase tracking-wider rounded-xl shadow-md shadow-green-600/25 transition-all active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 mt-2"
          >
            {saving ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Save Deal &amp; Payment</span>
              </>
            )}
          </button>
          <p className="text-[10px] text-zinc-400 text-center font-medium">
            🔒 Meta only receives actual received amount (<strong className="text-zinc-600 dark:text-zinc-300">Purchase</strong>) to optimize real sales. Deal value is strictly internal.
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
}
