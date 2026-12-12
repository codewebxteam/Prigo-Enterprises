"use client";

import React, { useState } from "react";
import {
  Plus,
  Search,
  Phone,
  Edit3,
  Trash2,
  LayoutGrid,
  List,
  MapPin,
  X,
  StickyNote,
  IndianRupee,
} from "lucide-react";
import {
  MarketingLead,
  MarketingStage,
  CrmVertical,
  NoteEntry,
  createNoteEntry,
  formatNoteTimestamp,
} from "@/lib/adminStore";
import NotesTimelineModal from "./NotesTimelineModal";

interface MarketingManagerProps {
  leads: MarketingLead[];
  onSaveLeads: (updated: MarketingLead[]) => void;
  onMaturityConvert: (lead: MarketingLead) => void;
}

const MKT_STAGES: MarketingStage[] = [
  "Lead",
  "Follow up",
  "Agreement",
  "DISCOM Work",
  "Bank Work",
  "Maturity",
  "Reject",
];

const MKT_STAGE_COLORS: Record<MarketingStage, string> = {
  Lead: "bg-sky-50 text-sky-700 border-sky-200",
  "Follow up": "bg-indigo-50 text-indigo-700 border-indigo-200",
  Agreement: "bg-amber-50 text-amber-800 border-amber-200",
  "DISCOM Work": "bg-purple-50 text-purple-700 border-purple-200",
  "Bank Work": "bg-cyan-50 text-cyan-800 border-cyan-200",
  Maturity: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Reject: "bg-red-50 text-red-700 border-red-200",
};

const emptyMarketingLead = (): MarketingLead => ({
  id: `mkt-${Date.now().toString().slice(-6)}`,
  name: "",
  phone: "",
  address: "",
  vertical: "Solar",
  projectDetails: "",
  estimatedValue: 0,
  stage: "Lead",
  assignedTo: "Vikram Singh",
  notes: "",
  noteLogs: [],
  createdAt: new Date().toISOString().split("T")[0],
});

