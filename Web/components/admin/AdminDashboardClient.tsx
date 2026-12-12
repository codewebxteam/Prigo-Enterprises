"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Sun,
  Users,
  Briefcase,
  LogOut,
  ArrowLeft,
  ShieldCheck,
  TrendingUp,
  IndianRupee,
  CheckCircle2,
  Lock,
  Sparkles,
  Phone,
  Droplets,
  Zap,
  Cpu,
  Megaphone,
  Wrench,
  CalendarClock,
  BookOpen,
  Mail,
  Layers,
} from "lucide-react";
import {
  ElectricalCategoryItem,
  ElectricalProductItem,
  CrmLead,
  RegisteredCustomer,
  ItTeamCase,
  MarketingLead,
  ServiceTicket,
  AmcTicket,
  DayBookEntry,
  TeamMessage,
  ErpAccountEntry,
  ErpSaleItem,
  ErpPurchaseItem,
  ErpInventoryItem,
  ErpSupplier,
  AdminUser,
  ROLE_PERMISSIONS,
  AdminModuleKey,
  getElectricalCategories,
  saveElectricalCategories,
  resetElectricalCategories,
  getElectricalProducts,
  saveElectricalProducts,
  resetElectricalProducts,
  getCrmLeads,
  saveCrmLeads,
  getRegisteredCustomers,
  saveRegisteredCustomers,
  registerCustomerFromFrontend,
  getItTeamCases,
  saveItTeamCases,
  addItTeamCase,
  getMarketingLeads,
  saveMarketingLeads,
  getServiceTickets,
  saveServiceTickets,
  getAmcTickets,
  saveAmcTickets,
  getDayBookEntries,
  saveDayBookEntries,
  getTeamMessages,
  saveTeamMessages,
  getErpAccounts,
  saveErpAccounts,
  getErpSales,
  saveErpSales,
  getErpPurchases,
  saveErpPurchases,
  getErpInventory,
  saveErpInventory,
  getErpSuppliers,
  saveErpSuppliers,
  getAdminUsers,
  saveAdminUsers,
  resetAllAdminData,
} from "@/lib/adminStore";
import ElectricalCatalogManager from "./ElectricalCatalogManager";
import CrmPipelineManager from "./CrmPipelineManager";
import RegisteredCustomersManager from "./RegisteredCustomersManager";
import ItTeamManager from "./ItTeamManager";
import MarketingManager from "./MarketingManager";
import ServiceManager from "./ServiceManager";
import AmcManager from "./AmcManager";
import DayBookManager from "./DayBookManager";
import TaskMessagesManager from "./TaskMessagesManager";
import ErpManager from "./ErpManager";
import AdminControlManager from "./AdminControlManager";

type AdminTab =
  | "crm"
  | "erp"
  | "service"
  | "it_team"
  | "marketing"
  | "amc"
  | "overview"
  | "electrical"
  | "customers"
  | "daybook"
  | "messages";

