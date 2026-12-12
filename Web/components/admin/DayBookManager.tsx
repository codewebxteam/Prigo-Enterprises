"use client";

import React, { useState } from "react";
import { Plus, Search, BookOpen, Clock, Edit3, Trash2 } from "lucide-react";
import { DayBookEntry, formatNoteTimestamp } from "@/lib/adminStore";

interface DayBookManagerProps {
  entries: DayBookEntry[];
  onSaveEntries: (updated: DayBookEntry[]) => void;
}

export default function DayBookManager({
  entries,
  onSaveEntries,
}: DayBookManagerProps) {
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [category, setCategory] = useState("General");

  const filtered = entries.filter((e) => {
    const q = search.toLowerCase();
    return (
      !q ||
      e.title.toLowerCase().includes(q) ||
      e.notes.toLowerCase().includes(q) ||
      (e.category || "").toLowerCase().includes(q)
    );
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !notes.trim()) return;

    if (editingId) {
      onSaveEntries(
        entries.map((item) =>
          item.id === editingId
            ? { ...item, title: title.trim(), notes: notes.trim(), category }
            : item
        )
      );
      setEditingId(null);
    } else {
      const next: DayBookEntry = {
        id: `db-${Date.now().toString().slice(-6)}`,
        title: title.trim(),
        notes: notes.trim(),
        category,
        createdAt: new Date().toISOString(),
      };
      onSaveEntries([next, ...entries]);
    }
    setTitle("");
    setNotes("");
    setCategory("General");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left: Add / Edit Diary Entry */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl p-5 border border-gray-200 shadow-xs space-y-4 h-fit"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <BookOpen className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-black text-[#0c2340]">
              {editingId ? "Edit Diary Entry" : "New Day Book Entry"}
            </h3>
          </div>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setTitle("");
                setNotes("");
              }}
              className="text-xs font-bold text-gray-500 cursor-pointer"
            >
              Cancel
            </button>
          )}
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-700 mb-1">
            Title *
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Site visit summary / Daily cash expense"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-2.5 focus:outline-none focus:border-[#005ea6]"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-700 mb-1">
            Tag / Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full text-xs sm:text-sm font-bold bg-slate-50 border border-gray-200 rounded-xl p-2.5"
          >
            <option value="General">General</option>
            <option value="Operations">Operations</option>
            <option value="Sales">Sales</option>
            <option value="Inventory">Inventory</option>
            <option value="Accounts">Accounts</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-700 mb-1">
            Notes *
          </label>
          <textarea
            rows={4}
            required
            placeholder="Write today's diary note..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-2.5 focus:outline-none focus:border-[#005ea6]"
          />
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-gradient-to-r from-[#F47721] to-[#e06616] text-white text-xs sm:text-sm font-black shadow-md cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{editingId ? "Update Entry" : "Save to Day Book"}</span>
        </button>
      </form>

      {/* Right: Entries Timeline */}
      <div className="lg:col-span-2 space-y-4">
        <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-xs flex items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search Day Book title or notes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#005ea6]"
            />
          </div>
          <span className="text-xs font-black text-[#0c2340] whitespace-nowrap">
            {filtered.length} Entries
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 border border-dashed border-gray-300 text-center text-xs text-gray-500">
            No Day Book entries found.
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((entry) => (
              <div
                key={entry.id}
                className="bg-white rounded-2xl p-5 border border-gray-200 shadow-xs space-y-2"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-blue-50 text-[#005ea6]">
                        {entry.category || "General"}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-gray-500">
                        <Clock className="w-3 h-3 text-orange-500" />
                        {formatNoteTimestamp(entry.createdAt)}
                      </span>
                    </div>
                    <h4 className="text-sm sm:text-base font-black text-[#0c2340]">
                      {entry.title}
                    </h4>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => {
                        setEditingId(entry.id);
                        setTitle(entry.title);
                        setNotes(entry.notes);
                        setCategory(entry.category || "General");
                      }}
                      className="p-2 rounded-lg bg-slate-100 text-gray-700 hover:bg-slate-200 cursor-pointer"
                      title="Edit"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() =>
                        onSaveEntries(entries.filter((x) => x.id !== entry.id))
                      }
                      className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 cursor-pointer"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">
                  {entry.notes}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
