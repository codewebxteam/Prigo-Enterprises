"use client";

import React, { useState } from "react";
import { X, StickyNote, Clock, Plus } from "lucide-react";
import { NoteEntry, createNoteEntry, formatNoteTimestamp } from "@/lib/adminStore";

interface NotesTimelineModalProps {
  isOpen: boolean;
  title: string;
  subtitle?: string;
  noteLogs?: NoteEntry[];
  legacyNotes?: string;
  legacyDate?: string;
  onAddNote: (entry: NoteEntry) => void;
  onClose: () => void;
}

export default function NotesTimelineModal({
  isOpen,
  title,
  subtitle,
  noteLogs = [],
  legacyNotes,
  legacyDate,
  onAddNote,
  onClose,
}: NotesTimelineModalProps) {
  const [newNoteText, setNewNoteText] = useState("");

  if (!isOpen) return null;

  const displayNotes: NoteEntry[] =
    noteLogs.length > 0
      ? noteLogs
      : legacyNotes?.trim()
      ? [
          {
            id: "legacy-note",
            text: legacyNotes.trim(),
            createdAt: legacyDate || new Date().toISOString(),
          },
        ]
      : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;
    onAddNote(createNoteEntry(newNoteText));
    setNewNoteText("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="bg-white rounded-3xl max-w-lg w-full max-h-[88vh] flex flex-col shadow-2xl border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-start justify-between gap-3 bg-slate-50/70">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-[#005ea6]">
              <StickyNote className="w-3.5 h-3.5" />
              <span>Conversation &amp; Call Notes</span>
            </div>
            <h3 className="text-base sm:text-lg font-black text-[#0c2340] mt-0.5">
              {title}
            </h3>
            {subtitle && (
              <p className="text-xs text-gray-500 font-medium">{subtitle}</p>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white border border-gray-200 hover:bg-gray-100 text-gray-600 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Notes History */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3 bg-slate-50/40">
          {displayNotes.length === 0 ? (
            <div className="text-center py-8 text-xs text-gray-400 font-medium">
              No notes added yet. Add your first call/meeting note below.
            </div>
          ) : (
            displayNotes.map((entry) => (
              <div
                key={entry.id}
                className="bg-white rounded-2xl p-3.5 border border-gray-200/80 shadow-xs space-y-1.5"
              >
                <div className="flex items-center gap-1.5 text-[10px] font-black text-[#005ea6]">
                  <Clock className="w-3 h-3 text-orange-500" />
                  <span>{formatNoteTimestamp(entry.createdAt)}</span>
                </div>
                <p className="text-xs sm:text-sm text-gray-800 whitespace-pre-wrap leading-relaxed">
                  {entry.text}
                </p>
              </div>
            ))
          )}
        </div>

        {/* Add New Note Form */}
        <form
          onSubmit={handleSubmit}
          className="p-4 border-t border-gray-100 bg-white space-y-2.5"
        >
          <textarea
            rows={2}
            required
            placeholder="Write what was discussed on call or next follow-up..."
            value={newNoteText}
            onChange={(e) => setNewNoteText(e.target.value)}
            className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-3 focus:outline-none focus:border-[#005ea6]"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-gray-200 text-xs font-bold text-gray-600 cursor-pointer"
            >
              Close
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#005ea6] to-[#0c2340] text-white text-xs font-black shadow-sm cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Note</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
