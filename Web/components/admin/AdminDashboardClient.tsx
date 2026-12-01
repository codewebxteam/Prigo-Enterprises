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
} from "lucide-react";
import {
  SolarProductItem,
  CrmLead,
  RegisteredCustomer,
  getSolarProducts,
  saveSolarProducts,
  resetSolarProducts,
  getCrmLeads,
  saveCrmLeads,
  getRegisteredCustomers,
  saveRegisteredCustomers,
  registerCustomerFromFrontend,
} from "@/lib/adminStore";
import SolarProductsManager from "./SolarProductsManager";
import CrmPipelineManager from "./CrmPipelineManager";
import RegisteredCustomersManager from "./RegisteredCustomersManager";

type AdminTab = "overview" | "solar" | "crm" | "customers";

export default function AdminDashboardClient() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginEmail, setLoginEmail] = useState("admin@prigoenergy.com");
  const [loginPass, setLoginPass] = useState("prigo@2026");
  const [loginError, setLoginError] = useState("");

  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [solarProducts, setSolarProducts] = useState<SolarProductItem[]>([]);
  const [leads, setLeads] = useState<CrmLead[]>([]);
  const [customers, setCustomers] = useState<RegisteredCustomer[]>([]);
  const [toast, setToast] = useState<string>("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const auth = window.sessionStorage.getItem("prigo_admin_auth");
      if (auth === "true") setIsAuthenticated(true);
    }
    setSolarProducts(getSolarProducts());
    setLeads(getCrmLeads());
    setCustomers(getRegisteredCustomers());
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3200);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      loginEmail.trim().toLowerCase() === "admin@prigoenergy.com" &&
      loginPass === "prigo@2026"
    ) {
      setIsAuthenticated(true);
      setLoginError("");
      if (typeof window !== "undefined") {
        window.sessionStorage.setItem("prigo_admin_auth", "true");
      }
    } else {
      setLoginError("Invalid credentials. Use admin@prigoenergy.com / prigo@2026");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    if (typeof window !== "undefined") {
      window.sessionStorage.removeItem("prigo_admin_auth");
    }
  };

  const handleSaveSolar = (updated: SolarProductItem[]) => {
    setSolarProducts(updated);
    saveSolarProducts(updated);
    showToast("Solar catalog updated successfully!");
  };

  const handleResetSolar = () => {
    const defaults = resetSolarProducts();
    setSolarProducts(defaults);
    showToast("Solar catalog restored to defaults.");
  };

  const handleSaveLeads = (updated: CrmLead[]) => {
    setLeads(updated);
    saveCrmLeads(updated);
    showToast("CRM pipeline updated.");
  };

  const handleSaveCustomers = (updated: RegisteredCustomer[]) => {
    setCustomers(updated);
    saveRegisteredCustomers(updated);
    showToast("Registered customer records saved.");
  };

  const handleConvertLeadToCustomer = (lead: CrmLead) => {
    const updatedLeads = leads.map((l) =>
      l.id === lead.id ? { ...l, stage: "Converted" as const } : l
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
    });
    setCustomers(getRegisteredCustomers());
    showToast(`${lead.name} converted to Registered Customer!`);
  };

  // KPI Metrics
  const activeSolarCount = solarProducts.filter((p) => p.isActive).length;
  const openLeadsCount = leads.filter(
    (l) => l.stage !== "Converted" && l.stage !== "Lost"
  ).length;
  const pipelineValue = leads
    .filter((l) => l.stage !== "Lost")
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

            <div className="bg-blue-50/70 rounded-xl p-3 border border-blue-100 text-[11px] text-gray-600 text-center">
              Demo Credentials pre-filled: <strong>admin@prigoenergy.com</strong>{" "}
              / <strong>prigo@2026</strong>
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
          </div>

          <nav className="p-3 flex lg:flex-col gap-1.5 overflow-x-auto">
            <button
              onClick={() => setActiveTab("overview")}
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                activeTab === "overview"
                  ? "bg-[#005ea6] text-white shadow-md"
                  : "text-blue-100 hover:bg-white/10"
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Overview</span>
            </button>

            <button
              onClick={() => setActiveTab("solar")}
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                activeTab === "solar"
                  ? "bg-gradient-to-r from-[#F47721] to-[#e06616] text-white shadow-md"
                  : "text-blue-100 hover:bg-white/10"
              }`}
            >
              <Sun className="w-4 h-4" />
              <span>Solar Products ({solarProducts.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("crm")}
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                activeTab === "crm"
                  ? "bg-[#005ea6] text-white shadow-md"
                  : "text-blue-100 hover:bg-white/10"
              }`}
            >
              <Briefcase className="w-4 h-4" />
              <span>CRM Pipeline ({leads.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("customers")}
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                activeTab === "customers"
                  ? "bg-[#005ea6] text-white shadow-md"
                  : "text-blue-100 hover:bg-white/10"
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Registered Customers ({customers.length})</span>
            </button>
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
              {activeTab === "overview" && "Business Overview & Analytics"}
              {activeTab === "solar" && "Solar Products Upload & Catalog"}
              {activeTab === "crm" && "CRM Lead Pipeline & Follow-Ups"}
              {activeTab === "customers" && "Registered Customers Directory"}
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

        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              <div
                onClick={() => setActiveTab("solar")}
                className="bg-white rounded-2xl p-5 border border-gray-200 shadow-xs hover:shadow-md transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-gray-500">
                    Active Solar Systems
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                    <Sun className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-2xl font-black text-[#0c2340]">
                  {activeSolarCount}{" "}
                  <span className="text-xs font-semibold text-gray-400">
                    / {solarProducts.length} total
                  </span>
                </div>
                <div className="text-[11px] font-bold text-[#005ea6] mt-1">
                  Manage Solar Upload &amp; Pricing →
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

        {/* SOLAR PRODUCTS CRUD TAB */}
        {activeTab === "solar" && (
          <SolarProductsManager
            products={solarProducts}
            onSave={handleSaveSolar}
            onReset={handleResetSolar}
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
