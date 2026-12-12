"use client";

import React, { useState } from "react";
import {
  Search,
  Phone,
  StickyNote,
  MapPin,
  Calendar,
  Users,
  CheckCircle2,
  Clock,
  IndianRupee,
} from "lucide-react";
import {
  CrmLead,
  CrmStage,
  CrmVertical,
  NoteEntry,
  formatNoteTimestamp,
} from "@/lib/adminStore";
import NotesTimelineModal from "./NotesTimelineModal";

interface VerticalEnquiriesViewProps {
  vertical: CrmVertical;
  title: string;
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
  Raw: "bg-sky-50 text-sky-700 border-sky-200",
  "Follow up": "bg-indigo-50 text-indigo-700 border-indigo-200",
  "Finance / Visit": "bg-amber-50 text-amber-800 border-amber-200",
  "Deal Close": "bg-emerald-50 text-emerald-700 border-emerald-200",
  "Not Interested": "bg-red-50 text-red-700 border-red-200",
  New: "bg-sky-50 text-sky-700 border-sky-200",
  Contacted: "bg-indigo-50 text-indigo-700 border-indigo-200",
  "Survey Scheduled": "bg-amber-50 text-amber-800 border-amber-200",
  "Quotation Sent": "bg-purple-50 text-purple-700 border-purple-200",
  Converted: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Lost: "bg-red-50 text-red-700 border-red-200",
};

export default function VerticalEnquiriesView({
  vertical,
  title,
  leads,
  onSaveLeads,
  onConvertToCustomer,
}: VerticalEnquiriesViewProps) {
  const [search, setSearch] = useState("");
  const [stageFilter, setStageFilter] = useState<CrmStage | "all">("all");
  const [notesLeadId, setNotesLeadId] = useState<string | null>(null);

  const verticalLeads = leads.filter((l) => l.vertical === vertical);
  const openCount = verticalLeads.filter(
    (l) => l.stage !== "Converted" && l.stage !== "Lost"
  ).length;
  const convertedCount = verticalLeads.filter(
    (l) => l.stage === "Converted"
  ).length;
  const totalValue = verticalLeads
    .filter((l) => l.stage !== "Lost")
    .reduce((sum, l) => sum + (l.estimatedValue || 0), 0);

  const filtered = verticalLeads.filter((l) => {
    const matchesStage = stageFilter === "all" || l.stage === stageFilter;
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      l.name.toLowerCase().includes(q) ||
      l.phone.includes(q) ||
      l.address.toLowerCase().includes(q) ||
      l.interestedProduct.toLowerCase().includes(q);
    return matchesStage && matchesSearch;
  });

  const handleStageChange = (lead: CrmLead, newStage: CrmStage) => {
    if (newStage === "Converted") {
      onConvertToCustomer({ ...lead, stage: "Converted" });
      return;
    }
    onSaveLeads(
      leads.map((l) => (l.id === lead.id ? { ...l, stage: newStage } : l))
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

  const activeNotesLead = leads.find((l) => l.id === notesLeadId) || null;

  return (
    <div className="space-y-6">
      {/* KPI Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-gray-500">
              Total {title} Enquiries
            </span>
            <Users className="w-5 h-5 text-[#005ea6]" />
          </div>
          <div className="text-2xl font-black text-[#0c2340]">
            {verticalLeads.length}
          </div>
          <div className="text-[11px] text-gray-400 mt-0.5">
            People enquired for {vertical}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-gray-500">
              Active / Follow-Up
            </span>
            <Clock className="w-5 h-5 text-amber-500" />
          </div>
          <div className="text-2xl font-black text-[#0c2340]">{openCount}</div>
          <div className="text-[11px] text-amber-700 font-semibold mt-0.5">
            In pipeline
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-gray-500">
              Converted to Clients
            </span>
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-emerald-700">
            {convertedCount}
          </div>
          <div className="text-[11px] text-gray-400 mt-0.5">
            Moved to Clients tab
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-gray-500">
              Est. Enquiry Value
            </span>
            <IndianRupee className="w-5 h-5 text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-[#0c2340]">
            ₹{totalValue.toLocaleString("en-IN")}
          </div>
          <div className="text-[11px] text-gray-400 mt-0.5">
            Active + Converted value
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-xs flex flex-col sm:flex-row gap-3 justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder={`Search ${vertical} enquiry by name, phone, city, or product...`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#005ea6]"
          />
        </div>

        <select
          value={stageFilter}
          onChange={(e) => setStageFilter(e.target.value as CrmStage | "all")}
          className="px-3.5 py-2.5 text-xs font-bold bg-slate-50 border border-gray-200 rounded-xl text-gray-700"
        >
          <option value="all">All Stages ({verticalLeads.length})</option>
          {STAGES.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
      </div>

      {/* Enquiries Table */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-gray-200 text-[11px] font-black text-gray-500 uppercase tracking-wider">
                <th className="py-3.5 px-4">Enquiry / Contact</th>
                <th className="py-3.5 px-4">Interested Product &amp; Latest Note</th>
                <th className="py-3.5 px-4">Est. Value</th>
                <th className="py-3.5 px-4">Stage</th>
                <th className="py-3.5 px-4">Enquiry Date</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs sm:text-sm">
              {filtered.map((lead) => {
                const latestNote = lead.noteLogs?.[0];
                const noteCount =
                  lead.noteLogs?.length || (lead.notes?.trim() ? 1 : 0);
                return (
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
                      <div className="text-xs font-bold text-gray-800 max-w-xs">
                        {lead.interestedProduct}
                      </div>
                      {latestNote ? (
                        <div className="text-[11px] text-gray-500 mt-0.5 max-w-xs">
                          <span className="line-clamp-1">{latestNote.text}</span>
                          <span className="text-[10px] text-[#005ea6] font-bold">
                            {formatNoteTimestamp(latestNote.createdAt)}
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
                          handleStageChange(lead, e.target.value as CrmStage)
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
                        <span>{lead.createdAt}</span>
                      </div>
                      <div className="text-[11px] text-gray-400">
                        Follow-up: {lead.followUpDate}
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex items-center justify-end gap-1.5">
                        <a
                          href={`tel:+91${lead.phone.replace(/\D/g, "")}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-50 text-[#005ea6] hover:bg-blue-100 text-xs font-bold"
                          title="Call"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span>Call</span>
                        </a>
                        <button
                          onClick={() => setNotesLeadId(lead.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-50 text-amber-800 hover:bg-amber-100 text-xs font-bold cursor-pointer"
                          title="Add / View Notes"
                        >
                          <StickyNote className="w-3.5 h-3.5" />
                          <span>Notes ({noteCount})</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="p-10 text-center text-xs text-gray-500 font-medium">
            No {vertical} enquiries found.
          </div>
        )}
      </div>

      <NotesTimelineModal
        isOpen={Boolean(activeNotesLead)}
        title={activeNotesLead?.name || ""}
        subtitle={
          activeNotesLead
            ? `${activeNotesLead.phone} • ${activeNotesLead.interestedProduct}`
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
