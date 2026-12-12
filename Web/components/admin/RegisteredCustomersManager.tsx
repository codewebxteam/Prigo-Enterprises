"use client";

import React, { useState } from "react";
import {
  Search,
  Plus,
  Download,
  Phone,
  Edit3,
  Trash2,
  Eye,
  X,
  MapPin,
  ShieldCheck,
  FileText,
  StickyNote,
} from "lucide-react";
import {
  RegisteredCustomer,
  CrmVertical,
  AmcStatus,
  WorkStatus,
  NoteEntry,
  createNoteEntry,
  formatNoteTimestamp,
} from "@/lib/adminStore";
import NotesTimelineModal from "./NotesTimelineModal";
import { downloadClientsPdfReport } from "@/lib/adminPdfReports";

const WORK_STATUSES: WorkStatus[] = [
  "Work Started",
  "Ongoing",
  "Completed",
  "Paused",
];

const WORK_STATUS_COLORS: Record<WorkStatus, string> = {
  "Work Started": "bg-sky-50 text-sky-700 border-sky-200",
  Ongoing: "bg-amber-50 text-amber-800 border-amber-200",
  Completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Paused: "bg-red-50 text-red-700 border-red-200",
};

interface RegisteredCustomersManagerProps {
  customers: RegisteredCustomer[];
  onSaveCustomers: (updated: RegisteredCustomer[]) => void;
}

const emptyCustomer = (count: number): RegisteredCustomer => ({
  id: `cust-${Date.now().toString().slice(-6)}`,
  customerId: `MKJ-CUST-${1001 + count}`,
  name: "",
  phone: "",
  email: "",
  address: "",
  vertical: "Solar",
  registeredProduct: "",
  quotationRef: `MKJ-REF-${new Date().getFullYear()}-${Math.floor(
    1000 + Math.random() * 9000
  )}`,
  totalAmount: 0,
  registrationDate: new Date().toISOString().split("T")[0],
  amcStatus: "Active",
  workStatus: "Work Started",
  warrantyExpiry: new Date(
    new Date().setFullYear(new Date().getFullYear() + 1)
  )
    .toISOString()
    .split("T")[0],
  notes: "",
  noteLogs: [],
});

