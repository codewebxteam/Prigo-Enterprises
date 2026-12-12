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
  Cpu,
} from "lucide-react";
import {
  ItTeamCase,
  ItTeamStage,
  NoteEntry,
  createNoteEntry,
  formatNoteTimestamp,
} from "@/lib/adminStore";
import NotesTimelineModal from "./NotesTimelineModal";

interface ItTeamManagerProps {
  cases: ItTeamCase[];
  onSaveCases: (updated: ItTeamCase[]) => void;
}

const IT_STAGES: ItTeamStage[] = [
  "Raw",
  "Login",
  "Finance / Bank approval",
  "Installation",
  "DISCOM",
  "Subsidy",
];

const IT_STAGE_COLORS: Record<ItTeamStage, string> = {
  Raw: "bg-slate-100 text-gray-700 border-gray-200",
  Login: "bg-sky-50 text-sky-700 border-sky-200",
  "Finance / Bank approval": "bg-amber-50 text-amber-800 border-amber-200",
  Installation: "bg-indigo-50 text-indigo-700 border-indigo-200",
  DISCOM: "bg-purple-50 text-purple-700 border-purple-200",
  Subsidy: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

const emptyCase = (): ItTeamCase => ({
  id: `it-${Date.now().toString().slice(-6)}`,
  customerName: "",
  phone: "",
  address: "",
  projectTitle: "",
  systemKw: "3 kW",
  stage: "Raw",
  assignedTo: "IT & Portal Desk",
  notes: "",
  noteLogs: [],
  createdAt: new Date().toISOString().split("T")[0],
});

export default function ItTeamManager({
  cases,
  onSaveCases,
}: ItTeamManagerProps) {
  const [viewMode, setViewMode] = useState<"table" | "board">("table");
  const [search, setSearch] = useState("");
  const [stageFilter, setStageFilter] = useState<ItTeamStage | "all">("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ItTeamCase>(emptyCase());
  const [notesCaseId, setNotesCaseId] = useState<string | null>(null);

  const filtered = cases.filter((c) => {
    const matchesStage = stageFilter === "all" || c.stage === stageFilter;
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      c.customerName.toLowerCase().includes(q) ||
      c.phone.includes(q) ||
      c.address.toLowerCase().includes(q) ||
      c.projectTitle.toLowerCase().includes(q);
    return matchesStage && matchesSearch;
  });

  const handleStageChange = (id: string, newStage: ItTeamStage) => {
    onSaveCases(
      cases.map((c) => (c.id === id ? { ...c, stage: newStage } : c))
    );
  };

  const handleAddNote = (caseId: string, entry: NoteEntry) => {
    onSaveCases(
      cases.map((c) => {
        if (c.id !== caseId) return c;
        const existingLogs: NoteEntry[] =
          c.noteLogs && c.noteLogs.length > 0
            ? c.noteLogs
            : c.notes?.trim()
            ? [{ id: "legacy", text: c.notes.trim(), createdAt: c.createdAt }]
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
    const payload: ItTeamCase = {
      ...form,
      noteLogs:
        form.noteLogs && form.noteLogs.length > 0
          ? form.noteLogs
          : form.notes?.trim()
          ? [createNoteEntry(form.notes.trim())]
          : [],
    };
    if (editingId) {
      onSaveCases(cases.map((c) => (c.id === editingId ? payload : c)));
    } else {
      onSaveCases([payload, ...cases]);
    }
    setModalOpen(false);
  };

  const activeNotesCase = cases.find((c) => c.id === notesCaseId) || null;

  return (
    <div className="space-y-6">
      {/* Stage Summary Pills */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {IT_STAGES.map((st) => {
          const count = cases.filter((c) => c.stage === st).length;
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
              <div className="text-[11px] font-bold opacity-80 truncate">{st}</div>
              <div className="text-xl font-black mt-0.5">{count}</div>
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
              placeholder="Search customer, phone, project..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#005ea6]"
            />
          </div>

          <select
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value as ItTeamStage | "all")}
            className="px-3 py-2.5 text-xs font-bold bg-slate-50 border border-gray-200 rounded-xl text-gray-700"
          >
            <option value="all">All Stages ({cases.length})</option>
            {IT_STAGES.map((st) => (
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
              setForm(emptyCase());
              setModalOpen(true);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#005ea6] to-[#0c2340] text-white text-xs sm:text-sm font-black shadow-md cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add IT Case</span>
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
                  <th className="py-3.5 px-4">Customer &amp; Contact</th>
                  <th className="py-3.5 px-4">Project &amp; Latest Note</th>
                  <th className="py-3.5 px-4">Capacity</th>
                  <th className="py-3.5 px-4">IT Stage</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-xs sm:text-sm">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-blue-50/30 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-black text-[#0c2340]">
                        {item.customerName}
                      </div>
                      <div className="text-xs text-gray-500 font-semibold">
                        {item.phone} • {item.assignedTo}
                      </div>
                      <div className="text-[11px] text-gray-400 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3" />
                        <span>{item.address}</span>
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="text-xs font-bold text-gray-800 max-w-xs">
                        {item.projectTitle}
                      </div>
                      {item.noteLogs && item.noteLogs.length > 0 ? (
                        <div className="text-[11px] text-gray-500 mt-0.5 max-w-xs">
                          <span className="line-clamp-1">{item.noteLogs[0].text}</span>
                          <span className="text-[10px] text-[#005ea6] font-bold">
                            {formatNoteTimestamp(item.noteLogs[0].createdAt)}
                          </span>
                        </div>
                      ) : (
                        item.notes && (
                          <div className="text-[11px] text-gray-400 line-clamp-1 max-w-xs">
                            {item.notes}
                          </div>
                        )
                      )}
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 text-[#005ea6] text-xs font-black">
                        <Cpu className="w-3.5 h-3.5" />
                        <span>{item.systemKw}</span>
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <select
                        value={item.stage}
                        onChange={(e) =>
                          handleStageChange(item.id, e.target.value as ItTeamStage)
                        }
                        className={`text-xs font-black px-2.5 py-1.5 rounded-lg border cursor-pointer focus:outline-none ${
                          IT_STAGE_COLORS[item.stage]
                        }`}
                      >
                        {IT_STAGES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex items-center justify-end gap-1.5">
                        <a
                          href={`tel:+91${item.phone.replace(/\D/g, "")}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-50 text-[#005ea6] hover:bg-blue-100 text-xs font-bold"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span>Call</span>
                        </a>
                        <button
                          onClick={() => setNotesCaseId(item.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-50 text-amber-800 hover:bg-amber-100 text-xs font-bold cursor-pointer"
                        >
                          <StickyNote className="w-3.5 h-3.5" />
                          <span>
                            Notes ({item.noteLogs?.length || (item.notes?.trim() ? 1 : 0)})
                          </span>
                        </button>
                        <button
                          onClick={() => {
                            setEditingId(item.id);
                            setForm({ ...item });
                            setModalOpen(true);
                          }}
                          className="p-2 rounded-lg bg-slate-100 text-gray-700 hover:bg-slate-200 cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() =>
                            onSaveCases(cases.filter((c) => c.id !== item.id))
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
              No IT Team cases match your filters.
            </div>
          )}
        </div>
      ) : (
        /* PIPELINE BOARD VIEW */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {IT_STAGES.map((stage) => {
            const stageItems = filtered.filter((c) => c.stage === stage);
            return (
              <div
                key={stage}
                className="bg-slate-50 rounded-2xl p-3 border border-gray-200 flex flex-col gap-3 min-h-[320px]"
              >
                <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                  <span
                    className={`text-[11px] font-black px-2.5 py-1 rounded-full border ${IT_STAGE_COLORS[stage]}`}
                  >
                    {stage} ({stageItems.length})
                  </span>
                </div>
                <div className="space-y-2.5 flex-1">
                  {stageItems.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white rounded-xl p-3 border border-gray-200 shadow-xs space-y-2"
                    >
                      <div className="text-xs font-black text-[#0c2340]">
                        {item.customerName}
                      </div>
                      <div className="text-[11px] font-bold text-gray-600 line-clamp-2">
                        {item.projectTitle}
                      </div>
                      <div className="flex items-center justify-between gap-1.5">
                        <a
                          href={`tel:+91${item.phone.replace(/\D/g, "")}`}
                          className="flex-1 inline-flex items-center justify-center gap-1 py-1 rounded-lg bg-blue-50 text-[#005ea6] text-[10px] font-bold"
                        >
                          <Phone className="w-3 h-3" />
                          <span>Call</span>
                        </a>
                        <button
                          onClick={() => setNotesCaseId(item.id)}
                          className="flex-1 inline-flex items-center justify-center gap-1 py-1 rounded-lg bg-amber-50 text-amber-800 text-[10px] font-bold cursor-pointer"
                        >
                          <StickyNote className="w-3 h-3" />
                          <span>Notes</span>
                        </button>
                      </div>
                      <select
                        value={item.stage}
                        onChange={(e) =>
                          handleStageChange(item.id, e.target.value as ItTeamStage)
                        }
                        className="w-full text-[10px] font-bold bg-slate-50 border border-gray-200 rounded-lg px-2 py-1"
                      >
                        {IT_STAGES.map((st) => (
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
                {editingId ? "Update IT Team Case" : "Add IT Team Case"}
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
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Project Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.projectTitle}
                    onChange={(e) =>
                      setForm({ ...form, projectTitle: e.target.value })
                    }
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    System Size
                  </label>
                  <input
                    type="text"
                    value={form.systemKw}
                    onChange={(e) => setForm({ ...form, systemKw: e.target.value })}
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    IT Stage
                  </label>
                  <select
                    value={form.stage}
                    onChange={(e) =>
                      setForm({ ...form, stage: e.target.value as ItTeamStage })
                    }
                    className="w-full text-xs sm:text-sm font-bold bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                  >
                    {IT_STAGES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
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
                  {editingId ? "Update Case" : "Save Case"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <NotesTimelineModal
        isOpen={Boolean(activeNotesCase)}
        title={activeNotesCase?.customerName || ""}
        subtitle={
          activeNotesCase
            ? `${activeNotesCase.phone} • ${activeNotesCase.projectTitle}`
            : ""
        }
        noteLogs={activeNotesCase?.noteLogs}
        legacyNotes={activeNotesCase?.notes}
        legacyDate={activeNotesCase?.createdAt}
        onAddNote={(entry) => {
          if (activeNotesCase) handleAddNote(activeNotesCase.id, entry);
        }}
        onClose={() => setNotesCaseId(null)}
      />
    </div>
  );
}
