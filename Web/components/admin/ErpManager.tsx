"use client";

import React, { useState } from "react";
import {
  Wallet,
  TrendingUp,
  ShoppingBag,
  Boxes,
  Truck,
  BarChart3,
  Plus,
  Trash2,
  Phone,
  Download,
  AlertTriangle,
} from "lucide-react";
import {
  ErpAccountEntry,
  ErpSaleItem,
  ErpPurchaseItem,
  ErpInventoryItem,
  ErpSupplier,
  CrmVertical,
} from "@/lib/adminStore";
import { downloadErpPdfReport } from "@/lib/adminPdfReports";

interface ErpManagerProps {
  accounts: ErpAccountEntry[];
  onSaveAccounts: (items: ErpAccountEntry[]) => void;
  sales: ErpSaleItem[];
  onSaveSales: (items: ErpSaleItem[]) => void;
  purchases: ErpPurchaseItem[];
  onSavePurchases: (items: ErpPurchaseItem[]) => void;
  inventory: ErpInventoryItem[];
  onSaveInventory: (items: ErpInventoryItem[]) => void;
  suppliers: ErpSupplier[];
  onSaveSuppliers: (items: ErpSupplier[]) => void;
}

type ErpTab =
  | "Accounts"
  | "Sales"
  | "Purchase"
  | "Inventory"
  | "Suppliers"
  | "Report";

