"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import {
  X,
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  Download,
  Share2,
  Calendar,
  User,
  MapPin,
  Phone,
  AlertCircle,
  Loader2,
  Sun,
  Droplets,
  Tv,
  CheckCircle2,
} from "lucide-react";
import {
  QuotationBagItem,
  getQuotationBag,
  updateBagItemQty,
  removeFromQuotationBag,
  clearQuotationBag,
  BAG_UPDATED_EVENT,
  OPEN_DRAWER_EVENT,
} from "@/lib/quotationBagStore";
import { addCrmLead, registerCustomerFromFrontend } from "@/lib/adminStore";

interface CombinedQuotationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CombinedQuotationDrawer({
  isOpen,
  onClose,
}: CombinedQuotationDrawerProps) {
  const [items, setItems] = useState<QuotationBagItem[]>([]);
  const [customerName, setCustomerName] = useState("");
  const [customerCity, setCustomerCity] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [surveySent, setSurveySent] = useState(false);

  useEffect(() => {
    setItems(getQuotationBag());
    const handleUpdate = (e: Event) => {
      const custom = e as CustomEvent<QuotationBagItem[]>;
      setItems(custom.detail || getQuotationBag());
    };
    window.addEventListener(BAG_UPDATED_EVENT, handleUpdate);
    return () => window.removeEventListener(BAG_UPDATED_EVENT, handleUpdate);
  }, []);

  // Totals
  const grossTotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const subsidyTotal = items.reduce(
    (sum, item) => sum + item.subsidy * item.quantity,
    0
  );
  const netPayable = Math.max(0, grossTotal - subsidyTotal);

  const validateCustomer = (): boolean => {
    const cleanPhone = customerPhone.replace(/\D/g, "");
    if (!customerName.trim() || !customerCity.trim() || cleanPhone.length < 10) {
      setErrorMsg(
        "Please enter Full Name, Address/City, and a valid 10-digit Phone Number."
      );
      return false;
    }
    setErrorMsg("");
    return true;
  };

  const loadImageBase64 = (url: string): Promise<string> => {
    return new Promise((resolve) => {
      const img = new window.Image();
      img.crossOrigin = "Anonymous";
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.drawImage(img, 0, 0);
          resolve(canvas.toDataURL("image/png"));
        } else {
          resolve("");
        }
      };
      img.onerror = () => resolve("");
      img.src = url;
    });
  };

  const getBundleSummaryText = () => {
    return items
      .map(
        (i) =>
          `${i.quantity}x ${i.title}${i.subtitle ? ` (${i.subtitle})` : ""}`
      )
      .join(" + ");
  };

  const handleDownloadCombinedPdf = async () => {
    if (items.length === 0) return;
    if (!validateCustomer()) return;

    const quoteId = `MKJ-BND-${new Date().getFullYear()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;
    const dateStr = new Date().toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    try {
      setIsGeneratingPdf(true);
      const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const logoData = await loadImageBase64("/images/logo.png");
      if (logoData) {
        try {
          doc.addImage(logoData, "PNG", 14, 11, 20, 20);
        } catch {
          // ignore logo error
        }
      }

      doc.setFont("helvetica", "bold");
      doc.setFontSize(13);
      doc.setTextColor(12, 35, 64);
      doc.text("MK JANTABAZAR EQUIPMENT PVT.LTD", 38, 16);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.5);
      doc.setTextColor(70, 75, 85);
      doc.text(
        "House no 101, Deoria Road, Kasia, Kushinagar, Uttar Pradesh - 274402",
        38,
        21
      );
      doc.text(
        "Helpline: +91 9936992282, +91 9336313866  |  Email: jantabazarfiltration@gmail.com",
        38,
        25.5
      );

      doc.setDrawColor(215, 225, 238);
      doc.setFillColor(248, 250, 253);
      doc.roundedRect(138, 11, 58, 18, 2, 2, "FD");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.5);
      doc.setTextColor(0, 94, 166);
      doc.text("GSTIN: 09AAOCM2533M1ZZ", 141, 16);
      doc.text("PAN: AAOCM2533M", 141, 20.5);
      doc.setTextColor(80, 90, 100);
      doc.text(`Ref: ${quoteId}`, 141, 25);

      doc.setDrawColor(0, 94, 166);
      doc.setLineWidth(0.5);
      doc.line(14, 33, 196, 33);

      doc.setFillColor(12, 35, 64);
      doc.roundedRect(14, 36, 182, 9, 1.5, 1.5, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9.5);
      doc.setTextColor(255, 255, 255);
      doc.text(
        "COMBINED MULTI-PRODUCT QUOTATION (SOLAR / RO / APPLIANCES)",
        105,
        42,
        { align: "center" }
      );

      // Customer Block
      doc.setFillColor(248, 251, 255);
      doc.setDrawColor(220, 230, 242);
      doc.roundedRect(14, 48, 182, 20, 1.5, 1.5, "FD");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.5);
      doc.setTextColor(0, 94, 166);
      doc.text("PREPARED FOR:", 18, 53);

      doc.setFontSize(9);
      doc.setTextColor(12, 35, 64);
      doc.text(customerName.trim(), 18, 58);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      doc.setTextColor(70, 80, 90);
      doc.text(`Location: ${customerCity.trim()}`, 18, 63);
      doc.text(`Phone: +91 ${customerPhone.trim()}`, 125, 58);
      doc.text(`Date: ${dateStr}`, 125, 63);

      // Itemized Bundle Table
      const tableBody = items.map((item, idx) => [
        String(idx + 1),
        item.vertical,
        `${item.title}${item.subtitle ? `\n(${item.subtitle})` : ""}`,
        item.spec || "Standard Authorized Spec",
        String(item.quantity),
        `Rs. ${(item.unitPrice * item.quantity).toLocaleString("en-IN")}`,
      ]);

      autoTable(doc, {
        startY: 72,
        head: [["#", "Category", "Product / System", "Specifications", "Qty", "Amount"]],
        body: tableBody,
        theme: "grid",
        headStyles: {
          fillColor: [0, 94, 166],
          textColor: 255,
          fontSize: 8,
          fontStyle: "bold",
        },
        styles: {
          fontSize: 7.5,
          cellPadding: 3,
          textColor: [30, 41, 59],
        },
        columnStyles: {
          0: { cellWidth: 10, halign: "center" },
          1: { cellWidth: 24, fontStyle: "bold" },
          2: { cellWidth: 55, fontStyle: "bold" },
          3: { cellWidth: 53 },
          4: { cellWidth: 12, halign: "center" },
          5: { cellWidth: 28, halign: "right", fontStyle: "bold" },
        },
      });

      const finalY =
        (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable
          ?.finalY || 140;

      // Summary Box
      const boxY = finalY + 6;
      doc.setFillColor(246, 250, 255);
      doc.setDrawColor(200, 218, 238);
      doc.roundedRect(105, boxY, 91, subsidyTotal > 0 ? 28 : 20, 2, 2, "FD");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.5);
      doc.setTextColor(60, 70, 85);
      doc.text("Gross Bundle Total:", 110, boxY + 7);
      doc.text(
        `Rs. ${grossTotal.toLocaleString("en-IN")}/-`,
        191,
        boxY + 7,
        { align: "right" }
      );

      let netY = boxY + 15;
      if (subsidyTotal > 0) {
        doc.setTextColor(16, 120, 70);
        doc.text("Less PM Surya Ghar Subsidy:", 110, boxY + 13.5);
        doc.text(
          `- Rs. ${subsidyTotal.toLocaleString("en-IN")}/-`,
          191,
          boxY + 13.5,
          { align: "right" }
        );
        netY = boxY + 22;
      }

      doc.setFontSize(10);
      doc.setTextColor(0, 94, 166);
      doc.text("NET PAYABLE TOTAL:", 110, netY);
      doc.text(`Rs. ${netPayable.toLocaleString("en-IN")}/-`, 191, netY, {
        align: "right",
      });

      // Signature
      const signY = boxY + (subsidyTotal > 0 ? 36 : 28);
      const sigData = await loadImageBase64("/images/signature.png");
      if (sigData) {
        try {
          doc.addImage(sigData, "PNG", 140, signY - 2, 42, 18);
        } catch {
          // ignore
        }
      }
      const lineY = signY + 16;
      doc.setDrawColor(180, 190, 205);
      doc.line(135, lineY, 190, lineY);
      doc.setFontSize(7.5);
      doc.setTextColor(12, 35, 64);
      doc.text("Authorized Signatory - Manish Kumar Patel", 135, lineY + 4);
      doc.setFontSize(7);
      doc.setTextColor(0, 94, 166);
      doc.text("MK JANTABAZAR EQUIPMENT PVT.LTD", 135, lineY + 8);

      doc.save(`MK_Jantabazar_Combined_Quotation_${quoteId}.pdf`);

      // Log into Admin Store
      const bundleSummary = getBundleSummaryText();
      registerCustomerFromFrontend({
        name: customerName,
        phone: customerPhone,
        address: customerCity,
        vertical: items[0]?.vertical || "Solar",
        registeredProduct: `Combined Bundle: ${bundleSummary}`,
        quotationRef: quoteId,
        totalAmount: netPayable,
        notes: "Downloaded Combined Multi-Product Quotation PDF.",
      });
      addCrmLead({
        name: customerName.trim(),
        phone: customerPhone.trim(),
        address: customerCity.trim(),
        vertical: items[0]?.vertical || "Solar",
        interestedProduct: `Combined Bundle: ${bundleSummary}`,
        estimatedValue: netPayable,
        source: "Quotation Download",
        stage: "Quotation Sent",
        assignedTo: "Er. Amit Tiwari",
        followUpDate: new Date().toISOString().split("T")[0],
        notes: `Combined Bundle PDF ${quoteId} | Gross ₹${grossTotal.toLocaleString("en-IN")} | Net ₹${netPayable.toLocaleString("en-IN")}`,
      });
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const buildCombinedWhatsAppText = (isSurvey: boolean) => {
    const itemLines = items
      .map(
        (i, idx) =>
          `${idx + 1}. *[${i.vertical}]* ${i.quantity}x ${i.title}${
            i.subtitle ? ` (${i.subtitle})` : ""
          } — Rs. ${(i.unitPrice * i.quantity).toLocaleString("en-IN")}/-`
      )
      .join("\n");

    const customerBlock =
      customerName.trim() || customerPhone.trim() || customerCity.trim()
        ? `*CUSTOMER DETAILS:*\n` +
          `• *Name:* ${customerName.trim() || "N/A"}\n` +
          `• *Phone:* ${customerPhone.trim() || "N/A"}\n` +
          `• *Address / City:* ${customerCity.trim() || "N/A"}\n` +
          `-----------------------------------------\n`
        : "";

    return encodeURIComponent(
      `*${
        isSurvey
          ? "COMBINED SITE SURVEY & BUNDLE REQUEST"
          : "COMBINED MULTI-PRODUCT QUOTATION"
      }*\n` +
        `*Company:* MK JANTABAZAR EQUIPMENT PVT.LTD\n` +
        `-----------------------------------------\n` +
        customerBlock +
        `*SELECTED PRODUCTS BUNDLE:*\n${itemLines}\n` +
        `-----------------------------------------\n` +
        `*Gross Total:* Rs. ${grossTotal.toLocaleString("en-IN")}/-\n` +
        (subsidyTotal > 0
          ? `*Less PM Surya Ghar Subsidy:* - Rs. ${subsidyTotal.toLocaleString(
              "en-IN"
            )}/-\n`
          : "") +
        `*★ NET PAYABLE:* Rs. ${netPayable.toLocaleString("en-IN")}/-\n` +
        `-----------------------------------------\n` +
        `Please share the combined package confirmation & schedule our site visit.`
    );
  };

  const handleCombinedWhatsApp = () => {
    if (items.length === 0) return;
    window.open(
      `https://wa.me/919936992282?text=${buildCombinedWhatsAppText(false)}`,
      "_blank"
    );
  };

  const handleCombinedSurvey = () => {
    if (items.length === 0) return;
    if (!validateCustomer()) return;

    const bundleSummary = getBundleSummaryText();
    const ref = `MKJ-BND-${new Date().getFullYear()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;
    addCrmLead({
      name: customerName.trim(),
      phone: customerPhone.trim(),
      address: customerCity.trim(),
      vertical: items[0]?.vertical || "Solar",
      interestedProduct: `Combined Bundle: ${bundleSummary}`,
      estimatedValue: netPayable,
      source: "Site Survey",
      stage: "Survey Scheduled",
      assignedTo: "Er. Amit Tiwari",
      followUpDate: new Date().toISOString().split("T")[0],
      notes: `Combined Bundle Survey (${items.length} items)`,
    });
    registerCustomerFromFrontend({
      name: customerName,
      phone: customerPhone,
      address: customerCity,
      vertical: items[0]?.vertical || "Solar",
      registeredProduct: `Combined Bundle: ${bundleSummary}`,
      quotationRef: ref,
      totalAmount: netPayable,
      notes: "Registered via Combined Bundle Survey booking.",
    });

    setSurveySent(true);
    setTimeout(() => setSurveySent(false), 3000);
    window.open(
      `https://wa.me/919936992282?text=${buildCombinedWhatsAppText(true)}`,
      "_blank"
    );
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex justify-end bg-black/50 backdrop-blur-xs animate-fadeIn">
      <div className="w-full max-w-lg bg-white h-full shadow-2xl flex flex-col justify-between overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 bg-[#0c2340] text-white flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-orange-500 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-base font-black leading-tight">
                Combined Quotation Bag
              </h3>
              <p className="text-[11px] text-blue-200">
                Solar + RO + Electrical Appliances in 1 Proposal
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {items.length === 0 ? (
            <div className="text-center py-12 space-y-4">
              <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto" />
              <div>
                <h4 className="text-base font-black text-[#0c2340]">
                  Your Combined Quotation Bag is Empty
                </h4>
                <p className="text-xs text-gray-500 mt-1 max-w-xs mx-auto">
                  Add a Solar system, RO purifier/plant, and Refrigerator or AC
                  to generate a single combined quotation &amp; PDF.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-2 pt-2">
                <Link
                  href="/solar#packages"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold"
                >
                  <Sun className="w-3.5 h-3.5" />
                  <span>Add Solar</span>
                </Link>
                <Link
                  href="/ro#ro-quotation-generator"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-blue-50 text-[#005ea6] border border-blue-200 text-xs font-bold"
                >
                  <Droplets className="w-3.5 h-3.5" />
                  <span>Add RO</span>
                </Link>
                <Link
                  href="/electrical"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold"
                >
                  <Tv className="w-3.5 h-3.5" />
                  <span>Add Fridge / AC</span>
                </Link>
              </div>
            </div>
          ) : (
            <>
              {/* Quick Add More Links */}
              <div className="flex items-center justify-between bg-slate-50 px-3 py-2 rounded-xl border border-gray-200 text-[11px]">
                <span className="font-bold text-gray-600">Add more items:</span>
                <div className="flex items-center gap-2 font-black text-[#005ea6]">
                  <Link href="/solar#packages" onClick={onClose} className="hover:underline">
                    + Solar
                  </Link>
                  <Link href="/ro#ro-quotation-generator" onClick={onClose} className="hover:underline">
                    + RO
                  </Link>
                  <Link href="/electrical" onClick={onClose} className="hover:underline">
                    + Fridge/AC
                  </Link>
                </div>
              </div>

              {/* Items List */}
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-2xl border border-gray-200 bg-white shadow-xs space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="inline-block px-2 py-0.5 rounded-md bg-blue-50 text-[#005ea6] text-[10px] font-black uppercase mb-1">
                          {item.vertical}
                        </span>
                        <h5 className="text-xs sm:text-sm font-black text-[#0c2340]">
                          {item.title}
                        </h5>
                        {item.subtitle && (
                          <p className="text-[11px] font-semibold text-gray-500">
                            {item.subtitle}
                          </p>
                        )}
                      </div>
                      <button
                        onClick={() => removeFromQuotationBag(item.id)}
                        className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg cursor-pointer"
                        title="Remove"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateBagItemQty(item.id, -1)}
                          className="w-6 h-6 rounded-md bg-slate-100 hover:bg-slate-200 flex items-center justify-center cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-black w-5 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateBagItemQty(item.id, 1)}
                          className="w-6 h-6 rounded-md bg-slate-100 hover:bg-slate-200 flex items-center justify-center cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-right">
                        <div className="text-sm font-black text-[#0c2340]">
                          ₹{(item.unitPrice * item.quantity).toLocaleString("en-IN")}
                        </div>
                        {item.subsidy > 0 && (
                          <div className="text-[10px] font-bold text-emerald-700">
                            Subsidy: -₹{(item.subsidy * item.quantity).toLocaleString("en-IN")}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals Summary */}
              <div className="bg-blue-50/70 rounded-2xl p-4 border border-blue-200/80 space-y-1.5 text-xs">
                <div className="flex justify-between font-semibold text-gray-600">
                  <span>Gross Bundle Total:</span>
                  <span>₹{grossTotal.toLocaleString("en-IN")}</span>
                </div>
                {subsidyTotal > 0 && (
                  <div className="flex justify-between font-bold text-emerald-700">
                    <span>Less PM Surya Ghar Govt Subsidy:</span>
                    <span>- ₹{subsidyTotal.toLocaleString("en-IN")}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm sm:text-base font-black text-[#0c2340] pt-1.5 border-t border-blue-200">
                  <span>Net Combined Total:</span>
                  <span className="text-[#005ea6]">
                    ₹{netPayable.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              {/* Customer Details */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-gray-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-[#0c2340] uppercase">
                    Customer Details *
                  </span>
                  <button
                    onClick={clearQuotationBag}
                    className="text-[11px] font-bold text-red-600 hover:underline cursor-pointer"
                  >
                    Clear Bag
                  </button>
                </div>

                {errorMsg && (
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-red-700 bg-red-50 border border-red-200 rounded-xl p-2.5">
                    <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="relative">
                  <User className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Full Name * (e.g. Ramesh Kumar)"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-[#005ea6]"
                  />
                </div>

                <div className="relative">
                  <MapPin className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Address / City * (e.g. Kasia, Kushinagar)"
                    value={customerCity}
                    onChange={(e) => setCustomerCity(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-[#005ea6]"
                  />
                </div>

                <div className="relative">
                  <Phone className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    placeholder="Phone Number * (10-digit mobile)"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-[#005ea6]"
                  />
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer Actions */}
        {items.length > 0 && (
          <div className="p-4 bg-white border-t border-gray-200 space-y-2 flex-shrink-0">
            <button
              onClick={handleDownloadCombinedPdf}
              disabled={isGeneratingPdf}
              className="w-full py-3 rounded-xl bg-[#0c2340] hover:bg-[#005ea6] text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer"
            >
              {isGeneratingPdf ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Generating Combined PDF...</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 text-blue-300" />
                  <span>Download Combined Quotation PDF</span>
                </>
              )}
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={handleCombinedWhatsApp}
                className="py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Share WhatsApp</span>
              </button>

              <button
                onClick={handleCombinedSurvey}
                className="py-2.5 rounded-xl bg-gradient-to-r from-[#F47721] to-[#e06616] text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {surveySent ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Sent!</span>
                  </>
                ) : (
                  <>
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Book Bundle Survey</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