export default function RegisteredCustomersManager({
  customers,
  onSaveCustomers,
}: RegisteredCustomersManagerProps) {
  const [search, setSearch] = useState("");
  const [verticalFilter, setVerticalFilter] = useState<CrmVertical | "all">("all");
  const [workStatusFilter, setWorkStatusFilter] = useState<WorkStatus | "all">("all");
  const [amcFilter, setAmcFilter] = useState<AmcStatus | "all">("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [viewCustomer, setViewCustomer] = useState<RegisteredCustomer | null>(
    null
  );
  const [notesCustomerId, setNotesCustomerId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<RegisteredCustomer>(
    emptyCustomer(customers.length)
  );

  const filtered = customers.filter((c) => {
    const matchesVertical =
      verticalFilter === "all" || c.vertical === verticalFilter;
    const matchesAmc = amcFilter === "all" || c.amcStatus === amcFilter;
    const currentWork = c.workStatus || "Work Started";
    const matchesWork =
      workStatusFilter === "all" || currentWork === workStatusFilter;
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.phone.includes(q) ||
      c.customerId.toLowerCase().includes(q) ||
      c.address.toLowerCase().includes(q) ||
      c.registeredProduct.toLowerCase().includes(q);
    return matchesVertical && matchesAmc && matchesWork && matchesSearch;
  });

  const openCreateModal = () => {
    setEditingId(null);
    setForm(emptyCustomer(customers.length));
    setModalOpen(true);
  };

  const openEditModal = (cust: RegisteredCustomer) => {
    setEditingId(cust.id);
    setForm({ ...cust });
    setModalOpen(true);
  };

  const handleDelete = (id: string) => {
    onSaveCustomers(customers.filter((c) => c.id !== id));
  };

  const handleWorkStatusChange = (id: string, status: WorkStatus) => {
    onSaveCustomers(
      customers.map((c) => (c.id === id ? { ...c, workStatus: status } : c))
    );
  };

  const handleAddNote = (customerId: string, entry: NoteEntry) => {
    onSaveCustomers(
      customers.map((c) => {
        if (c.id !== customerId) return c;
        const existingLogs: NoteEntry[] =
          c.noteLogs && c.noteLogs.length > 0
            ? c.noteLogs
            : c.notes?.trim()
            ? [{ id: "legacy", text: c.notes.trim(), createdAt: c.registrationDate }]
            : [];
        return {
          ...c,
          notes: entry.text,
          noteLogs: [entry, ...existingLogs],
        };
      })
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload: RegisteredCustomer = {
      ...form,
      workStatus: form.workStatus || "Work Started",
      noteLogs:
        form.noteLogs && form.noteLogs.length > 0
          ? form.noteLogs
          : form.notes?.trim()
          ? [createNoteEntry(form.notes.trim())]
          : [],
    };
    if (editingId) {
      onSaveCustomers(customers.map((c) => (c.id === editingId ? payload : c)));
    } else {
      onSaveCustomers([payload, ...customers]);
    }
    setModalOpen(false);
  };

  const activeNotesCustomer =
    customers.find((c) => c.id === notesCustomerId) || null;

  const handleExportCsv = () => {
    const headers = [
      "Customer ID",
      "Name",
      "Phone",
      "Email",
      "Address",
      "Vertical",
      "Registered Product",
      "Quotation Ref",
      "Amount (INR)",
      "Registration Date",
      "AMC Status",
      "Warranty Expiry",
    ];
    const rows = filtered.map((c) => [
      c.customerId,
      `"${c.name.replace(/"/g, '""')}"`,
      c.phone,
      c.email || "",
      `"${c.address.replace(/"/g, '""')}"`,
      c.vertical,
      `"${c.registeredProduct.replace(/"/g, '""')}"`,
      c.quotationRef,
      c.totalAmount,
      c.registrationDate,
      c.amcStatus,
      c.warrantyExpiry,
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `MK_Jantabazar_Registered_Customers_${
      new Date().toISOString().split("T")[0]
    }.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Customers Category Sub-Tabs (1. Solar, 2. RO, 3. Hybrid electric) */}
      <div className="flex flex-wrap items-center gap-2 bg-white p-2 rounded-2xl border border-gray-200 shadow-xs">
        {[
          { id: "all", label: `All Clients (${customers.length})` },
          {
            id: "Solar",
            label: `1. Solar (${customers.filter((c) => c.vertical === "Solar").length})`,
          },
          {
            id: "RO & Water",
            label: `2. RO (${customers.filter((c) => c.vertical === "RO & Water").length})`,
          },
          {
            id: "Hybrid electric",
            label: `3. Hybrid electric (${
              customers.filter(
                (c) => c.vertical === "Hybrid electric" || c.vertical === "Electrical"
              ).length
            })`,
          },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setVerticalFilter(tab.id as CrmVertical | "all")}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
              verticalFilter === tab.id
                ? "bg-[#0c2340] text-white shadow-sm"
                : "text-gray-600 hover:bg-slate-100"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Filter & Action Bar */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-200 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row gap-3 flex-1 flex-wrap">
          <div className="relative flex-1 min-w-[220px] max-w-sm">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search ID, name, phone, city..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#005ea6]"
            />
          </div>

          <select
            value={verticalFilter}
            onChange={(e) =>
              setVerticalFilter(e.target.value as CrmVertical | "all")
            }
            className="px-3 py-2.5 text-xs font-bold bg-slate-50 border border-gray-200 rounded-xl text-gray-700"
          >
            <option value="all">All Verticals</option>
            <option value="Solar">Solar</option>
            <option value="RO & Water">RO &amp; Water</option>
            <option value="Hybrid electric">Hybrid electric</option>
            <option value="Electrical">Electrical</option>
            <option value="AMC / Service">AMC / Service</option>
          </select>

          <select
            value={workStatusFilter}
            onChange={(e) =>
              setWorkStatusFilter(e.target.value as WorkStatus | "all")
            }
            className="px-3 py-2.5 text-xs font-bold bg-slate-50 border border-gray-200 rounded-xl text-gray-700"
          >
            <option value="all">All Work Status</option>
            {WORK_STATUSES.map((ws) => (
              <option key={ws} value={ws}>
                {ws}
              </option>
            ))}
          </select>

          <select
            value={amcFilter}
            onChange={(e) =>
              setAmcFilter(e.target.value as AmcStatus | "all")
            }
            className="px-3 py-2.5 text-xs font-bold bg-slate-50 border border-gray-200 rounded-xl text-gray-700"
          >
            <option value="all">All AMC Status</option>
            <option value="Active">AMC Active</option>
            <option value="Due">AMC Due</option>
            <option value="None">No AMC / Prospect</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 text-xs font-bold cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={() => downloadClientsPdfReport(filtered)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#0c2340] text-white text-xs font-bold cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export PDF</span>
          </button>

          <button
            onClick={openCreateModal}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#F47721] to-[#e06616] text-white text-xs sm:text-sm font-black shadow-md cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Client</span>
          </button>
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-gray-200 text-[11px] font-black text-gray-500 uppercase tracking-wider">
                <th className="py-3.5 px-4">Client ID &amp; Name</th>
                <th className="py-3.5 px-4">Contact &amp; Address</th>
                <th className="py-3.5 px-4">Project / Latest Note</th>
                <th className="py-3.5 px-4">Amount</th>
                <th className="py-3.5 px-4">Work Status</th>
                <th className="py-3.5 px-4">AMC / Warranty</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs sm:text-sm">
              {filtered.map((cust) => (
                <tr
                  key={cust.id}
                  className="hover:bg-blue-50/30 transition-colors"
                >
                  <td className="py-3.5 px-4">
                    <span className="inline-block text-[10px] font-black text-[#005ea6] bg-blue-50 px-2 py-0.5 rounded-md mb-1">
                      {cust.customerId}
                    </span>
                    <div className="font-black text-[#0c2340]">{cust.name}</div>
                    <div className="text-[11px] text-gray-400">
                      Reg: {cust.registrationDate}
                    </div>
                  </td>

                  <td className="py-3.5 px-4">
                    <div className="font-bold text-gray-800">{cust.phone}</div>
                    {cust.email && (
                      <div className="text-[11px] text-gray-500">
                        {cust.email}
                      </div>
                    )}
                    <div className="text-[11px] text-gray-400 flex items-center gap-1 mt-0.5 max-w-xs">
                      <MapPin className="w-3 h-3 flex-shrink-0" />
                      <span className="truncate">{cust.address}</span>
                    </div>
                  </td>

                  <td className="py-3.5 px-4">
                    <span className="inline-block px-2 py-0.5 rounded-md bg-slate-100 text-gray-700 text-[10px] font-black uppercase mb-1">
                      {cust.vertical}
                    </span>
                    <div className="text-xs font-bold text-gray-800 max-w-xs">
                      {cust.registeredProduct}
                    </div>
                    <div className="text-[11px] text-gray-400 flex items-center gap-1">
                      <FileText className="w-3 h-3" />
                      <span>{cust.quotationRef}</span>
                    </div>
                    {cust.noteLogs && cust.noteLogs.length > 0 ? (
                      <div className="text-[11px] text-gray-500 mt-1 max-w-xs">
                        <span className="line-clamp-1">{cust.noteLogs[0].text}</span>
                        <span className="text-[10px] text-[#005ea6] font-bold">
                          {formatNoteTimestamp(cust.noteLogs[0].createdAt)}
                        </span>
                      </div>
                    ) : (
                      cust.notes && (
                        <div className="text-[11px] text-gray-400 line-clamp-1 max-w-xs mt-1">
                          {cust.notes}
                        </div>
                      )
                    )}
                  </td>

                  <td className="py-3.5 px-4 font-black text-[#0c2340]">
                    ₹{cust.totalAmount.toLocaleString("en-IN")}
                  </td>

                  <td className="py-3.5 px-4">
                    <select
                      value={cust.workStatus || "Work Started"}
                      onChange={(e) =>
                        handleWorkStatusChange(cust.id, e.target.value as WorkStatus)
                      }
                      className={`text-xs font-black px-2.5 py-1.5 rounded-lg border cursor-pointer focus:outline-none ${
                        WORK_STATUS_COLORS[cust.workStatus || "Work Started"]
                      }`}
                    >
                      {WORK_STATUSES.map((ws) => (
                        <option key={ws} value={ws}>
                          {ws}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td className="py-3.5 px-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                        cust.amcStatus === "Active"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : cust.amcStatus === "Due"
                          ? "bg-amber-50 text-amber-800 border border-amber-200"
                          : "bg-gray-100 text-gray-600 border border-gray-200"
                      }`}
                    >
                      <ShieldCheck className="w-3 h-3" />
                      <span>{cust.amcStatus}</span>
                    </span>
                    <div className="text-[10px] text-gray-400 mt-1">
                      Warranty: {cust.warrantyExpiry}
                    </div>
                  </td>

                  <td className="py-3.5 px-4">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => setViewCustomer(cust)}
                        className="p-2 rounded-lg bg-slate-100 text-gray-700 hover:bg-slate-200 cursor-pointer"
                        title="View Full Profile"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <a
                        href={`tel:+91${cust.phone.replace(/\D/g, "")}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-50 text-[#005ea6] hover:bg-blue-100 text-xs font-bold"
                        title="Call Client"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>Call</span>
                      </a>
                      <button
                        onClick={() => setNotesCustomerId(cust.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-50 text-amber-800 hover:bg-amber-100 text-xs font-bold cursor-pointer"
                        title="Add / View Client Notes"
                      >
                        <StickyNote className="w-3.5 h-3.5" />
                        <span>
                          Notes ({cust.noteLogs?.length || (cust.notes?.trim() ? 1 : 0)})
                        </span>
                      </button>
                      <button
                        onClick={() => openEditModal(cust)}
                        className="p-2 rounded-lg bg-blue-50 text-[#005ea6] hover:bg-blue-100 cursor-pointer"
                        title="Edit Customer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(cust.id)}
                        className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 cursor-pointer"
                        title="Delete Customer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="p-10 text-center text-xs text-gray-500 font-medium">
            No registered customers found matching your filters.
          </div>
        )}
      </div>

      {/* VIEW CUSTOMER PROFILE MODAL */}
      {viewCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-gray-200">
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-[#005ea6] bg-blue-50 px-2.5 py-1 rounded-full">
                  {viewCustomer.customerId}
                </span>
                <h3 className="text-xl font-black text-[#0c2340] mt-2">
                  {viewCustomer.name}
                </h3>
              </div>
              <button
                onClick={() => setViewCustomer(null)}
                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs sm:text-sm bg-slate-50 rounded-2xl p-4 border border-gray-100">
              <div className="flex justify-between">
                <span className="text-gray-500 font-semibold">Phone:</span>
                <span className="font-black text-[#0c2340]">
                  {viewCustomer.phone}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 font-semibold">Email:</span>
                <span className="font-bold text-gray-800">
                  {viewCustomer.email || "—"}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-gray-500 font-semibold">Address:</span>
                <span className="font-bold text-gray-800 text-right">
                  {viewCustomer.address}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 font-semibold">Vertical:</span>
                <span className="font-black text-[#005ea6]">
                  {viewCustomer.vertical}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-gray-500 font-semibold">Product:</span>
                <span className="font-black text-[#0c2340] text-right">
                  {viewCustomer.registeredProduct}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 font-semibold">
                  Quotation Ref:
                </span>
                <span className="font-bold text-gray-800">
                  {viewCustomer.quotationRef}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 font-semibold">Total Value:</span>
                <span className="font-black text-emerald-700">
                  ₹{viewCustomer.totalAmount.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 font-semibold">
                  AMC / Warranty:
                </span>
                <span className="font-bold text-gray-800">
                  {viewCustomer.amcStatus} (Exp: {viewCustomer.warrantyExpiry})
                </span>
              </div>
              {viewCustomer.notes && (
                <div className="pt-2 border-t border-gray-200">
                  <span className="text-gray-500 font-semibold block mb-1">
                    Notes:
                  </span>
                  <p className="text-gray-700 font-medium">
                    {viewCustomer.notes}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ADD / EDIT CUSTOMER MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-lg font-black text-[#0c2340]">
                {editingId
                  ? "Update Registered Customer"
                  : "Register New Customer"}
              </h3>
              <button
                onClick={() => setModalOpen(false)}
                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Customer ID
                  </label>
                  <input
                    type="text"
                    required
                    value={form.customerId}
                    onChange={(e) =>
                      setForm({ ...form, customerId: e.target.value })
                    }
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={form.email || ""}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Address / City *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.address}
                    onChange={(e) =>
                      setForm({ ...form, address: e.target.value })
                    }
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Vertical
                  </label>
                  <select
                    value={form.vertical}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        vertical: e.target.value as CrmVertical,
                      })
                    }
                    className="w-full text-xs sm:text-sm font-bold bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                  >
                    <option value="Solar">Solar</option>
                    <option value="RO & Water">RO &amp; Water</option>
                    <option value="Electrical">Electrical</option>
                    <option value="AMC / Service">AMC / Service</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    AMC Status
                  </label>
                  <select
                    value={form.amcStatus}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        amcStatus: e.target.value as AmcStatus,
                      })
                    }
                    className="w-full text-xs sm:text-sm font-bold bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                  >
                    <option value="Active">Active</option>
                    <option value="Due">Due</option>
                    <option value="None">None</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Registered Product / System *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.registeredProduct}
                    onChange={(e) =>
                      setForm({ ...form, registeredProduct: e.target.value })
                    }
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Quotation / Invoice Ref
                  </label>
                  <input
                    type="text"
                    value={form.quotationRef}
                    onChange={(e) =>
                      setForm({ ...form, quotationRef: e.target.value })
                    }
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Total Amount (₹)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={form.totalAmount}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        totalAmount: Number(e.target.value) || 0,
                      })
                    }
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Registration Date
                  </label>
                  <input
                    type="date"
                    value={form.registrationDate}
                    onChange={(e) =>
                      setForm({ ...form, registrationDate: e.target.value })
                    }
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Work Status
                  </label>
                  <select
                    value={form.workStatus || "Work Started"}
                    onChange={(e) =>
                      setForm({ ...form, workStatus: e.target.value as WorkStatus })
                    }
                    className="w-full text-xs sm:text-sm font-bold bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                  >
                    {WORK_STATUSES.map((ws) => (
                      <option key={ws} value={ws}>
                        {ws}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Warranty Expiry
                  </label>
                  <input
                    type="date"
                    value={form.warrantyExpiry}
                    onChange={(e) =>
                      setForm({ ...form, warrantyExpiry: e.target.value })
                    }
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Notes
                  </label>
                  <textarea
                    rows={2}
                    value={form.notes || ""}
                    onChange={(e) =>
                      setForm({ ...form, notes: e.target.value })
                    }
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-2.5 resize-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-gray-200 text-xs font-bold text-gray-600 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#005ea6] text-white text-xs font-black cursor-pointer"
                >
                  {editingId ? "Update Customer" : "Save Customer"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <NotesTimelineModal
        isOpen={Boolean(activeNotesCustomer)}
        title={activeNotesCustomer?.name || ""}
        subtitle={
          activeNotesCustomer
            ? `${activeNotesCustomer.customerId} • ${activeNotesCustomer.phone} • ${activeNotesCustomer.registeredProduct}`
            : ""
        }
        noteLogs={activeNotesCustomer?.noteLogs}
        legacyNotes={activeNotesCustomer?.notes}
        legacyDate={activeNotesCustomer?.registrationDate}
        onAddNote={(entry) => {
          if (activeNotesCustomer) handleAddNote(activeNotesCustomer.id, entry);
        }}
        onClose={() => setNotesCustomerId(null)}
      />
    </div>
  );
}