export default function MarketingManager({
  leads,
  onSaveLeads,
  onMaturityConvert,
}: MarketingManagerProps) {
  const [viewMode, setViewMode] = useState<"table" | "board">("table");
  const [search, setSearch] = useState("");
  const [stageFilter, setStageFilter] = useState<MarketingStage | "all">("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<MarketingLead>(emptyMarketingLead());
  const [notesLeadId, setNotesLeadId] = useState<string | null>(null);

  const filtered = leads.filter((l) => {
    const matchesStage = stageFilter === "all" || l.stage === stageFilter;
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      l.name.toLowerCase().includes(q) ||
      l.phone.includes(q) ||
      l.address.toLowerCase().includes(q) ||
      l.projectDetails.toLowerCase().includes(q);
    return matchesStage && matchesSearch;
  });

  const handleStageChange = (id: string, newStage: MarketingStage) => {
    const target = leads.find((l) => l.id === id);
    if (newStage === "Maturity" && target) {
      onMaturityConvert({ ...target, stage: "Maturity" });
      return;
    }
    onSaveLeads(
      leads.map((l) => (l.id === id ? { ...l, stage: newStage } : l))
    );
  };

  const handleAddNote = (leadId: string, entry: NoteEntry) => {
    onSaveLeads(
      leads.map((l) => {
        if (l.id !== leadId) return l;
        const existingLogs: NoteEntry[] =
          l.noteLogs && l.noteLogs.length > 0
            ? l.noteLogs
            : l.notes?.trim()
            ? [{ id: "legacy", text: l.notes.trim(), createdAt: l.createdAt }]
            : [];
        return {
          ...l,
          notes: entry.text,
          noteLogs: [entry, ...existingLogs],
        };
      })
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload: MarketingLead = {
      ...form,
      noteLogs:
        form.noteLogs && form.noteLogs.length > 0
          ? form.noteLogs
          : form.notes?.trim()
          ? [createNoteEntry(form.notes.trim())]
          : [],
    };
    if (editingId) {
      onSaveLeads(leads.map((l) => (l.id === editingId ? payload : l)));
    } else {
      onSaveLeads([payload, ...leads]);
    }
    if (payload.stage === "Maturity") {
      onMaturityConvert(payload);
    }
    setModalOpen(false);
  };

  const activeNotesLead = leads.find((l) => l.id === notesLeadId) || null;

  return (
    <div className="space-y-6">
      {/* Stage Summary Pills */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
        {MKT_STAGES.map((st) => {
          const count = leads.filter((l) => l.stage === st).length;
          return (
            <button
              key={st}
              onClick={() => setStageFilter(stageFilter === st ? "all" : st)}
              className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                stageFilter === st
                  ? "bg-[#0c2340] text-white border-[#0c2340] shadow-md"
                  : "bg-white border-gray-200 hover:border-gray-300"
              }`}
            >
              <div className="text-[11px] font-bold opacity-80 truncate">{st}</div>
              <div className="text-lg font-black mt-0.5">{count}</div>
            </button>
          );
        })}
      </div>

      {/* Top Bar */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-200 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row gap-3 flex-1 flex-wrap">
          <div className="relative flex-1 min-w-[220px] max-w-sm">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search marketing lead, phone, city..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#005ea6]"
            />
          </div>

          <select
            value={stageFilter}
            onChange={(e) =>
              setStageFilter(e.target.value as MarketingStage | "all")
            }
            className="px-3 py-2.5 text-xs font-bold bg-slate-50 border border-gray-200 rounded-xl text-gray-700"
          >
            <option value="all">All Stages ({leads.length})</option>
            {MKT_STAGES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2.5">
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
            onClick={() => {
              setEditingId(null);
              setForm(emptyMarketingLead());
              setModalOpen(true);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#F47721] to-[#e06616] text-white text-xs sm:text-sm font-black shadow-md cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Marketing Lead</span>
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
                  <th className="py-3.5 px-4">Project &amp; Latest Note</th>
                  <th className="py-3.5 px-4">Est. Value</th>
                  <th className="py-3.5 px-4">Marketing Stage</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-xs sm:text-sm">
                {filtered.map((lead) => (
                  <tr key={lead.id} className="hover:bg-blue-50/30 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-black text-[#0c2340]">{lead.name}</div>
                      <div className="text-xs text-gray-500 font-semibold">
                        {lead.phone} • {lead.assignedTo}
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
                        {lead.projectDetails}
                      </div>
                      {lead.noteLogs && lead.noteLogs.length > 0 ? (
                        <div className="text-[11px] text-gray-500 mt-0.5 max-w-xs">
                          <span className="line-clamp-1">{lead.noteLogs[0].text}</span>
                          <span className="text-[10px] text-[#005ea6] font-bold">
                            {formatNoteTimestamp(lead.noteLogs[0].createdAt)}
                          </span>
                        </div>
                      ) : (
                        lead.notes && (
                          <div className="text-[11px] text-gray-400 line-clamp-1 max-w-xs">
                            {lead.notes}
                          </div>
                        )
                      )}
                    </td>

                    <td className="py-3.5 px-4 font-black text-[#0c2340]">
                      ₹{lead.estimatedValue.toLocaleString("en-IN")}
                    </td>

                    <td className="py-3.5 px-4">
                      <select
                        value={lead.stage}
                        onChange={(e) =>
                          handleStageChange(
                            lead.id,
                            e.target.value as MarketingStage
                          )
                        }
                        className={`text-xs font-black px-2.5 py-1.5 rounded-lg border cursor-pointer focus:outline-none ${
                          MKT_STAGE_COLORS[lead.stage]
                        }`}
                      >
                        {MKT_STAGES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex items-center justify-end gap-1.5">
                        <a
                          href={`tel:+91${lead.phone.replace(/\D/g, "")}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-50 text-[#005ea6] hover:bg-blue-100 text-xs font-bold"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span>Call</span>
                        </a>
                        <button
                          onClick={() => setNotesLeadId(lead.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-50 text-amber-800 hover:bg-amber-100 text-xs font-bold cursor-pointer"
                        >
                          <StickyNote className="w-3.5 h-3.5" />
                          <span>
                            Notes ({lead.noteLogs?.length || (lead.notes?.trim() ? 1 : 0)})
                          </span>
                        </button>
                        <button
                          onClick={() => {
                            setEditingId(lead.id);
                            setForm({ ...lead });
                            setModalOpen(true);
                          }}
                          className="p-2 rounded-lg bg-slate-100 text-gray-700 hover:bg-slate-200 cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() =>
                            onSaveLeads(leads.filter((l) => l.id !== lead.id))
                          }
                          className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 cursor-pointer"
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
              No marketing leads match your filters.
            </div>
          )}
        </div>
      ) : (
        /* PIPELINE BOARD VIEW */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-3">
          {MKT_STAGES.map((stage) => {
            const stageItems = filtered.filter((l) => l.stage === stage);
            return (
              <div
                key={stage}
                className="bg-slate-50 rounded-2xl p-3 border border-gray-200 flex flex-col gap-3 min-h-[320px]"
              >
                <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                  <span
                    className={`text-[10px] font-black px-2 py-0.5 rounded-full border ${MKT_STAGE_COLORS[stage]}`}
                  >
                    {stage} ({stageItems.length})
                  </span>
                </div>
                <div className="space-y-2.5 flex-1">
                  {stageItems.map((lead) => (
                    <div
                      key={lead.id}
                      className="bg-white rounded-xl p-3 border border-gray-200 shadow-xs space-y-2"
                    >
                      <div className="text-xs font-black text-[#0c2340]">
                        {lead.name}
                      </div>
                      <div className="text-[11px] font-bold text-gray-600 line-clamp-2">
                        {lead.projectDetails}
                      </div>
                      <div className="text-[11px] font-black text-[#005ea6] flex items-center">
                        <IndianRupee className="w-3 h-3" />
                        {lead.estimatedValue.toLocaleString("en-IN")}
                      </div>
                      <div className="flex items-center gap-1">
                        <a
                          href={`tel:+91${lead.phone.replace(/\D/g, "")}`}
                          className="flex-1 inline-flex items-center justify-center gap-1 py-1 rounded-lg bg-blue-50 text-[#005ea6] text-[10px] font-bold"
                        >
                          <Phone className="w-3 h-3" />
                          <span>Call</span>
                        </a>
                        <button
                          onClick={() => setNotesLeadId(lead.id)}
                          className="flex-1 inline-flex items-center justify-center gap-1 py-1 rounded-lg bg-amber-50 text-amber-800 text-[10px] font-bold cursor-pointer"
                        >
                          <StickyNote className="w-3 h-3" />
                          <span>Notes</span>
                        </button>
                      </div>
                      <select
                        value={lead.stage}
                        onChange={(e) =>
                          handleStageChange(
                            lead.id,
                            e.target.value as MarketingStage
                          )
                        }
                        className="w-full text-[10px] font-bold bg-slate-50 border border-gray-200 rounded-lg px-2 py-1"
                      >
                        {MKT_STAGES.map((st) => (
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

      {/* ADD / EDIT MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-lg font-black text-[#0c2340]">
                {editingId ? "Update Marketing Lead" : "Add Marketing Lead"}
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
                    Name / Organization *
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
                    Phone *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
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
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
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
                      setForm({ ...form, vertical: e.target.value as CrmVertical })
                    }
                    className="w-full text-xs sm:text-sm font-bold bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                  >
                    <option value="Solar">Solar</option>
                    <option value="RO & Water">RO &amp; Water</option>
                    <option value="Hybrid electric">Hybrid electric</option>
                    <option value="Electrical">Electrical</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Est. Value (₹)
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
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Project Details *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.projectDetails}
                    onChange={(e) =>
                      setForm({ ...form, projectDetails: e.target.value })
                    }
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Stage
                  </label>
                  <select
                    value={form.stage}
                    onChange={(e) =>
                      setForm({ ...form, stage: e.target.value as MarketingStage })
                    }
                    className="w-full text-xs sm:text-sm font-bold bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                  >
                    {MKT_STAGES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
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
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Notes
                  </label>
                  <textarea
                    rows={2}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-2.5"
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
                  className="px-5 py-2 rounded-xl bg-[#F47721] text-white text-xs font-black cursor-pointer"
                >
                  {editingId ? "Update Lead" : "Save Lead"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <NotesTimelineModal
        isOpen={Boolean(activeNotesLead)}
        title={activeNotesLead?.name || ""}
        subtitle={
          activeNotesLead
            ? `${activeNotesLead.phone} • ${activeNotesLead.projectDetails}`
            : ""
        }
        noteLogs={activeNotesLead?.noteLogs}
        legacyNotes={activeNotesLead?.notes}
        legacyDate={activeNotesLead?.createdAt}
        onAddNote={(entry) => {
          if (activeNotesLead) handleAddNote(activeNotesLead.id, entry);
        }}
        onClose={() => setNotesLeadId(null)}
      />
    </div>
  );
}
