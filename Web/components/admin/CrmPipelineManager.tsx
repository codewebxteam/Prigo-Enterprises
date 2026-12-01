"use client";

import React, { useState } from "react";
import {
  Plus,
  Search,
  Phone,
  Share2,
  Edit3,
  Trash2,
  UserCheck,
  LayoutGrid,
  List,
  Calendar,
  MapPin,
  X,
  IndianRupee,
} from "lucide-react";
import {
  CrmLead,
  CrmStage,
  CrmVertical,
  CrmSource,
} from "@/lib/adminStore";

interface CrmPipelineManagerProps {
  leads: CrmLead[];
  onSaveLeads: (updated: CrmLead[]) => void;
  onConvertToCustomer: (lead: CrmLead) => void;
}

const STAGES: CrmStage[] = [
  "New",
  "Contacted",
  "Survey Scheduled",
  "Quotation Sent",
  "Converted",
  "Lost",
];

const STAGE_COLORS: Record<CrmStage, string> = {
  New: "bg-sky-50 text-sky-700 border-sky-200",
  Contacted: "bg-indigo-50 text-indigo-700 border-indigo-200",
  "Survey Scheduled": "bg-amber-50 text-amber-800 border-amber-200",
  "Quotation Sent": "bg-purple-50 text-purple-700 border-purple-200",
  Converted: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Lost: "bg-red-50 text-red-700 border-red-200",
};

const emptyLead = (): CrmLead => ({
  id: `lead-${Date.now().toString().slice(-6)}`,
  name: "",
  phone: "",
  email: "",
  address: "",
  vertical: "Solar",
  interestedProduct: "",
  estimatedValue: 0,
  source: "Manual Entry",
  stage: "New",
  assignedTo: "Er. Amit Tiwari",
  followUpDate: new Date().toISOString().split("T")[0],
  notes: "",
  createdAt: new Date().toISOString().split("T")[0],
});