export default function ErpManager({
  accounts,
  onSaveAccounts,
  sales,
  onSaveSales,
  purchases,
  onSavePurchases,
  inventory,
  onSaveInventory,
  suppliers,
  onSaveSuppliers,
}: ErpManagerProps) {
  const [tab, setTab] = useState<ErpTab>("Accounts");

  // Quick add forms
  const [accForm, setAccForm] = useState<Omit<ErpAccountEntry, "id">>({
    type: "Credit",
    party: "",
    description: "",
    amount: 0,
    mode: "UPI",
    date: new Date().toISOString().split("T")[0],
  });

  const [saleForm, setSaleForm] = useState<Omit<ErpSaleItem, "id">>({
    invoiceNo: `INV-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
    customerName: "",
    vertical: "Solar",
    itemName: "",
    qty: 1,
    amount: 0,
    paymentStatus: "Paid",
    date: new Date().toISOString().split("T")[0],
  });

  const [purForm, setPurForm] = useState<Omit<ErpPurchaseItem, "id">>({
    billNo: `PUR-${Math.floor(1000 + Math.random() * 9000)}`,
    supplierName: "",
    itemName: "",
    qty: 1,
    amount: 0,
    status: "Paid",
    date: new Date().toISOString().split("T")[0],
  });

  const [invForm, setInvForm] = useState<Omit<ErpInventoryItem, "id" | "updatedAt">>({
    sku: "",
    name: "",
    category: "Solar",
    stockQty: 0,
    minStock: 5,
    unitPrice: 0,
  });

  const [supForm, setSupForm] = useState<Omit<ErpSupplier, "id">>({
    companyName: "",
    contactPerson: "",
    phone: "",
    city: "",
    category: "Solar",
    gstin: "",
  });

  const totalCredit = accounts
    .filter((a) => a.type === "Credit")
    .reduce((s, a) => s + a.amount, 0);
  const totalDebit = accounts
    .filter((a) => a.type === "Debit")
    .reduce((s, a) => s + a.amount, 0);
  const totalSales = sales.reduce((s, x) => s + x.amount, 0);
  const totalPurchases = purchases.reduce((s, x) => s + x.amount, 0);
  const totalStockValue = inventory.reduce(
    (s, i) => s + i.stockQty * i.unitPrice,
    0
  );
  const lowStockItems = inventory.filter((i) => i.stockQty <= i.minStock);

  const exportErpReport = () => {
    const rows = [
      ["Section", "Metric", "Value (INR / Count)"],
      ["Accounts", "Total Credit", String(totalCredit)],
      ["Accounts", "Total Debit", String(totalDebit)],
      ["Accounts", "Net Cashflow", String(totalCredit - totalDebit)],
      ["Sales", "Total Sales Revenue", String(totalSales)],
      ["Purchase", "Total Purchases", String(totalPurchases)],
      ["Inventory", "Total Stock Valuation", String(totalStockValue)],
      ["Inventory", "Low Stock Alerts", String(lowStockItems.length)],
    ];
    const csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Prigo_ERP_Report_${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* 6 ERP Sub-tabs matching sheet */}
      <div className="bg-white p-2 rounded-2xl border border-gray-200 shadow-xs flex flex-wrap gap-1.5">
        {[
          { id: "Accounts", label: "1. Accounts", icon: Wallet },
          { id: "Sales", label: `2. Sales (${sales.length})`, icon: TrendingUp },
          { id: "Purchase", label: `3. Purchase (${purchases.length})`, icon: ShoppingBag },
          { id: "Inventory", label: `4. Inventory (${inventory.length})`, icon: Boxes },
          { id: "Suppliers", label: `5. Suppliers (${suppliers.length})`, icon: Truck },
          { id: "Report", label: "6. Report", icon: BarChart3 },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id as ErpTab)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                tab === item.id
                  ? "bg-[#0c2340] text-white shadow-sm"
                  : "text-gray-600 hover:bg-slate-100"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. ACCOUNTS */}
      {tab === "Accounts" && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl p-5 border border-gray-200">
              <div className="text-xs font-bold text-gray-500">Total Credit (In)</div>
              <div className="text-2xl font-black text-emerald-700 mt-1">
                ₹{totalCredit.toLocaleString("en-IN")}
              </div>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-gray-200">
              <div className="text-xs font-bold text-gray-500">Total Debit (Out)</div>
              <div className="text-2xl font-black text-red-600 mt-1">
                ₹{totalDebit.toLocaleString("en-IN")}
              </div>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-gray-200">
              <div className="text-xs font-bold text-gray-500">Net Balance</div>
              <div className="text-2xl font-black text-[#0c2340] mt-1">
                ₹{(totalCredit - totalDebit).toLocaleString("en-IN")}
              </div>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!accForm.party.trim() || !accForm.amount) return;
              onSaveAccounts([
                { ...accForm, id: `acc-${Date.now().toString().slice(-6)}` },
                ...accounts,
              ]);
              setAccForm({
                type: "Credit",
                party: "",
                description: "",
                amount: 0,
                mode: "UPI",
                date: new Date().toISOString().split("T")[0],
              });
            }}
            className="bg-white rounded-2xl p-4 border border-gray-200 grid grid-cols-1 sm:grid-cols-6 gap-3 items-end"
          >
            <div>
              <label className="block text-[11px] font-bold text-gray-600 mb-1">Type</label>
              <select
                value={accForm.type}
                onChange={(e) =>
                  setAccForm({ ...accForm, type: e.target.value as "Credit" | "Debit" })
                }
                className="w-full text-xs font-bold bg-slate-50 border border-gray-200 rounded-xl p-2.5"
              >
                <option value="Credit">Credit (In)</option>
                <option value="Debit">Debit (Out)</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-gray-600 mb-1">Party Name *</label>
              <input
                type="text"
                required
                value={accForm.party}
                onChange={(e) => setAccForm({ ...accForm, party: e.target.value })}
                className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-2.5"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-bold text-gray-600 mb-1">Description</label>
              <input
                type="text"
                value={accForm.description}
                onChange={(e) => setAccForm({ ...accForm, description: e.target.value })}
                className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-2.5"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-gray-600 mb-1">Amount (₹) *</label>
              <input
                type="number"
                required
                min={1}
                value={accForm.amount}
                onChange={(e) =>
                  setAccForm({ ...accForm, amount: Number(e.target.value) || 0 })
                }
                className="w-full text-xs font-bold bg-slate-50 border border-gray-200 rounded-xl p-2.5"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1 py-2.5 px-4 rounded-xl bg-[#005ea6] text-white text-xs font-black cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Entry</span>
            </button>
          </form>

          <div className="bg-white rounded-2xl border border-gray-200 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-gray-200 text-[11px] font-black text-gray-500 uppercase">
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Type</th>
                  <th className="py-3 px-4">Party &amp; Description</th>
                  <th className="py-3 px-4">Mode</th>
                  <th className="py-3 px-4">Amount</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {accounts.map((a) => (
                  <tr key={a.id}>
                    <td className="py-3 px-4 text-gray-500">{a.date}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                          a.type === "Credit"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-red-50 text-red-600"
                        }`}
                      >
                        {a.type}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-black text-[#0c2340]">{a.party}</div>
                      <div className="text-gray-500">{a.description}</div>
                    </td>
                    <td className="py-3 px-4 font-semibold">{a.mode}</td>
                    <td className="py-3 px-4 font-black text-[#0c2340]">
                      ₹{a.amount.toLocaleString("en-IN")}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() =>
                          onSaveAccounts(accounts.filter((x) => x.id !== a.id))
                        }
                        className="p-1.5 rounded-lg bg-red-50 text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 2. SALES */}
      {tab === "Sales" && (
        <div className="space-y-5">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!saleForm.customerName.trim() || !saleForm.itemName.trim()) return;
              onSaveSales([
                { ...saleForm, id: `sale-${Date.now().toString().slice(-6)}` },
                ...sales,
              ]);
              setSaleForm({
                invoiceNo: `INV-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
                customerName: "",
                vertical: "Solar",
                itemName: "",
                qty: 1,
                amount: 0,
                paymentStatus: "Paid",
                date: new Date().toISOString().split("T")[0],
              });
            }}
            className="bg-white rounded-2xl p-4 border border-gray-200 grid grid-cols-1 sm:grid-cols-6 gap-3 items-end"
          >
            <div>
              <label className="block text-[11px] font-bold text-gray-600 mb-1">Invoice #</label>
              <input
                type="text"
                value={saleForm.invoiceNo}
                onChange={(e) => setSaleForm({ ...saleForm, invoiceNo: e.target.value })}
                className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-2.5"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-gray-600 mb-1">Customer *</label>
              <input
                type="text"
                required
                value={saleForm.customerName}
                onChange={(e) => setSaleForm({ ...saleForm, customerName: e.target.value })}
                className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-2.5"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-gray-600 mb-1">Vertical</label>
              <select
                value={saleForm.vertical}
                onChange={(e) =>
                  setSaleForm({ ...saleForm, vertical: e.target.value as CrmVertical })
                }
                className="w-full text-xs font-bold bg-slate-50 border border-gray-200 rounded-xl p-2.5"
              >
                <option value="Solar">Solar</option>
                <option value="RO & Water">RO &amp; Water</option>
                <option value="Hybrid electric">Hybrid electric</option>
                <option value="Electrical">Electrical</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-gray-600 mb-1">Item / System *</label>
              <input
                type="text"
                required
                value={saleForm.itemName}
                onChange={(e) => setSaleForm({ ...saleForm, itemName: e.target.value })}
                className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-2.5"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-gray-600 mb-1">Amount (₹) *</label>
              <input
                type="number"
                required
                value={saleForm.amount}
                onChange={(e) =>
                  setSaleForm({ ...saleForm, amount: Number(e.target.value) || 0 })
                }
                className="w-full text-xs font-bold bg-slate-50 border border-gray-200 rounded-xl p-2.5"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1 py-2.5 px-4 rounded-xl bg-[#005ea6] text-white text-xs font-black cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Sale</span>
            </button>
          </form>

          <div className="bg-white rounded-2xl border border-gray-200 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-gray-200 text-[11px] font-black text-gray-500 uppercase">
                  <th className="py-3 px-4">Invoice</th>
                  <th className="py-3 px-4">Customer</th>
                  <th className="py-3 px-4">Item / Vertical</th>
                  <th className="py-3 px-4">Amount</th>
                  <th className="py-3 px-4">Payment</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {sales.map((s) => (
                  <tr key={s.id}>
                    <td className="py-3 px-4 font-bold text-[#005ea6]">{s.invoiceNo}</td>
                    <td className="py-3 px-4 font-black text-[#0c2340]">{s.customerName}</td>
                    <td className="py-3 px-4">
                      <div className="font-bold">{s.itemName}</div>
                      <div className="text-[10px] text-gray-500">{s.vertical} • {s.date}</div>
                    </td>
                    <td className="py-3 px-4 font-black">₹{s.amount.toLocaleString("en-IN")}</td>
                    <td className="py-3 px-4">
                      <select
                        value={s.paymentStatus}
                        onChange={(e) =>
                          onSaveSales(
                            sales.map((x) =>
                              x.id === s.id
                                ? { ...x, paymentStatus: e.target.value as ErpSaleItem["paymentStatus"] }
                                : x
                            )
                          )
                        }
                        className="text-xs font-bold bg-slate-50 border border-gray-200 rounded-lg px-2 py-1"
                      >
                        <option value="Paid">Paid</option>
                        <option value="Partial">Partial</option>
                        <option value="Pending">Pending</option>
                      </select>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => onSaveSales(sales.filter((x) => x.id !== s.id))}
                        className="p-1.5 rounded-lg bg-red-50 text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 3. PURCHASE */}
      {tab === "Purchase" && (
        <div className="space-y-5">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!purForm.supplierName.trim() || !purForm.itemName.trim()) return;
              onSavePurchases([
                { ...purForm, id: `pur-${Date.now().toString().slice(-6)}` },
                ...purchases,
              ]);
              setPurForm({
                billNo: `PUR-${Math.floor(1000 + Math.random() * 9000)}`,
                supplierName: "",
                itemName: "",
                qty: 1,
                amount: 0,
                status: "Paid",
                date: new Date().toISOString().split("T")[0],
              });
            }}
            className="bg-white rounded-2xl p-4 border border-gray-200 grid grid-cols-1 sm:grid-cols-6 gap-3 items-end"
          >
            <div>
              <label className="block text-[11px] font-bold text-gray-600 mb-1">Bill #</label>
              <input
                type="text"
                value={purForm.billNo}
                onChange={(e) => setPurForm({ ...purForm, billNo: e.target.value })}
                className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-2.5"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-gray-600 mb-1">Supplier *</label>
              <input
                type="text"
                required
                value={purForm.supplierName}
                onChange={(e) => setPurForm({ ...purForm, supplierName: e.target.value })}
                className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-2.5"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-gray-600 mb-1">Item *</label>
              <input
                type="text"
                required
                value={purForm.itemName}
                onChange={(e) => setPurForm({ ...purForm, itemName: e.target.value })}
                className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-2.5"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-gray-600 mb-1">Qty</label>
              <input
                type="number"
                min={1}
                value={purForm.qty}
                onChange={(e) =>
                  setPurForm({ ...purForm, qty: Number(e.target.value) || 1 })
                }
                className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-2.5"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-gray-600 mb-1">Amount (₹) *</label>
              <input
                type="number"
                required
                value={purForm.amount}
                onChange={(e) =>
                  setPurForm({ ...purForm, amount: Number(e.target.value) || 0 })
                }
                className="w-full text-xs font-bold bg-slate-50 border border-gray-200 rounded-xl p-2.5"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1 py-2.5 px-4 rounded-xl bg-[#005ea6] text-white text-xs font-black cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Purchase</span>
            </button>
          </form>

          <div className="bg-white rounded-2xl border border-gray-200 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-gray-200 text-[11px] font-black text-gray-500 uppercase">
                  <th className="py-3 px-4">Bill #</th>
                  <th className="py-3 px-4">Supplier</th>
                  <th className="py-3 px-4">Item &amp; Qty</th>
                  <th className="py-3 px-4">Amount</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {purchases.map((p) => (
                  <tr key={p.id}>
                    <td className="py-3 px-4 font-bold text-[#005ea6]">{p.billNo}</td>
                    <td className="py-3 px-4 font-black text-[#0c2340]">{p.supplierName}</td>
                    <td className="py-3 px-4">
                      {p.itemName} <span className="font-bold">(x{p.qty})</span>
                    </td>
                    <td className="py-3 px-4 font-black">₹{p.amount.toLocaleString("en-IN")}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                          p.status === "Paid"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-800"
                        }`}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => onSavePurchases(purchases.filter((x) => x.id !== p.id))}
                        className="p-1.5 rounded-lg bg-red-50 text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 4. INVENTORY */}
      {tab === "Inventory" && (
        <div className="space-y-5">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!invForm.name.trim()) return;
              onSaveInventory([
                {
                  ...invForm,
                  id: `inv-${Date.now().toString().slice(-6)}`,
                  sku: invForm.sku || `SKU-${Date.now().toString().slice(-4)}`,
                  updatedAt: new Date().toISOString().split("T")[0],
                },
                ...inventory,
              ]);
              setInvForm({
                sku: "",
                name: "",
                category: "Solar",
                stockQty: 0,
                minStock: 5,
                unitPrice: 0,
              });
            }}
            className="bg-white rounded-2xl p-4 border border-gray-200 grid grid-cols-1 sm:grid-cols-6 gap-3 items-end"
          >
            <div>
              <label className="block text-[11px] font-bold text-gray-600 mb-1">SKU</label>
              <input
                type="text"
                placeholder="SOL-550"
                value={invForm.sku}
                onChange={(e) => setInvForm({ ...invForm, sku: e.target.value })}
                className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-2.5"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-bold text-gray-600 mb-1">Item Name *</label>
              <input
                type="text"
                required
                value={invForm.name}
                onChange={(e) => setInvForm({ ...invForm, name: e.target.value })}
                className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-2.5"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-gray-600 mb-1">Stock Qty</label>
              <input
                type="number"
                value={invForm.stockQty}
                onChange={(e) =>
                  setInvForm({ ...invForm, stockQty: Number(e.target.value) || 0 })
                }
                className="w-full text-xs font-bold bg-slate-50 border border-gray-200 rounded-xl p-2.5"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-gray-600 mb-1">Unit Price (₹)</label>
              <input
                type="number"
                value={invForm.unitPrice}
                onChange={(e) =>
                  setInvForm({ ...invForm, unitPrice: Number(e.target.value) || 0 })
                }
                className="w-full text-xs font-bold bg-slate-50 border border-gray-200 rounded-xl p-2.5"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1 py-2.5 px-4 rounded-xl bg-[#005ea6] text-white text-xs font-black cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Stock</span>
            </button>
          </form>

          <div className="bg-white rounded-2xl border border-gray-200 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-gray-200 text-[11px] font-black text-gray-500 uppercase">
                  <th className="py-3 px-4">SKU</th>
                  <th className="py-3 px-4">Item Name</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Stock Qty</th>
                  <th className="py-3 px-4">Unit Price</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {inventory.map((item) => {
                  const isLow = item.stockQty <= item.minStock;
                  return (
                    <tr key={item.id}>
                      <td className="py-3 px-4 font-bold text-[#005ea6]">{item.sku}</td>
                      <td className="py-3 px-4 font-black text-[#0c2340]">
                        {item.name}
                        {isLow && (
                          <span className="ml-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-50 text-red-600 text-[10px] font-black">
                            <AlertTriangle className="w-3 h-3" /> Low Stock
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4">{item.category}</td>
                      <td className="py-3 px-4">
                        <div className="inline-flex items-center gap-2">
                          <button
                            onClick={() =>
                              onSaveInventory(
                                inventory.map((x) =>
                                  x.id === item.id
                                    ? { ...x, stockQty: Math.max(0, x.stockQty - 1) }
                                    : x
                                )
                              )
                            }
                            className="w-6 h-6 rounded-md bg-slate-100 font-black cursor-pointer"
                          >
                            -
                          </button>
                          <span className="font-black text-sm">{item.stockQty}</span>
                          <button
                            onClick={() =>
                              onSaveInventory(
                                inventory.map((x) =>
                                  x.id === item.id
                                    ? { ...x, stockQty: x.stockQty + 1 }
                                    : x
                                )
                              )
                            }
                            className="w-6 h-6 rounded-md bg-slate-100 font-black cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td className="py-3 px-4 font-bold">
                        ₹{item.unitPrice.toLocaleString("en-IN")}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() =>
                            onSaveInventory(inventory.filter((x) => x.id !== item.id))
                          }
                          className="p-1.5 rounded-lg bg-red-50 text-red-600 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 5. SUPPLIERS */}
      {tab === "Suppliers" && (
        <div className="space-y-5">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!supForm.companyName.trim() || !supForm.phone.trim()) return;
              onSaveSuppliers([
                { ...supForm, id: `sup-${Date.now().toString().slice(-6)}` },
                ...suppliers,
              ]);
              setSupForm({
                companyName: "",
                contactPerson: "",
                phone: "",
                city: "",
                category: "Solar",
                gstin: "",
              });
            }}
            className="bg-white rounded-2xl p-4 border border-gray-200 grid grid-cols-1 sm:grid-cols-6 gap-3 items-end"
          >
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-bold text-gray-600 mb-1">Company Name *</label>
              <input
                type="text"
                required
                value={supForm.companyName}
                onChange={(e) => setSupForm({ ...supForm, companyName: e.target.value })}
                className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-2.5"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-gray-600 mb-1">Contact Person</label>
              <input
                type="text"
                value={supForm.contactPerson}
                onChange={(e) => setSupForm({ ...supForm, contactPerson: e.target.value })}
                className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-2.5"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-gray-600 mb-1">Phone *</label>
              <input
                type="text"
                required
                value={supForm.phone}
                onChange={(e) => setSupForm({ ...supForm, phone: e.target.value })}
                className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-2.5"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-gray-600 mb-1">City</label>
              <input
                type="text"
                value={supForm.city}
                onChange={(e) => setSupForm({ ...supForm, city: e.target.value })}
                className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-2.5"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1 py-2.5 px-4 rounded-xl bg-[#005ea6] text-white text-xs font-black cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Supplier</span>
            </button>
          </form>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {suppliers.map((sup) => (
              <div
                key={sup.id}
                className="bg-white rounded-2xl p-5 border border-gray-200 shadow-xs flex flex-col justify-between gap-3"
              >
                <div>
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-blue-50 text-[#005ea6]">
                    {sup.category}
                  </span>
                  <h4 className="text-sm font-black text-[#0c2340] mt-2">
                    {sup.companyName}
                  </h4>
                  <p className="text-xs text-gray-600">
                    {sup.contactPerson} • {sup.city}
                  </p>
                  {sup.gstin && (
                    <p className="text-[11px] text-gray-400 mt-1">GSTIN: {sup.gstin}</p>
                  )}
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                  <a
                    href={`tel:+91${sup.phone.replace(/\D/g, "")}`}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-50 text-[#005ea6] text-xs font-bold"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{sup.phone}</span>
                  </a>
                  <button
                    onClick={() =>
                      onSaveSuppliers(suppliers.filter((x) => x.id !== sup.id))
                    }
                    className="p-2 rounded-lg bg-red-50 text-red-600 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. REPORT */}
      {tab === "Report" && (
        <div className="space-y-5">
          <div className="bg-white rounded-2xl p-5 border border-gray-200 flex items-center justify-between">
            <div>
              <h3 className="text-base font-black text-[#0c2340]">
                Consolidated ERP Financial &amp; Stock Report
              </h3>
              <p className="text-xs text-gray-500">
                Live summary across Accounts, Sales, Purchases, and Inventory
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={exportErpReport}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-[#0c2340] text-xs font-black cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Export CSV</span>
              </button>
              <button
                onClick={() =>
                  downloadErpPdfReport({ accounts, sales, purchases, inventory })
                }
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0c2340] text-white text-xs font-black cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF Report</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl p-5 border border-gray-200">
              <div className="text-xs font-bold text-gray-500">Sales Revenue</div>
              <div className="text-2xl font-black text-emerald-700 mt-1">
                ₹{totalSales.toLocaleString("en-IN")}
              </div>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-gray-200">
              <div className="text-xs font-bold text-gray-500">Purchase Cost</div>
              <div className="text-2xl font-black text-orange-600 mt-1">
                ₹{totalPurchases.toLocaleString("en-IN")}
              </div>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-gray-200">
              <div className="text-xs font-bold text-gray-500">Stock Valuation</div>
              <div className="text-2xl font-black text-[#005ea6] mt-1">
                ₹{totalStockValue.toLocaleString("en-IN")}
              </div>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-gray-200">
              <div className="text-xs font-bold text-gray-500">Low Stock Alerts</div>
              <div className="text-2xl font-black text-red-600 mt-1">
                {lowStockItems.length}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
