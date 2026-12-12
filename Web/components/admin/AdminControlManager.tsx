"use client";

import React, { useState } from "react";
import {
  TrendingUp,
  Cpu,
  Users,
  RotateCcw,
  Plus,
  Trash2,
  ShieldCheck,
  AlertTriangle,
  Download,
} from "lucide-react";
import { downloadOperationsPdfReport } from "@/lib/adminPdfReports";
import {
  AdminUser,
  StaffRole,
  CrmLead,
  RegisteredCustomer,
  ItTeamCase,
  ServiceTicket,
  AmcTicket,
  ErpSaleItem,
} from "@/lib/adminStore";

interface AdminControlManagerProps {
  leads: CrmLead[];
  customers: RegisteredCustomer[];
  itCases: ItTeamCase[];
  serviceTickets: ServiceTicket[];
  amcTickets: AmcTicket[];
  erpSales: ErpSaleItem[];
  users: AdminUser[];
  onSaveUsers: (users: AdminUser[]) => void;
  onResetAll: () => void;
}

type AdminSubTab = "Sales" | "Operations" | "Network" | "Reset";

export default function AdminControlManager({
  leads,
  customers,
  itCases,
  serviceTickets,
  amcTickets,
  erpSales,
  users,
  onSaveUsers,
  onResetAll,
}: AdminControlManagerProps) {
  const [subTab, setSubTab] = useState<AdminSubTab>("Sales");
  const [confirmReset, setConfirmReset] = useState(false);
  const [userForm, setUserForm] = useState<{
    name: string;
    email: string;
    phone: string;
    role: StaffRole;
  }>({
    name: "",
    email: "",
    phone: "",
    role: "Sales",
  });

  const totalCustomerValue = customers.reduce((s, c) => s + (c.totalAmount || 0), 0);
  const totalErpSales = erpSales.reduce((s, x) => s + (x.amount || 0), 0);
  const pipelineVal = leads
    .filter((l) => l.stage !== "Not Interested" && l.stage !== "Lost")
    .reduce((s, l) => s + (l.estimatedValue || 0), 0);

  return (
    <div className="space-y-6">
      {/* 4 Sub-tabs matching sheet: Sales, Operations, Network / User / Reports, Reset */}
      <div className="bg-white p-2 rounded-2xl border border-gray-200 shadow-xs flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
        {[
          { id: "Sales", label: "1. Sales", icon: TrendingUp },
          { id: "Operations", label: "2. Operations", icon: Cpu },
          { id: "Network", label: `3. Network / User / Reports (${users.length})`, icon: Users },
          { id: "Reset", label: "4. Reset", icon: RotateCcw },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setSubTab(t.id as AdminSubTab)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                subTab === t.id
                  ? "bg-[#0c2340] text-white shadow-sm"
                  : "text-gray-600 hover:bg-slate-100"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{t.label}</span>
            </button>
          );
        })}
        </div>
        <button
          onClick={() =>
            downloadOperationsPdfReport({
              leads,
              customers,
              itCases,
              serviceTickets,
              amcTickets,
            })
          }
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#005ea6] text-white text-xs font-black cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Operations PDF</span>
        </button>
      </div>

      {/* 1. SALES */}
      {subTab === "Sales" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-gray-200">
            <div className="text-xs font-bold text-gray-500">Total CRM Pipeline</div>
            <div className="text-2xl font-black text-[#0c2340] mt-1">
              ₹{pipelineVal.toLocaleString("en-IN")}
            </div>
            <div className="text-[11px] text-gray-400 mt-1">{leads.length} total leads</div>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-gray-200">
            <div className="text-xs font-bold text-gray-500">Converted Client Value</div>
            <div className="text-2xl font-black text-emerald-700 mt-1">
              ₹{totalCustomerValue.toLocaleString("en-IN")}
            </div>
            <div className="text-[11px] text-gray-400 mt-1">{customers.length} clients</div>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-gray-200">
            <div className="text-xs font-bold text-gray-500">ERP Invoiced Sales</div>
            <div className="text-2xl font-black text-[#005ea6] mt-1">
              ₹{totalErpSales.toLocaleString("en-IN")}
            </div>
            <div className="text-[11px] text-gray-400 mt-1">{erpSales.length} invoices</div>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-gray-200">
            <div className="text-xs font-bold text-gray-500">Vertical Split</div>
            <div className="text-sm font-black text-[#0c2340] mt-2 space-y-1">
              <div>Solar Clients: {customers.filter((c) => c.vertical === "Solar").length}</div>
              <div>RO Clients: {customers.filter((c) => c.vertical === "RO & Water").length}</div>
            </div>
          </div>
        </div>
      )}

      {/* 2. OPERATIONS */}
      {subTab === "Operations" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-gray-200">
            <div className="text-xs font-bold text-gray-500">IT Team Queue</div>
            <div className="text-2xl font-black text-[#0c2340] mt-1">{itCases.length}</div>
            <div className="text-[11px] text-emerald-700 font-bold mt-1">
              Subsidy Stage: {itCases.filter((c) => c.stage === "Subsidy").length}
            </div>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-gray-200">
            <div className="text-xs font-bold text-gray-500">Service Tickets</div>
            <div className="text-2xl font-black text-[#0c2340] mt-1">{serviceTickets.length}</div>
            <div className="text-[11px] text-amber-700 font-bold mt-1">
              Open: {serviceTickets.filter((t) => t.stage !== "Complete" && t.stage !== "Refuse").length}
            </div>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-gray-200">
            <div className="text-xs font-bold text-gray-500">AMC Schedule</div>
            <div className="text-2xl font-black text-[#0c2340] mt-1">{amcTickets.length}</div>
            <div className="text-[11px] text-[#005ea6] font-bold mt-1">
              Resolved: {amcTickets.filter((a) => a.stage === "Resolve").length}
            </div>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-gray-200">
            <div className="text-xs font-bold text-gray-500">Client Work Status</div>
            <div className="text-xs font-bold text-gray-700 mt-2 space-y-1">
              <div>Ongoing: {customers.filter((c) => c.workStatus === "Ongoing").length}</div>
              <div>Completed: {customers.filter((c) => c.workStatus === "Completed").length}</div>
            </div>
          </div>
        </div>
      )}

      {/* 3. NETWORK / USER / REPORTS */}
      {subTab === "Network" && (
        <div className="space-y-5">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!userForm.name.trim() || !userForm.email.trim()) return;
              onSaveUsers([
                ...users,
                {
                  id: `usr-${Date.now().toString().slice(-6)}`,
                  ...userForm,
                  isActive: true,
                  createdAt: new Date().toISOString().split("T")[0],
                },
              ]);
              setUserForm({ name: "", email: "", phone: "", role: "Sales" });
            }}
            className="bg-white rounded-2xl p-4 border border-gray-200 grid grid-cols-1 sm:grid-cols-5 gap-3 items-end"
          >
            <div>
              <label className="block text-[11px] font-bold text-gray-600 mb-1">Staff Name *</label>
              <input
                type="text"
                required
                value={userForm.name}
                onChange={(e) => setUserForm({ ...userForm, name: e.target.value })}
                className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-2.5"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-gray-600 mb-1">Email *</label>
              <input
                type="email"
                required
                value={userForm.email}
                onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
                className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-2.5"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-gray-600 mb-1">Phone</label>
              <input
                type="text"
                value={userForm.phone}
                onChange={(e) => setUserForm({ ...userForm, phone: e.target.value })}
                className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-2.5"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-gray-600 mb-1">Role</label>
              <select
                value={userForm.role}
                onChange={(e) => setUserForm({ ...userForm, role: e.target.value as StaffRole })}
                className="w-full text-xs font-bold bg-slate-50 border border-gray-200 rounded-xl p-2.5"
              >
                <option value="Admin">Admin</option>
                <option value="Sales">Sales</option>
                <option value="IT Team">IT Team</option>
                <option value="Service">Service</option>
                <option value="Accounts">Accounts</option>
                <option value="Marketing">Marketing</option>
              </select>
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1 py-2.5 px-4 rounded-xl bg-[#005ea6] text-white text-xs font-black cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add User</span>
            </button>
          </form>

          <div className="bg-white rounded-2xl border border-gray-200 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-gray-200 text-[11px] font-black text-gray-500 uppercase">
                  <th className="py-3 px-4">Staff Member</th>
                  <th className="py-3 px-4">Role</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {users.map((u) => (
                  <tr key={u.id}>
                    <td className="py-3 px-4">
                      <div className="font-black text-[#0c2340]">{u.name}</div>
                      <div className="text-gray-500">
                        {u.email} • {u.phone}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-50 text-[#005ea6] text-[10px] font-black">
                        <ShieldCheck className="w-3 h-3" />
                        {u.role}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() =>
                          onSaveUsers(
                            users.map((x) =>
                              x.id === u.id ? { ...x, isActive: !x.isActive } : x
                            )
                          )
                        }
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-black cursor-pointer ${
                          u.isActive
                            ? "bg-emerald-500 text-white"
                            : "bg-red-500 text-white"
                        }`}
                      >
                        {u.isActive ? "Active" : "Disabled"}
                      </button>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => onSaveUsers(users.filter((x) => x.id !== u.id))}
                        className="p-1.5 rounded-lg bg-red-50 text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 4. RESET */}
      {subTab === "Reset" && (
        <div className="bg-white rounded-3xl p-6 border border-red-200 max-w-xl space-y-4">
          <div className="flex items-center gap-3 text-red-600">
            <AlertTriangle className="w-6 h-6" />
            <h3 className="text-base font-black">Reset Application Panel Data</h3>
          </div>
          <p className="text-xs text-gray-600 leading-relaxed">
            This will clear all custom changes in localStorage across CRM, ERP, Service, IT Team, Marketing, AMC, Customers, Day Book, and Messages and restore the default demo dataset.
          </p>
          {!confirmReset ? (
            <button
              onClick={() => setConfirmReset(true)}
              className="px-5 py-2.5 rounded-xl bg-red-600 text-white text-xs font-black cursor-pointer"
            >
              Reset All Data to Defaults
            </button>
          ) : (
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                }}
                className="px-5 py-2.5 rounded-xl bg-red-700 text-white text-xs font-black cursor-pointer"
              >
                Confirm Permanent Reset
              </button>
              <button
                onClick={() => setConfirmReset(false)}
                className="px-4 py-2.5 rounded-xl border border-gray-200 text-xs font-bold text-gray-600 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