export default function AdminDashboardClient() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<AdminUser | null>(null);
  const [loginEmail, setLoginEmail] = useState("admin@prigoenergy.com");
  const [loginPass, setLoginPass] = useState("prigo@2026");
  const [loginError, setLoginError] = useState("");

  const [activeTab, setActiveTab] = useState<AdminTab>("crm");
  const [electricalCategories, setElectricalCategories] = useState<ElectricalCategoryItem[]>([]);
  const [electricalProducts, setElectricalProducts] = useState<ElectricalProductItem[]>([]);
  const [leads, setLeads] = useState<CrmLead[]>([]);
  const [customers, setCustomers] = useState<RegisteredCustomer[]>([]);
  const [itCases, setItCases] = useState<ItTeamCase[]>([]);
  const [marketingLeads, setMarketingLeads] = useState<MarketingLead[]>([]);
  const [serviceTickets, setServiceTickets] = useState<ServiceTicket[]>([]);
  const [amcTickets, setAmcTickets] = useState<AmcTicket[]>([]);
  const [dayBookEntries, setDayBookEntries] = useState<DayBookEntry[]>([]);
  const [teamMessages, setTeamMessages] = useState<TeamMessage[]>([]);
  const [erpAccounts, setErpAccounts] = useState<ErpAccountEntry[]>([]);
  const [erpSales, setErpSales] = useState<ErpSaleItem[]>([]);
  const [erpPurchases, setErpPurchases] = useState<ErpPurchaseItem[]>([]);
  const [erpInventory, setErpInventory] = useState<ErpInventoryItem[]>([]);
  const [erpSuppliers, setErpSuppliers] = useState<ErpSupplier[]>([]);
  const [adminUsers, setAdminUsers] = useState<AdminUser[]>([]);
  const [toast, setToast] = useState<string>("");

  const loadAllState = () => {
    setElectricalCategories(getElectricalCategories());
    setElectricalProducts(getElectricalProducts());
    setLeads(getCrmLeads());
    setCustomers(getRegisteredCustomers());
    setItCases(getItTeamCases());
    setMarketingLeads(getMarketingLeads());
    setServiceTickets(getServiceTickets());
    setAmcTickets(getAmcTickets());
    setDayBookEntries(getDayBookEntries());
    setTeamMessages(getTeamMessages());
    setErpAccounts(getErpAccounts());
    setErpSales(getErpSales());
    setErpPurchases(getErpPurchases());
    setErpInventory(getErpInventory());
    setErpSuppliers(getErpSuppliers());
    setAdminUsers(getAdminUsers());
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const auth = window.sessionStorage.getItem("prigo_admin_auth");
      const savedUserRaw = window.sessionStorage.getItem("prigo_admin_user");
      if (auth === "true") {
        setIsAuthenticated(true);
        if (savedUserRaw) {
          try {
            const parsed = JSON.parse(savedUserRaw) as AdminUser;
            setCurrentUser(parsed);
            const allowed = ROLE_PERMISSIONS[parsed.role] || ROLE_PERMISSIONS.Admin;
            if (allowed.length > 0) setActiveTab(allowed[0]);
          } catch {
            // fallback
          }
        }
      }
    }
    loadAllState();
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3200);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const emailLower = loginEmail.trim().toLowerCase();
    const usersList = adminUsers.length ? adminUsers : getAdminUsers();
    const matchedUser = usersList.find(
      (u) =>
        u.email.toLowerCase() === emailLower &&
        (u.password || "prigo@2026") === loginPass
    );

    if (matchedUser) {
      if (!matchedUser.isActive) {
        setLoginError("This staff account is currently disabled by Admin.");
        return;
      }
      setIsAuthenticated(true);
      setCurrentUser(matchedUser);
      setLoginError("");
      const allowed = ROLE_PERMISSIONS[matchedUser.role] || ROLE_PERMISSIONS.Admin;
      if (allowed.length > 0) setActiveTab(allowed[0]);
      if (typeof window !== "undefined") {
        window.sessionStorage.setItem("prigo_admin_auth", "true");
        window.sessionStorage.setItem("prigo_admin_user", JSON.stringify(matchedUser));
      }
    } else {
      setLoginError("Invalid email or password. Try a quick role button below.");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    if (typeof window !== "undefined") {
      window.sessionStorage.removeItem("prigo_admin_auth");
      window.sessionStorage.removeItem("prigo_admin_user");
    }
  };

  const handleSaveLeads = (updated: CrmLead[]) => {
    setLeads(updated);
    saveCrmLeads(updated);
    showToast("CRM pipeline updated.");
  };

  const handleSaveCustomers = (updated: RegisteredCustomer[]) => {
    setCustomers(updated);
    saveRegisteredCustomers(updated);
    showToast("Client records saved.");
  };

  const handleConvertLeadToCustomer = (lead: CrmLead) => {
    const updatedLeads = leads.map((l) =>
      l.id === lead.id ? { ...l, stage: "Deal Close" as const } : l
    );
    setLeads(updatedLeads);
    saveCrmLeads(updatedLeads);

    registerCustomerFromFrontend({
      name: lead.name,
      phone: lead.phone,
      email: lead.email,
      address: lead.address,
      vertical: lead.vertical,
      registeredProduct: lead.interestedProduct,
      quotationRef: `MKJ-CONV-${new Date().getFullYear()}-${Math.floor(
        1000 + Math.random() * 9000
      )}`,
      totalAmount: lead.estimatedValue,
      notes: lead.notes,
      noteLogs: lead.noteLogs,
      workStatus: "Work Started",
    });
    setCustomers(getRegisteredCustomers());

    if (lead.vertical === "Solar" || lead.vertical === "Hybrid electric") {
      addItTeamCase({
        customerName: lead.name,
        phone: lead.phone,
        address: lead.address,
        projectTitle: lead.interestedProduct,
        systemKw: lead.interestedProduct.match(/\d+(\.\d+)?\s*kW/i)?.[0] || "3 kW",
        stage: "Raw",
        assignedTo: "IT & Portal Desk",
        notes: lead.notes || "Auto-created from CRM Deal Close.",
        noteLogs: lead.noteLogs,
      });
      setItCases(getItTeamCases());
    }

    showToast(
      lead.vertical === "Solar" || lead.vertical === "Hybrid electric"
        ? `${lead.name} moved to Customers & IT Team!`
        : `${lead.name} moved to Customers!`
    );
  };

  const handleSaveItCases = (updated: ItTeamCase[]) => {
    setItCases(updated);
    saveItTeamCases(updated);
    showToast("IT Team pipeline updated.");
  };

  const handleSaveMarketingLeads = (updated: MarketingLead[]) => {
    setMarketingLeads(updated);
    saveMarketingLeads(updated);
    showToast("Marketing pipeline updated.");
  };

  const handleMarketingMaturity = (lead: MarketingLead) => {
    const updated = marketingLeads.map((l) =>
      l.id === lead.id ? { ...l, stage: "Maturity" as const } : l
    );
    setMarketingLeads(updated);
    saveMarketingLeads(updated);

    registerCustomerFromFrontend({
      name: lead.name,
      phone: lead.phone,
      address: lead.address,
      vertical: lead.vertical,
      registeredProduct: lead.projectDetails,
      quotationRef: `MKJ-MKT-${new Date().getFullYear()}-${Math.floor(
        1000 + Math.random() * 9000
      )}`,
      totalAmount: lead.estimatedValue,
      notes: lead.notes,
      noteLogs: lead.noteLogs,
      workStatus: "Work Started",
    });
    setCustomers(getRegisteredCustomers());

    if (lead.vertical === "Solar" || lead.vertical === "Hybrid electric") {
      addItTeamCase({
        customerName: lead.name,
        phone: lead.phone,
        address: lead.address,
        projectTitle: lead.projectDetails,
        systemKw: lead.projectDetails.match(/\d+(\.\d+)?\s*kW/i)?.[0] || "5 kW",
        stage: "Raw",
        assignedTo: "IT & Portal Desk",
        notes: lead.notes || "Auto-created from Marketing Maturity.",
        noteLogs: lead.noteLogs,
      });
      setItCases(getItTeamCases());
    }

    showToast(`${lead.name} matured & moved to Customers!`);
  };

  // KPI Metrics
  const solarEnquiryCount = leads.filter((l) => l.vertical === "Solar").length;
  const roEnquiryCount = leads.filter((l) => l.vertical === "RO & Water").length;
  const openLeadsCount = leads.filter(
    (l) =>
      l.stage !== "Deal Close" &&
      l.stage !== "Converted" &&
      l.stage !== "Not Interested" &&
      l.stage !== "Lost"
  ).length;
  const pipelineValue = leads
    .filter((l) => l.stage !== "Not Interested" && l.stage !== "Lost")
    .reduce((sum, l) => sum + (l.estimatedValue || 0), 0);
  const totalCustomerRevenue = customers.reduce(
    (sum, c) => sum + (c.totalAmount || 0),
    0
  );

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#07192f] via-[#0c2340] to-[#005ea6] flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-white/20">
          <div className="text-center mb-6">
            <div className="w-14 h-14 rounded-2xl bg-blue-50 text-[#005ea6] flex items-center justify-center mx-auto mb-3 shadow-xs">
              <Lock className="w-7 h-7" />
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest text-orange-600">
              MK Jantabazar Equipment Pvt. Ltd.
            </span>
            <h1 className="text-2xl font-black text-[#0c2340] mt-1">
              Prigo Admin &amp; CRM Portal
            </h1>
            <p className="text-xs text-gray-500 mt-1">
              Manage Solar Products, CRM Leads &amp; Registered Customers
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full text-sm bg-slate-50 border border-gray-200 rounded-xl p-3 focus:outline-none focus:border-[#005ea6]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                className="w-full text-sm bg-slate-50 border border-gray-200 rounded-xl p-3 focus:outline-none focus:border-[#005ea6]"
              />
            </div>

            {loginError && (
              <p className="text-xs font-bold text-red-600 bg-red-50 border border-red-200 rounded-xl p-2.5">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#F47721] to-[#e06616] hover:from-[#e06616] hover:to-[#cb570d] text-white font-black text-sm shadow-lg cursor-pointer"
            >
              Sign In to Admin Panel
            </button>

            <div className="bg-blue-50/70 rounded-xl p-3 border border-blue-100 text-[11px] text-gray-600 space-y-2">
              <div className="text-center font-bold text-[#0c2340]">
                Quick Staff Role Login (Password: prigo@2026)
              </div>
              <div className="flex flex-wrap justify-center gap-1.5">
                {(adminUsers.length ? adminUsers : getAdminUsers())
                  .filter((u) => u.isActive)
                  .slice(0, 4)
                  .map((u) => (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => {
                        setLoginEmail(u.email);
                        setLoginPass(u.password || "prigo@2026");
                        setLoginError("");
                      }}
                      className="px-2.5 py-1 rounded-lg bg-white border border-blue-200 text-[10px] font-black text-[#005ea6] hover:bg-blue-100 cursor-pointer"
                    >
                      {u.role} ({u.name.split(" ")[0]})
                    </button>
                  ))}
              </div>
            </div>

            <div className="text-center pt-2">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#005ea6] hover:underline"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Prigo Storefront</span>
              </Link>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#0c2340] text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2 text-xs font-bold border border-white/10 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}

      {/* SIDEBAR (Desktop) */}
      <aside className="w-full lg:w-68 bg-[#0c2340] text-white flex-shrink-0 flex flex-col justify-between">
        <div>
          <div className="p-5 border-b border-white/10">
            <div className="flex items-center gap-2 text-orange-400 text-[10px] font-black uppercase tracking-widest mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Admin Control Center</span>
            </div>
            <h2 className="text-lg font-black tracking-tight">
              PRIGO <span className="text-orange-400">ENTERPRISES</span>
            </h2>
            <p className="text-[11px] text-blue-200/80">
              MK Jantabazar Equipment Pvt. Ltd.
            </p>
            {currentUser && (
              <div className="mt-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 text-[10px] font-black text-emerald-300">
                <span>{currentUser.name}</span>
                <span className="text-orange-300">• {currentUser.role}</span>
              </div>
            )}
          </div>

          <nav className="p-3 flex lg:flex-col gap-1.5 overflow-x-auto">
            {[
              { id: "crm", label: `1. CRM (${leads.length})`, icon: Briefcase },
              { id: "erp", label: `2. ERP (${erpSales.length})`, icon: Layers },
              { id: "service", label: `3. Service (${serviceTickets.length})`, icon: Wrench },
              { id: "it_team", label: `4. IT Team (${itCases.length})`, icon: Cpu },
              { id: "marketing", label: `5. Marketing (${marketingLeads.length})`, icon: Megaphone },
              { id: "amc", label: `6. AMC (${amcTickets.length})`, icon: CalendarClock },
              { id: "overview", label: "7. Admin / Overview", icon: LayoutDashboard },
              { id: "customers", label: `8. Customers (${customers.length})`, icon: Users },
              { id: "daybook", label: `9. Day Book (${dayBookEntries.length})`, icon: BookOpen },
              { id: "messages", label: `10. Task / Messages (${teamMessages.length})`, icon: Mail },
              { id: "electrical", label: `Electrical Catalog (${electricalProducts.length})`, icon: Zap },
            ]
              .filter((item) => {
                const allowed = currentUser
                  ? ROLE_PERMISSIONS[currentUser.role]
                  : ROLE_PERMISSIONS.Admin;
                return allowed.includes(item.id as AdminModuleKey);
              })
              .map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as AdminTab)}
                  className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? "bg-gradient-to-r from-[#F47721] to-[#e06616] text-white shadow-md"
                      : "text-blue-100 hover:bg-white/10"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    <span>{item.label}</span>
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden lg:block p-4 border-t border-white/10 space-y-2">
          <Link
            href="/solar"
            className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>View Live Solar Store</span>
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-200 text-xs font-bold transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-[#0c2340]">
              {activeTab === "crm" && "1. CRM — Solar & RO Lead Pipeline"}
              {activeTab === "erp" && "2. ERP — Accounts, Sales, Purchase & Inventory"}
              {activeTab === "service" && "3. Service — Field Ticket Tracker"}
              {activeTab === "it_team" && "4. IT Team — Login, Bank, Installation, DISCOM & Subsidy"}
              {activeTab === "marketing" && "5. Marketing — Lead to Maturity Pipeline"}
              {activeTab === "amc" && "6. AMC — Service Punch & Schedule"}
              {activeTab === "overview" && "7. Admin — Business Overview & Analytics"}
              {activeTab === "customers" && "8. Customers — Solar, RO & Hybrid Electric"}
              {activeTab === "daybook" && "9. Day Book / Diary"}
              {activeTab === "messages" && "10. Task / Messages"}
              {activeTab === "electrical" && "Electrical & Appliances Upload & Catalog"}
            </h1>
            <p className="text-xs text-gray-500 font-medium">
              Frontend localStorage workspace • Changes sync across Solar, RO &amp; Contact forms
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Storefront</span>
            </Link>
            <button
              onClick={handleLogout}
              className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-50 text-red-600 text-xs font-bold cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 7. ADMIN / OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            <AdminControlManager
              leads={leads}
              customers={customers}
              itCases={itCases}
              serviceTickets={serviceTickets}
              amcTickets={amcTickets}
              erpSales={erpSales}
              users={adminUsers}
              onSaveUsers={(updated) => {
                setAdminUsers(updated);
                saveAdminUsers(updated);
                showToast("Admin users updated.");
              }}
              onResetAll={() => {
                resetAllAdminData();
                loadAllState();
                showToast("All application panel data reset to defaults.");
              }}
            />
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              <div
                onClick={() => setActiveTab("crm")}
                className="bg-white rounded-2xl p-5 border border-gray-200 shadow-xs hover:shadow-md transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-gray-500">
                    Solar &amp; RO Enquiries
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                    <Sun className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-2xl font-black text-[#0c2340]">
                  {solarEnquiryCount}{" "}
                  <span className="text-xs font-semibold text-gray-400">
                    Solar • {roEnquiryCount} RO
                  </span>
                </div>
                <div className="text-[11px] font-bold text-[#005ea6] mt-1">
                  View Solar Enquiries →
                </div>
              </div>

              <div
                onClick={() => setActiveTab("crm")}
                className="bg-white rounded-2xl p-5 border border-gray-200 shadow-xs hover:shadow-md transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-gray-500">
                    Active CRM Leads
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#005ea6] flex items-center justify-center">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-2xl font-black text-[#0c2340]">
                  {openLeadsCount}{" "}
                  <span className="text-xs font-semibold text-gray-400">
                    / {leads.length} total
                  </span>
                </div>
                <div className="text-[11px] font-bold text-orange-600 mt-1">
                  Open Lead Pipeline →
                </div>
              </div>

              <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-xs">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-gray-500">
                    CRM Pipeline Value
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <IndianRupee className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-2xl font-black text-[#0c2340]">
                  ₹{pipelineValue.toLocaleString("en-IN")}
                </div>
                <div className="text-[11px] font-semibold text-gray-400 mt-1">
                  Active inquiries &amp; quotes
                </div>
              </div>

              <div
                onClick={() => setActiveTab("customers")}
                className="bg-white rounded-2xl p-5 border border-gray-200 shadow-xs hover:shadow-md transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-gray-500">
                    Registered Customers
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-2xl font-black text-[#0c2340]">
                  {customers.length}
                </div>
                <div className="text-[11px] font-bold text-emerald-700 mt-1">
                  ₹{totalCustomerRevenue.toLocaleString("en-IN")} total value
                </div>
              </div>
            </div>

            {/* Recent Leads & Customers */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {/* Recent Leads */}
              <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-xs">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-black text-[#0c2340] uppercase tracking-wider">
                    Recent CRM Leads
                  </h3>
                  <button
                    onClick={() => setActiveTab("crm")}
                    className="text-xs font-bold text-[#005ea6] hover:underline cursor-pointer"
                  >
                    View All
                  </button>
                </div>
                <div className="space-y-3">
                  {leads.slice(0, 4).map((l) => (
                    <div
                      key={l.id}
                      className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-gray-100"
                    >
                      <div>
                        <div className="text-xs font-black text-[#0c2340]">
                          {l.name}{" "}
                          <span className="text-[10px] font-bold text-[#005ea6] ml-1">
                            ({l.vertical})
                          </span>
                        </div>
                        <div className="text-[11px] text-gray-500">
                          {l.interestedProduct}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs font-black text-[#0c2340]">
                          ₹{l.estimatedValue.toLocaleString("en-IN")}
                        </div>
                        <span className="text-[10px] font-bold text-orange-600">
                          {l.stage}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Registered Customers */}
              <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-xs">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-black text-[#0c2340] uppercase tracking-wider">
                    Recently Registered Customers
                  </h3>
                  <button
                    onClick={() => setActiveTab("customers")}
                    className="text-xs font-bold text-[#005ea6] hover:underline cursor-pointer"
                  >
                    View Directory
                  </button>
                </div>
                <div className="space-y-3">
                  {customers.slice(0, 4).map((c) => (
                    <div
                      key={c.id}
                      className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-gray-100"
                    >
                      <div>
                        <div className="text-xs font-black text-[#0c2340]">
                          {c.name}{" "}
                          <span className="text-[10px] font-bold text-gray-400">
                            • {c.customerId}
                          </span>
                        </div>
                        <div className="text-[11px] text-gray-500 flex items-center gap-1.5">
                          <Phone className="w-3 h-3 text-[#005ea6]" />
                          <span>{c.phone}</span>
                          <span>• {c.registeredProduct}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs font-black text-emerald-700">
                          ₹{c.totalAmount.toLocaleString("en-IN")}
                        </div>
                        <div className="text-[10px] text-gray-400">
                          {c.registrationDate}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. SERVICE TAB */}
        {activeTab === "service" && (
          <ServiceManager
            tickets={serviceTickets}
            onSaveTickets={(updated) => {
              setServiceTickets(updated);
              saveServiceTickets(updated);
              showToast("Service tickets updated.");
            }}
          />
        )}

        {/* 4. IT TEAM TAB */}
        {activeTab === "it_team" && (
          <ItTeamManager cases={itCases} onSaveCases={handleSaveItCases} />
        )}

        {/* 5. MARKETING TAB */}
        {activeTab === "marketing" && (
          <MarketingManager
            leads={marketingLeads}
            onSaveLeads={handleSaveMarketingLeads}
            onMaturityConvert={handleMarketingMaturity}
          />
        )}

        {/* 6. AMC TAB */}
        {activeTab === "amc" && (
          <AmcManager
            tickets={amcTickets}
            onSaveTickets={(updated) => {
              setAmcTickets(updated);
              saveAmcTickets(updated);
              showToast("AMC tickets updated.");
            }}
          />
        )}

        {/* 9. DAY BOOK / DIARY TAB */}
        {activeTab === "daybook" && (
          <DayBookManager
            entries={dayBookEntries}
            onSaveEntries={(updated) => {
              setDayBookEntries(updated);
              saveDayBookEntries(updated);
              showToast("Day Book saved.");
            }}
          />
        )}

        {/* 10. TASK / MESSAGES TAB */}
        {activeTab === "messages" && (
          <TaskMessagesManager
            messages={teamMessages}
            onSaveMessages={(updated) => {
              setTeamMessages(updated);
              saveTeamMessages(updated);
              showToast("Messages & Tasks updated.");
            }}
          />
        )}

        {/* 2. ERP TAB */}
        {activeTab === "erp" && (
          <ErpManager
            accounts={erpAccounts}
            onSaveAccounts={(updated) => {
              setErpAccounts(updated);
              saveErpAccounts(updated);
              showToast("ERP Accounts updated.");
            }}
            sales={erpSales}
            onSaveSales={(updated) => {
              setErpSales(updated);
              saveErpSales(updated);
              showToast("ERP Sales updated.");
            }}
            purchases={erpPurchases}
            onSavePurchases={(updated) => {
              setErpPurchases(updated);
              saveErpPurchases(updated);
              showToast("ERP Purchases updated.");
            }}
            inventory={erpInventory}
            onSaveInventory={(updated) => {
              setErpInventory(updated);
              saveErpInventory(updated);
              showToast("ERP Inventory updated.");
            }}
            suppliers={erpSuppliers}
            onSaveSuppliers={(updated) => {
              setErpSuppliers(updated);
              saveErpSuppliers(updated);
              showToast("ERP Suppliers updated.");
            }}
          />
        )}

        {/* ELECTRICAL & APPLIANCES CRUD TAB */}
        {activeTab === "electrical" && (
          <ElectricalCatalogManager
            categories={electricalCategories}
            onSaveCategories={(updated) => {
              setElectricalCategories(updated);
              saveElectricalCategories(updated);
              showToast("Electrical categories updated!");
            }}
            onResetCategories={() => {
              const defs = resetElectricalCategories();
              setElectricalCategories(defs);
              showToast("Electrical categories restored to defaults.");
            }}
            products={electricalProducts}
            onSaveProducts={(updated) => {
              setElectricalProducts(updated);
              saveElectricalProducts(updated);
              showToast("Electrical products updated!");
            }}
            onResetProducts={() => {
              const defs = resetElectricalProducts();
              setElectricalProducts(defs);
              showToast("Electrical products restored to defaults.");
            }}
          />
        )}

        {/* CRM PIPELINE TAB */}
        {activeTab === "crm" && (
          <CrmPipelineManager
            leads={leads}
            onSaveLeads={handleSaveLeads}
            onConvertToCustomer={handleConvertLeadToCustomer}
          />
        )}

        {/* REGISTERED CUSTOMERS TAB */}
        {activeTab === "customers" && (
          <RegisteredCustomersManager
            customers={customers}
            onSaveCustomers={handleSaveCustomers}
          />
        )}
      </main>
    </div>
  );
}