export default function CrmPipelineManager({
  leads,
  onSaveLeads,
  onConvertToCustomer,
}: CrmPipelineManagerProps) {
  const [viewMode, setViewMode] = useState<"table" | "board">("table");
  const [search, setSearch] = useState("");
  const [verticalFilter, setVerticalFilter] = useState<CrmVertical | "all">("all");
  const [stageFilter, setStageFilter] = useState<CrmStage | "all">("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<CrmLead>(emptyLead());

  const filtered = leads.filter((l) => {
    const matchesVertical =
      verticalFilter === "all" || l.vertical === verticalFilter;
    const matchesStage = stageFilter === "all" || l.stage === stageFilter;
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      l.name.toLowerCase().includes(q) ||
      l.phone.includes(q) ||
      l.address.toLowerCase().includes(q) ||
      l.interestedProduct.toLowerCase().includes(q);
    return matchesVertical && matchesStage && matchesSearch;
  });

  const openCreateModal = () => {
    setEditingId(null);
    setForm(emptyLead());
    setModalOpen(true);
  };

  const openEditModal = (lead: CrmLead) => {
    setEditingId(lead.id);
    setForm({ ...lead });
    setModalOpen(true);
  };

  const handleStageChange = (id: string, newStage: CrmStage) => {
    onSaveLeads(
      leads.map((l) => (l.id === id ? { ...l, stage: newStage } : l))
    );
  };

  const handleDelete = (id: string) => {
    onSaveLeads(leads.filter((l) => l.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      onSaveLeads(leads.map((l) => (l.id === editingId ? form : l)));
    } else {
      onSaveLeads([form, ...leads]);
    }
    setModalOpen(false);
  };

  const buildWhatsAppLink = (lead: CrmLead) => {
    const cleanPhone = lead.phone.replace(/\D/g, "");
    const target =
      cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone || "919936992282";
    const msg = encodeURIComponent(
      `Namaste ${lead.name},\nThank you for your interest in *${lead.interestedProduct}* with *MK Jantabazar Equipment Pvt. Ltd. (Prigo Energy)*.\nPlease let us know a convenient time for a call or site survey.\nHelpline: +91 9936992282`
    );
    return `https://wa.me/${target}?text=${msg}`;
  };

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-200 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row gap-3 flex-1 flex-wrap">
          <div className="relative flex-1 min-w-[220px] max-w-sm">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search lead name, phone, city..."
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
            <option value="Electrical">Electrical</option>
            <option value="AMC / Service">AMC / Service</option>
          </select>

          <select
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value as CrmStage | "all")}
            className="px-3 py-2.5 text-xs font-bold bg-slate-50 border border-gray-200 rounded-xl text-gray-700"
          >
            <option value="all">All Stages ({leads.length})</option>
            {STAGES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2.5">
          {/* View Toggle */}
          <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-gray-200">
            <button
              onClick={() => setViewMode("table")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                viewMode === "table"
                  ? "bg-white text-[#0c2340] shadow-xs"
                  : "text-gray-500"
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>Table</span>
            </button>
            <button
              onClick={() => setViewMode("board")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                viewMode === "board"
                  ? "bg-white text-[#0c2340] shadow-xs"
                  : "text-gray-500"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Pipeline</span>
            </button>
          </div>

          <button
            onClick={openCreateModal}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#005ea6] to-[#0c2340] text-white text-xs sm:text-sm font-black shadow-md cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Lead</span>
          </button>
        </div>
      </div>

      {/* TABLE VIEW */}
      {viewMode === "table" ? (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-gray-200 text-[11px] font-black text-gray-500 uppercase tracking-wider">
                  <th className="py-3.5 px-4">Lead / Contact</th>
                  <th className="py-3.5 px-4">Vertical &amp; Product</th>
                  <th className="py-3.5 px-4">Est. Value</th>
                  <th className="py-3.5 px-4">Stage</th>
                  <th className="py-3.5 px-4">Follow-Up</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-xs sm:text-sm">
                {filtered.map((lead) => (
                  <tr
                    key={lead.id}
                    className="hover:bg-blue-50/30 transition-colors"
                  >
                    <td className="py-3.5 px-4">
                      <div className="font-black text-[#0c2340]">{lead.name}</div>
                      <div className="text-xs text-gray-500 font-semibold">
                        {lead.phone} • {lead.source}
                      </div>
                      <div className="text-[11px] text-gray-400 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3" />
                        <span>{lead.address}</span>
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="inline-block px-2 py-0.5 rounded-md bg-blue-50 text-[#005ea6] text-[10px] font-black uppercase mb-1">
                        {lead.vertical}
                      </span>
                      <div className="text-xs font-bold text-gray-800 max-w-xs">
                        {lead.interestedProduct}
                      </div>
                      {lead.notes && (
                        <div className="text-[11px] text-gray-400 line-clamp-1 max-w-xs">
                          {lead.notes}
                        </div>
                      )}
                    </td>

                    <td className="py-3.5 px-4 font-black text-[#0c2340]">
                      ₹{lead.estimatedValue.toLocaleString("en-IN")}
                    </td>

                    <td className="py-3.5 px-4">
                      <select
                        value={lead.stage}
                        onChange={(e) =>
                          handleStageChange(lead.id, e.target.value as CrmStage)
                        }
                        className={`text-xs font-black px-2.5 py-1.5 rounded-lg border cursor-pointer focus:outline-none ${
                          STAGE_COLORS[lead.stage]
                        }`}
                      >
                        {STAGES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="py-3.5 px-4 text-xs">
                      <div className="font-bold text-gray-700 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-orange-500" />
                        <span>{lead.followUpDate}</span>
                      </div>
                      <div className="text-[11px] text-gray-400">
                        {lead.assignedTo}
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex items-center justify-end gap-1.5">
                        <a
                          href={`tel:+91${lead.phone.replace(/\D/g, "")}`}
                          className="p-2 rounded-lg bg-blue-50 text-[#005ea6] hover:bg-blue-100"
                          title="Call Lead"
                        >
                          <Phone className="w-3.5 h-3.5" />
                        </a>
                        <a
                          href={buildWhatsAppLink(lead)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                          title="Send WhatsApp Follow-Up"
                        >
                          <Share2 className="w-3.5 h-3.5" />
                        </a>
                        <button
                          onClick={() => onConvertToCustomer(lead)}
                          className="p-2 rounded-lg bg-amber-50 text-amber-700 hover:bg-amber-100 cursor-pointer"
                          title="Convert to Registered Customer"
                        >
                          <UserCheck className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => openEditModal(lead)}
                          className="p-2 rounded-lg bg-slate-100 text-gray-700 hover:bg-slate-200 cursor-pointer"
                          title="Edit Lead"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(lead.id)}
                          className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 cursor-pointer"
                          title="Delete Lead"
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
              No CRM leads match your current filters.
            </div>
          )}
        </div>
      ) : (
        /* KANBAN PIPELINE BOARD VIEW */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {STAGES.map((stage) => {
            const stageLeads = filtered.filter((l) => l.stage === stage);
            const stageSum = stageLeads.reduce(
              (sum, l) => sum + (l.estimatedValue || 0),
              0
            );
            return (
              <div
                key={stage}
                className="bg-slate-50 rounded-2xl p-3 border border-gray-200 flex flex-col gap-3 min-h-[340px]"
              >
                <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                  <span
                    className={`text-[11px] font-black px-2.5 py-1 rounded-full border ${STAGE_COLORS[stage]}`}
                  >
                    {stage} ({stageLeads.length})
                  </span>
                  <span className="text-[10px] font-bold text-gray-500">
                    ₹{(stageSum / 1000).toFixed(0)}k
                  </span>
                </div>

                <div className="space-y-2.5 flex-1">
                  {stageLeads.map((lead) => (
                    <div
                      key={lead.id}
                      className="bg-white rounded-xl p-3 border border-gray-200 shadow-xs space-y-2"
                    >
                      <div className="flex items-start justify-between gap-1">
                        <div>
                          <div className="text-xs font-black text-[#0c2340]">
                            {lead.name}
                          </div>
                          <div className="text-[10px] text-gray-500 font-semibold">
                            {lead.phone}
                          </div>
                        </div>
                        <button
                          onClick={() => openEditModal(lead)}
                          className="p-1 text-gray-400 hover:text-[#005ea6] cursor-pointer"
                        >
                          <Edit3 className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-[11px] font-bold text-gray-700 line-clamp-2">
                        {lead.interestedProduct}
                      </div>

                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-black text-[#005ea6] flex items-center">
                          <IndianRupee className="w-3 h-3" />
                          {lead.estimatedValue.toLocaleString("en-IN")}
                        </span>
                        <span className="text-gray-400">{lead.followUpDate}</span>
                      </div>

                      <select
                        value={lead.stage}
                        onChange={(e) =>
                          handleStageChange(lead.id, e.target.value as CrmStage)
                        }
                        className="w-full text-[10px] font-bold bg-slate-50 border border-gray-200 rounded-lg px-2 py-1"
                      >
                        {STAGES.map((st) => (
                          <option key={st} value={st}>
                            Move to: {st}
                          </option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ADD / EDIT LEAD MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-lg font-black text-[#0c2340]">
                {editingId ? "Update CRM Lead" : "Add New CRM Lead"}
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
                    Customer Name *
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
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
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
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                  />
                </div>
                <div>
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
                    Pipeline Stage
                  </label>
                  <select
                    value={form.stage}
                    onChange={(e) =>
                      setForm({ ...form, stage: e.target.value as CrmStage })
                    }
                    className="w-full text-xs sm:text-sm font-bold bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                  >
                    {STAGES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Interested Product / System *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.interestedProduct}
                    onChange={(e) =>
                      setForm({ ...form, interestedProduct: e.target.value })
                    }
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Estimated Value (₹)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={form.estimatedValue}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        estimatedValue: Number(e.target.value) || 0,
                      })
                    }
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Lead Source
                  </label>
                  <select
                    value={form.source}
                    onChange={(e) =>
                      setForm({ ...form, source: e.target.value as CrmSource })
                    }
                    className="w-full text-xs sm:text-sm font-bold bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                  >
                    <option value="Site Survey">Site Survey</option>
                    <option value="Quotation Download">Quotation Download</option>
                    <option value="Contact Form">Contact Form</option>
                    <option value="WhatsApp">WhatsApp</option>
                    <option value="Manual Entry">Manual Entry</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Assigned To
                  </label>
                  <input
                    type="text"
                    value={form.assignedTo}
                    onChange={(e) =>
                      setForm({ ...form, assignedTo: e.target.value })
                    }
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Next Follow-Up Date
                  </label>
                  <input
                    type="date"
                    value={form.followUpDate}
                    onChange={(e) =>
                      setForm({ ...form, followUpDate: e.target.value })
                    }
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Notes / Site Feasibility Details
                  </label>
                  <textarea
                    rows={2}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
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
                  {editingId ? "Update Lead" : "Save Lead"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
