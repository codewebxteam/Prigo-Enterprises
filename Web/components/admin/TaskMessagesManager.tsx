"use client";

import React, { useState } from "react";
import {
  Inbox,
  Send,
  FileEdit,
  BarChart3,
  Plus,
  Search,
  Trash2,
  CheckCircle2,
  Clock,
  X,
} from "lucide-react";
import {
  TeamMessage,
  MessageFolder,
  TaskStatus,
  formatNoteTimestamp,
} from "@/lib/adminStore";

interface TaskMessagesManagerProps {
  messages: TeamMessage[];
  onSaveMessages: (updated: TeamMessage[]) => void;
}

type MsgTab = MessageFolder | "Report";

export default function TaskMessagesManager({
  messages,
  onSaveMessages,
}: TaskMessagesManagerProps) {
  const [activeTab, setActiveTab] = useState<MsgTab>("Inbox");
  const [search, setSearch] = useState("");
  const [composeOpen, setComposeOpen] = useState(false);
  const [to, setTo] = useState("Er. Amit Tiwari (IT Team)");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [priority, setPriority] = useState<"Normal" | "High" | "Urgent">("Normal");

  const folderMessages = messages.filter((m) => {
    if (activeTab === "Report") return true;
    const matchesFolder = m.folder === activeTab;
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      m.title.toLowerCase().includes(q) ||
      m.body.toLowerCase().includes(q) ||
      m.from.toLowerCase().includes(q) ||
      m.to.toLowerCase().includes(q);
    return matchesFolder && matchesSearch;
  });

  const handleCompose = (folder: "Outbox" | "Draft") => {
    if (!title.trim() || !body.trim()) return;
    const next: TeamMessage = {
      id: `msg-${Date.now().toString().slice(-6)}`,
      folder,
      from: "Admin",
      to: to.trim() || "Team",
      title: title.trim(),
      body: body.trim(),
      priority,
      taskStatus: "Open",
      isRead: true,
      createdAt: new Date().toISOString(),
    };
    onSaveMessages([next, ...messages]);
    setComposeOpen(false);
    setTitle("");
    setBody("");
    setPriority("Normal");
    setActiveTab(folder);
  };

  const handleStatusChange = (id: string, taskStatus: TaskStatus) => {
    onSaveMessages(
      messages.map((m) => (m.id === id ? { ...m, taskStatus, isRead: true } : m))
    );
  };

  const inboxCount = messages.filter((m) => m.folder === "Inbox").length;
  const unreadCount = messages.filter((m) => m.folder === "Inbox" && !m.isRead).length;
  const outboxCount = messages.filter((m) => m.folder === "Outbox").length;
  const draftCount = messages.filter((m) => m.folder === "Draft").length;
  const completedCount = messages.filter((m) => m.taskStatus === "Completed").length;

  return (
    <div className="space-y-6">
      {/* 4 Sub-tabs matching sheet: Inbox, Outbox, Draft, Report */}
      <div className="bg-white p-2 rounded-2xl border border-gray-200 shadow-xs flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: "Inbox", label: `1. Inbox (${inboxCount})`, icon: Inbox },
            { id: "Outbox", label: `2. Outbox (${outboxCount})`, icon: Send },
            { id: "Draft", label: `3. Draft (${draftCount})`, icon: FileEdit },
            { id: "Report", label: "4. Report", icon: BarChart3 },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as MsgTab)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-[#0c2340] text-white shadow-sm"
                    : "text-gray-600 hover:bg-slate-100"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <button
          onClick={() => setComposeOpen(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#F47721] to-[#e06616] text-white text-xs font-black shadow-sm cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New Task / Message</span>
        </button>
      </div>

      {activeTab === "Report" ? (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl p-4 border border-gray-200">
              <div className="text-xs font-bold text-gray-500">Inbox (Unread)</div>
              <div className="text-2xl font-black text-[#0c2340] mt-1">
                {inboxCount}{" "}
                <span className="text-xs text-orange-600">({unreadCount} new)</span>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-gray-200">
              <div className="text-xs font-bold text-gray-500">Sent (Outbox)</div>
              <div className="text-2xl font-black text-[#005ea6] mt-1">
                {outboxCount}
              </div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-gray-200">
              <div className="text-xs font-bold text-gray-500">Drafts</div>
              <div className="text-2xl font-black text-gray-700 mt-1">
                {draftCount}
              </div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-gray-200">
              <div className="text-xs font-bold text-gray-500">Tasks Completed</div>
              <div className="text-2xl font-black text-emerald-700 mt-1">
                {completedCount}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-gray-200 text-[11px] font-black text-gray-500 uppercase">
                  <th className="py-3 px-4">Folder</th>
                  <th className="py-3 px-4">From / To</th>
                  <th className="py-3 px-4">Task / Subject</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Date &amp; Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {messages.map((m) => (
                  <tr key={m.id}>
                    <td className="py-3 px-4 font-black text-[#0c2340]">{m.folder}</td>
                    <td className="py-3 px-4 text-gray-600">
                      {m.from} → {m.to}
                    </td>
                    <td className="py-3 px-4 font-bold text-gray-800">{m.title}</td>
                    <td className="py-3 px-4 font-bold text-[#005ea6]">{m.taskStatus}</td>
                    <td className="py-3 px-4 text-gray-500">
                      {formatNoteTimestamp(m.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-xs">
            <div className="relative max-w-md">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={`Search ${activeTab}...`}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#005ea6]"
              />
            </div>
          </div>

          {folderMessages.length === 0 ? (
            <div className="bg-white rounded-2xl p-10 border border-dashed border-gray-300 text-center text-xs text-gray-500">
              No items in {activeTab}.
            </div>
          ) : (
            <div className="space-y-3">
              {folderMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`bg-white rounded-2xl p-5 border shadow-xs space-y-2.5 ${
                    !msg.isRead && msg.folder === "Inbox"
                      ? "border-[#005ea6] bg-blue-50/20"
                      : "border-gray-200"
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                            msg.priority === "Urgent"
                              ? "bg-red-100 text-red-700"
                              : msg.priority === "High"
                              ? "bg-orange-100 text-orange-700"
                              : "bg-slate-100 text-gray-600"
                          }`}
                        >
                          {msg.priority}
                        </span>
                        <span className="text-[11px] font-bold text-gray-500">
                          {msg.from} → {msg.to}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] text-gray-400">
                          <Clock className="w-3 h-3" />
                          {formatNoteTimestamp(msg.createdAt)}
                        </span>
                      </div>
                      <h4 className="text-sm sm:text-base font-black text-[#0c2340]">
                        {msg.title}
                      </h4>
                    </div>

                    <div className="flex items-center gap-2">
                      <select
                        value={msg.taskStatus}
                        onChange={(e) =>
                          handleStatusChange(msg.id, e.target.value as TaskStatus)
                        }
                        className="text-xs font-bold bg-slate-50 border border-gray-200 rounded-lg px-2.5 py-1.5"
                      >
                        <option value="Open">Open</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                      </select>

                      {msg.folder === "Draft" && (
                        <button
                          onClick={() =>
                            onSaveMessages(
                              messages.map((m) =>
                                m.id === msg.id ? { ...m, folder: "Outbox" } : m
                              )
                            )
                          }
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#005ea6] text-white text-xs font-bold cursor-pointer"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Send</span>
                        </button>
                      )}

                      <button
                        onClick={() =>
                          onSaveMessages(messages.filter((x) => x.id !== msg.id))
                        }
                        className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 whitespace-pre-wrap">
                    {msg.body}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* COMPOSE MODAL */}
      {composeOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-lg font-black text-[#0c2340]">
                Assign Task / Send Message
              </h3>
              <button
                onClick={() => setComposeOpen(false)}
                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    To (Team / Staff)
                  </label>
                  <input
                    type="text"
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Priority
                  </label>
                  <select
                    value={priority}
                    onChange={(e) =>
                      setPriority(e.target.value as "Normal" | "High" | "Urgent")
                    }
                    className="w-full text-xs sm:text-sm font-bold bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                  >
                    <option value="Normal">Normal</option>
                    <option value="High">High</option>
                    <option value="Urgent">Urgent</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Task / Subject *
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Message Details *
                </label>
                <textarea
                  rows={3}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                />
              </div>
              <div className="flex justify-end gap-2 pt-3 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => handleCompose("Draft")}
                  className="px-4 py-2 rounded-xl border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50 cursor-pointer"
                >
                  Save as Draft
                </button>
                <button
                  type="button"
                  onClick={() => handleCompose("Outbox")}
                  className="px-5 py-2 rounded-xl bg-[#005ea6] text-white text-xs font-black cursor-pointer"
                >
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
