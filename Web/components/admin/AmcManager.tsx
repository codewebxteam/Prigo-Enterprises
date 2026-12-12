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
  CalendarClock,
} from "lucide-react";
import {
  AmcTicket,
  AmcStage,
  CrmVertical,
  NoteEntry,
  createNoteEntry,
  formatNoteTimestamp,
} from "@/lib/adminStore";
import NotesTimelineModal from "./NotesTimelineModal";

interface AmcManagerProps {
  tickets: AmcTicket[];
  onSaveTickets: (updated: AmcTicket[]) => void;
}

const AMC_STAGES: AmcStage[] = [
  "Service Punch",
  "Schedule Time",
  "In Process",
  "Resolve",
  "Dismiss",
];

const AMC_STAGE_COLORS: Record<AmcStage, string> = {
  "Service Punch": "bg-sky-50 text-sky-700 border-sky-200",
  "Schedule Time": "bg-indigo-50 text-indigo-700 border-indigo-200",
  "In Process": "bg-amber-50 text-amber-800 border-amber-200",
  Resolve: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Dismiss: "bg-red-50 text-red-700 border-red-200",
};

const emptyAmcTicket = (): AmcTicket => ({
  id: `amc-${Date.now().toString().slice(-6)}`,
  customerName: "",
  phone: "",
  address: "",
  vertical: "Solar",
  planName: "",
  scheduledFor: "",
  technician: "Field Tech Team",
  stage: "Service Punch",
  notes: "",
  noteLogs: [],
  createdAt: new Date().toISOString().split("T")[0],
});

export default function AmcManager({ tickets, onSaveTickets }: AmcManagerProps) {
  const [viewMode, setViewMode] = useState<"table" | "board">("table");
  const [search, setSearch] = useState("");
  const [stageFilter, setStageFilter] = useState<AmcStage | "all">("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<AmcTicket>(emptyAmcTicket());
  const [notesTicketId, setNotesTicketId] = useState<string | null>(null);

  const filtered = tickets.filter((t) => {
    const matchesStage = stageFilter === "all" || t.stage === stageFilter;
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      t.customerName.toLowerCase().includes(q) ||
      t.phone.includes(q) ||
      t.address.toLowerCase().includes(q) ||
      t.planName.toLowerCase().includes(q);
    return matchesStage && matchesSearch;
  });

  const handleStageChange = (id: string, stage: AmcStage) => {
    onSaveTickets(tickets.map((t) => (t.id === id ? { ...t, stage } : t)));
  };

  const handleAddNote = (ticketId: string, entry: NoteEntry) => {
    onSaveTickets(
      tickets.map((t) => {
        if (t.id !== ticketId) return t;
        const existingLogs: NoteEntry[] =
          t.noteLogs && t.noteLogs.length > 0
            ? t.noteLogs
            : t.notes?.trim()
            ? [{ id: "legacy", text: t.notes.trim(), createdAt: t.createdAt }]
            : [];
        return { ...t, notes: entry.text, noteLogs: [entry, ...existingLogs] };
      })
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload: AmcTicket = {
      ...form,
      noteLogs:
        form.noteLogs && form.noteLogs.length > 0
          ? form.noteLogs
          : form.notes?.trim()
          ? [createNoteEntry(form.notes.trim())]
          : [],
    };
    if (editingId) {
      onSaveTickets(tickets.map((t) => (t.id === editingId ? payload : t)));
    } else {
      onSaveTickets([payload, ...tickets]);
    }
    setModalOpen(false);
  };

  const activeNotesTicket = tickets.find((t) => t.id === notesTicketId) || null;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {AMC_STAGES.map((st) => {
          const count = tickets.filter((t) => t.stage === st).length;
          return (
            <button
              key={st}
              onClick={() => setStageFilter(stageFilter === st ? "all" : st)}
              className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                stageFilter === st
                  ? "bg-[#0c2340] text-white border-[#0c2340] shadow-md"
                  : "bg-white border-gray-200 hover:border-gray-300"
              }`}
            >
              <div className="text-[11px] font-bold opacity-80">{st}</div>
              <div className="text-xl font-black mt-0.5">{count}</div>
            </button>
          );
        })}
      </div>

      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-200 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row gap-3 flex-1 flex-wrap">
          <div className="relative flex-1 min-w-[220px] max-w-sm">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search AMC customer, phone, plan..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#005ea6]"
            />
          </div>
          <select
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value as AmcStage | "all")}
            className="px-3 py-2.5 text-xs font-bold bg-slate-50 border border-gray-200 rounded-xl text-gray-700"
          >
            <option value="all">All Stages ({tickets.length})</option>
            {AMC_STAGES.map((st) => (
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
              <span>Board</span>
            </button>
          </div>
          <button
            onClick={() => {
              setEditingId(null);
              setForm(emptyAmcTicket());
              setModalOpen(true);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#0786B9] to-[#005ea6] text-white text-xs sm:text-sm font-black shadow-md cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Punch AMC Service</span>
          </button>
        </div>
      </div>

      {viewMode === "table" ? (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-gray-200 text-[11px] font-black text-gray-500 uppercase tracking-wider">
                  <th className="py-3.5 px-4">Customer &amp; Contact</th>
                  <th className="py-3.5 px-4">AMC Plan &amp; Latest Note</th>
                  <th className="py-3.5 px-4">Scheduled Time</th>
                  <th className="py-3.5 px-4">AMC Stage</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-xs sm:text-sm">
                {filtered.map((t) => (
                  <tr key={t.id} className="hover:bg-blue-50/30 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-black text-[#0c2340]">
                        {t.customerName}
                      </div>
                      <div className="text-xs text-gray-500 font-semibold">
                        {t.phone} • {t.technician}
                      </div>
                      <div className="text-[11px] text-gray-400 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3" />
                        <span>{t.address}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="inline-block px-2 py-0.5 rounded-md bg-cyan-50 text-cyan-800 text-[10px] font-black uppercase mb-1">
                        {t.vertical}
                      </span>
                      <div className="text-xs font-bold text-gray-800 max-w-xs">
                        {t.planName}
                      </div>
                      {t.noteLogs && t.noteLogs.length > 0 ? (
                        <div className="text-[11px] text-gray-500 mt-0.5 max-w-xs">
                          <span className="line-clamp-1">{t.noteLogs[0].text}</span>
                          <span className="text-[10px] text-[#005ea6] font-bold">
                            {formatNoteTimestamp(t.noteLogs[0].createdAt)}
                          </span>
                        </div>
                      ) : (
                        t.notes && (
                          <div className="text-[11px] text-gray-400 line-clamp-1 max-w-xs">
                            {t.notes}
                          </div>
                        )
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-xs font-bold text-gray-700">
                      <span className="inline-flex items-center gap-1">
                        <CalendarClock className="w-3.5 h-3.5 text-[#005ea6]" />
                        {t.scheduledFor || "Not scheduled"}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <select
                        value={t.stage}
                        onChange={(e) =>
                          handleStageChange(t.id, e.target.value as AmcStage)
                        }
                        className={`text-xs font-black px-2.5 py-1.5 rounded-lg border cursor-pointer focus:outline-none ${
                          AMC_STAGE_COLORS[t.stage]
                        }`}
                      >
                        {AMC_STAGES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center justify-end gap-1.5">
                        <a
                          href={`tel:+91${t.phone.replace(/\D/g, "")}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-50 text-[#005ea6] hover:bg-blue-100 text-xs font-bold"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span>Call</span>
                        </a>
                        <button
                          onClick={() => setNotesTicketId(t.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-50 text-amber-800 hover:bg-amber-100 text-xs font-bold cursor-pointer"
                        >
                          <StickyNote className="w-3.5 h-3.5" />
                          <span>
                            Notes ({t.noteLogs?.length || (t.notes?.trim() ? 1 : 0)})
                          </span>
                        </button>
                        <button
                          onClick={() => {
                            setEditingId(t.id);
                            setForm({ ...t });
                            setModalOpen(true);
                          }}
                          className="p-2 rounded-lg bg-slate-100 text-gray-700 hover:bg-slate-200 cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() =>
                            onSaveTickets(tickets.filter((x) => x.id !== t.id))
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
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {AMC_STAGES.map((stage) => {
            const items = filtered.filter((t) => t.stage === stage);
            return (
              <div
                key={stage}
                className="bg-slate-50 rounded-2xl p-3 border border-gray-200 flex flex-col gap-3 min-h-[300px]"
              >
                <div className="pb-2 border-b border-gray-200">
                  <span
                    className={`text-[11px] font-black px-2.5 py-1 rounded-full border ${AMC_STAGE_COLORS[stage]}`}
                  >
                    {stage} ({items.length})
                  </span>
                </div>
                <div className="space-y-2.5 flex-1">
                  {items.map((t) => (
                    <div
                      key={t.id}
                      className="bg-white rounded-xl p-3 border border-gray-200 shadow-xs space-y-2"
                    >
                      <div className="text-xs font-black text-[#0c2340]">
                        {t.customerName}
                      </div>
                      <div className="text-[11px] font-bold text-gray-600 line-clamp-2">
                        {t.planName}
                      </div>
                      <div className="text-[10px] text-[#005ea6] font-bold">
                        {t.scheduledFor || "Schedule pending"}
                      </div>
                      <div className="flex gap-1.5">
                        <a
                          href={`tel:+91${t.phone.replace(/\D/g, "")}`}
                          className="flex-1 inline-flex items-center justify-center gap-1 py-1 rounded-lg bg-blue-50 text-[#005ea6] text-[10px] font-bold"
                        >
                          <Phone className="w-3 h-3" />
                          <span>Call</span>
                        </a>
                        <button
                          onClick={() => setNotesTicketId(t.id)}
                          className="flex-1 inline-flex items-center justify-center gap-1 py-1 rounded-lg bg-amber-50 text-amber-800 text-[10px] font-bold cursor-pointer"
                        >
                          <StickyNote className="w-3 h-3" />
                          <span>Notes</span>
                        </button>
                      </div>
                      <select
                        value={t.stage}
                        onChange={(e) =>
                          handleStageChange(t.id, e.target.value as AmcStage)
                        }
                        className="w-full text-[10px] font-bold bg-slate-50 border border-gray-200 rounded-lg px-2 py-1"
                      >
                        {AMC_STAGES.map((st) => (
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

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-lg font-black text-[#0c2340]">
                {editingId ? "Update AMC Ticket" : "Punch New AMC Service"}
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
                    value={form.customerName}
                    onChange={(e) =>
                      setForm({ ...form, customerName: e.target.value })
                    }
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
                    Address *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    AMC Plan / Visit Purpose *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.planName}
                    onChange={(e) => setForm({ ...form, planName: e.target.value })}
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Scheduled Date &amp; Time
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 2026-12-15 11:00 AM"
                    value={form.scheduledFor}
                    onChange={(e) =>
                      setForm({ ...form, scheduledFor: e.target.value })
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
                  className="px-5 py-2 rounded-xl bg-[#005ea6] text-white text-xs font-black cursor-pointer"
                >
                  {editingId ? "Update AMC" : "Save AMC"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <NotesTimelineModal
        isOpen={Boolean(activeNotesTicket)}
        title={activeNotesTicket?.customerName || ""}
        subtitle={
          activeNotesTicket
            ? `${activeNotesTicket.phone} • ${activeNotesTicket.planName}`
            : ""
        }
        noteLogs={activeNotesTicket?.noteLogs}
        legacyNotes={activeNotesTicket?.notes}
        legacyDate={activeNotesTicket?.createdAt}
        onAddNote={(entry) => {
          if (activeNotesTicket) handleAddNote(activeNotesTicket.id, entry);
        }}
        onClose={() => setNotesTicketId(null)}
      />
    </div>
  );
}
