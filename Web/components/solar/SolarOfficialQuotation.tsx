"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Printer,
  Share2,
  PhoneCall,
  Calendar,
  CheckCircle2,
  FileText,
  Building2,
  Sparkles,
  Award,
  ShieldCheck,
  User,
  MapPin,
  X,
  Send,
} from "lucide-react";

interface QuotationPreset {
  id: string;
  name: string;
  systemName: string;
  capacityText: string;
  brand: string;
  panelDetail: string;
  panelPrice: number;
  inverterDetail: string;
  inverterPrice: number;
  structureDetail: string;
  structurePrice: number;
  hsn: string;
  taxableValue: number;
  cgstRate: number;
  cgstAmount: number;
  sgstRate: number;
  sgstAmount: number;
  totalWithTax: number;
  totalInWords: string;
  subsidyAmount?: number;
  netPayable?: number;
}

export default function SolarOfficialQuotation() {
  // Client Details (Editable for instant personalization)
  const [clientName, setClientName] = useState("RAJU PRASAD");
  const [clientAddress, setClientAddress] = useState("Kubera Path, Godaria, Kushinagar, Kath Kuiyan, Kushinagar, 274303");
  const [clientMobile, setClientMobile] = useState("7408635527");
  const [invoiceNo, setInvoiceNo] = useState("41");
  const [invoiceDate, setInvoiceDate] = useState("17-10-2026");

  // Survey Modal State
  const [surveyModalOpen, setSurveyModalOpen] = useState(false);
  const [surveyDate, setSurveyDate] = useState("");
  const [surveyNotes, setSurveyNotes] = useState("");
  const [surveySubmitted, setSurveySubmitted] = useState(false);

  // Available Quotation Packages
  const quotationPresets: QuotationPreset[] = [
    {
      id: "17kw-offgrid",
      name: "17 KW Off-Grid UTL / Fujiyama (Invoice Verified)",
      systemName: "Solar Energy Generating System\n17 KW OFFGRID UTL, Fujiyama",
      capacityText: "17 KW Commercial Off-Grid",
      brand: "UTL / Fujiyama",
      panelDetail: "PANNEL 630 WATT. 28 PCS = ₹3,17,520",
      panelPrice: 317520,
      inverterDetail: "VFD 20 HP. 1 PCS. = ₹61,400",
      inverterPrice: 61400,
      structureDetail: "STRUCTURE. 1 SETUP. = ₹1,41,120\n[PARLINE + RAFTER, ACDB, DCDB, BASE PLATE, HOLFAS, SPRING NUT, MC4 CONNECTOR, AC DC WIRE, NUT BOLT, GST]",
      structurePrice: 141120,
      hsn: "8541",
      taxableValue: 495276.19,
      cgstRate: 2.5,
      cgstAmount: 12381.9,
      sgstRate: 2.5,
      sgstAmount: 12381.9,
      totalWithTax: 520040.0,
      totalInWords: "Five Lakh Twenty Thousand Forty Rupees Only",
    },
    {
      id: "3kw-ongrid",
      name: "3 KW On-Grid (PM Surya Ghar ₹1,08,000 Subsidy)",
      systemName: "Solar Rooftop Grid-Tie System\n3 KW ON-GRID (PM Surya Ghar Approved)",
      capacityText: "3 KW Residential On-Grid",
      brand: "Amric / UTL / Luminous",
      panelDetail: "DCR MONO PERC 550 WATT. 6 PCS = ₹1,02,000",
      panelPrice: 102000,
      inverterDetail: "3 KW High Efficiency Grid-Tie Inverter (GTI) = ₹28,000",
      inverterPrice: 28000,
      structureDetail: "HOT DIP GI STRUCTURE SETUP = ₹30,000\n[GI PURLIN, RAFTER, ACDB, DCDB, MC4, COPPER DC CABLE, CHEMICAL EARTHING & LIGHTNING ARRESTER]",
      structurePrice: 30000,
      hsn: "8541",
      taxableValue: 152380.95,
      cgstRate: 2.5,
      cgstAmount: 3809.52,
      sgstRate: 2.5,
      sgstAmount: 3809.52,
      totalWithTax: 160000.0,
      totalInWords: "One Lakh Sixty Thousand Rupees Only",
      subsidyAmount: 108000,
      netPayable: 52000,
    },
    {
      id: "5kw-ongrid",
      name: "5 KW On-Grid (PM Surya Ghar ₹1,08,000 Subsidy)",
      systemName: "Solar Rooftop Grid-Tie System\n5 KW ON-GRID Three-Phase / Single-Phase",
      capacityText: "5 KW High-Capacity On-Grid",
      brand: "Amric / UTL / Luminous",
      panelDetail: "DCR MONO PERC 550 WATT. 10 PCS = ₹1,72,000",
      panelPrice: 172000,
      inverterDetail: "5 KW Grid-Tie Inverter (GTI) with Dual MPPT = ₹46,000",
      inverterPrice: 46000,
      structureDetail: "HEAVY GI MOUNTING STRUCTURE = ₹52,000\n[PURLIN + RAFTER, ACDB, DCDB, BASE PLATES, SPRING NUTS, 4 SQ MM DC WIRE, EARTHING & LA]",
      structurePrice: 52000,
      hsn: "8541",
      taxableValue: 257142.86,
      cgstRate: 2.5,
      cgstAmount: 6428.57,
      sgstRate: 2.5,
      sgstAmount: 6428.57,
      totalWithTax: 270000.0,
      totalInWords: "Two Lakh Seventy Thousand Rupees Only",
      subsidyAmount: 108000,
      netPayable: 162000,
    },
    {
      id: "3kw-offgrid",
      name: "3 KW Off-Grid with 4x 150Ah Batteries",
      systemName: "Solar Off-Grid Power System\n3 KW OFF-GRID with 150Ah Battery Bank",
      capacityText: "3 KW Complete Off-Grid",
      brand: "Amric / UTL / Luminous",
      panelDetail: "PANNEL 550 WATT. 6 PCS = ₹63,000",
      panelPrice: 63000,
      inverterDetail: "3.5 kVA Pure Sine Wave Solar PCU + 4x 150Ah Batteries = ₹62,000",
      inverterPrice: 62000,
      structureDetail: "HOT DIP GI STRUCTURE & BOS = ₹25,000\n[PURLIN, RAFTER, ACDB, DCDB, BATTERY RACK, MC4, DC WIRE, EARTHING]",
      structurePrice: 25000,
      hsn: "8541",
      taxableValue: 142857.14,
      cgstRate: 2.5,
      cgstAmount: 3571.43,
      sgstRate: 2.5,
      sgstAmount: 3571.43,
      totalWithTax: 150000.0,
      totalInWords: "One Lakh Fifty Thousand Rupees Only",
    },
    {
      id: "5kw-offgrid",
      name: "5 KW Off-Grid with 8x 150Ah Batteries",
      systemName: "Solar Off-Grid Heavy-Duty System\n5 KW OFF-GRID with 8x 150Ah Battery Bank",
      capacityText: "5 KW Complete Off-Grid",
      brand: "Amric / UTL / Luminous / TATA",
      panelDetail: "PANNEL 550 WATT. 10 PCS = ₹1,05,000",
      panelPrice: 105000,
      inverterDetail: "5 kVA MPPT Solar PCU + 8x 150Ah Tall Tubular Batteries = ₹92,000",
      inverterPrice: 92000,
      structureDetail: "GI STRUCTURE & ELECTRICAL BOS = ₹38,000\n[PURLIN, RAFTER, ACDB, DCDB, MC4, BATTERY STAND, DC CABLE, LA & EARTHING]",
      structurePrice: 38000,
      hsn: "8541",
      taxableValue: 223809.52,
      cgstRate: 2.5,
      cgstAmount: 5595.24,
      sgstRate: 2.5,
      sgstAmount: 5595.24,
      totalWithTax: 235000.0,
      totalInWords: "Two Lakh Thirty Five Thousand Rupees Only",
    },
    {
      id: "7.5kw-chakki",
      name: "7.5 KW Solar Atta Chakki with Nextbrio VFD",
      systemName: "Solar Atta Chakki Agro Power System\n7.5 KW SOLAR DRIVE with Nextbrio VFD",
      capacityText: "7.5 KW Flour Mill / Agri Pump",
      brand: "Amric / UTL / Luminous",
      panelDetail: "PANNEL 550 WATT. 14 PCS = ₹1,47,000",
      panelPrice: 147000,
      inverterDetail: "Nextbrio 10 HP High-Torque Solar VFD Drive = ₹38,000",
      inverterPrice: 38000,
      structureDetail: "HEAVY DUTY ELEVATED GI STRUCTURE = ₹50,000\n[HIGH-GRADE PURLIN, RAFTER, DCDB, AUTO SWITCH, 3-PHASE MOTOR OUTPUT]",
      structurePrice: 50000,
      hsn: "8541",
      taxableValue: 223809.52,
      cgstRate: 2.5,
      cgstAmount: 5595.24,
      sgstRate: 2.5,
      sgstAmount: 5595.24,
      totalWithTax: 235000.0,
      totalInWords: "Two Lakh Thirty Five Thousand Rupees Only",
    },
    {
      id: "10kw-chakki",
      name: "10 KW Solar Atta Chakki with Nextbrio VFD",
      systemName: "Solar Atta Chakki Agro Power System\n10 KW HEAVY-DUTY FLOUR MILL DRIVE",
      capacityText: "10 KW Atta Chakki Line",
      brand: "Amric / UTL / Luminous",
      panelDetail: "PANNEL 550 WATT. 18 PCS = ₹1,89,000",
      panelPrice: 189000,
      inverterDetail: "Nextbrio 15 HP High-Torque VFD + Auto Synchro Drive = ₹61,000",
      inverterPrice: 61000,
      structureDetail: "HEAVY GI STRUCTURE SETUP = ₹90,000\n[ELEVATED PURLIN + RAFTER, DCDB, MC4, MOTOR STARTER, WIRE, EARTHING]",
      structurePrice: 90000,
      hsn: "8541",
      taxableValue: 323809.52,
      cgstRate: 2.5,
      cgstAmount: 8095.24,
      sgstRate: 2.5,
      sgstAmount: 8095.24,
      totalWithTax: 340000.0,
      totalInWords: "Three Lakh Forty Thousand Rupees Only",
    },
  ];

  const [selectedPresetId, setSelectedPresetId] = useState<string>("17kw-offgrid");
  const selectedPreset =
    quotationPresets.find((p) => p.id === selectedPresetId) || quotationPresets[0];

  // Print Action
  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  // WhatsApp Share Action
  const handleWhatsAppShare = () => {
    if (typeof window !== "undefined") {
      const isSubsidy = (selectedPreset.subsidyAmount || 0) > 0;
      const text = encodeURIComponent(
        `*MK JANTABAZAR EQUIPMENT PVT. LTD / PRIGO ENERGY*\n` +
          `*Official Tax Invoice & Solar Project Quotation*\n\n` +
          `*Quotation Ref:* #MK-PRIGO-${invoiceNo}\n` +
          `*Date:* ${invoiceDate}\n` +
          `*Client:* ${clientName} (${clientMobile})\n` +
          `*Site Address:* ${clientAddress}\n\n` +
          `*System:* ${selectedPreset.name}\n` +
          `*Brand:* ${selectedPreset.brand}\n` +
          `-----------------------------------\n` +
          `1. ${selectedPreset.panelDetail}\n` +
          `2. ${selectedPreset.inverterDetail}\n` +
          `3. ${selectedPreset.structureDetail.split("\n")[0]}\n` +
          `-----------------------------------\n` +
          `*Taxable Value:* ₹${selectedPreset.taxableValue.toLocaleString("en-IN", { maximumFractionDigits: 2 })}\n` +
          `*CGST (2.5%):* ₹${selectedPreset.cgstAmount.toLocaleString("en-IN", { maximumFractionDigits: 2 })}\n` +
          `*SGST (2.5%):* ₹${selectedPreset.sgstAmount.toLocaleString("en-IN", { maximumFractionDigits: 2 })}\n` +
          `*Total Amount With Tax:* ₹${selectedPreset.totalWithTax.toLocaleString("en-IN")}\n` +
          (isSubsidy
            ? `*PM Surya Ghar Govt Subsidy:* -₹${selectedPreset.subsidyAmount?.toLocaleString("en-IN")}\n*Net Customer Payable:* ₹${selectedPreset.netPayable?.toLocaleString("en-IN")}*\n`
            : "") +
          `\n*Bank Details for Payment:*\n` +
          `Bank: Bank of Maharashtra, Kasia\n` +
          `A/C Holder: MK Jantabazar Equipment Pvt Ltd\n` +
          `A/C No: 60541546897 | IFSC: MAHB0002781\n\n` +
          `*GSTIN:* 09AAOCM2533M1ZZ | *PAN:* AAOCM2533M\n` +
          `*Official Proposal Link:* ${window.location.href}`
      );
      window.open(`https://api.whatsapp.com/send?text=${text}`, "_blank");
    }
  };

  // Submit Survey Booking
  const handleSurveySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSurveySubmitted(true);
    setTimeout(() => {
      // Auto prefill WhatsApp to technical engineer
      const text = encodeURIComponent(
        `Hello Prigo Energy, I would like to book a Solar Site Survey for:\n\n` +
          `Name: ${clientName}\n` +
          `Mobile: ${clientMobile}\n` +
          `Address: ${clientAddress}\n` +
          `Selected System: ${selectedPreset.name}\n` +
          `Preferred Date: ${surveyDate || "Earliest Available"}\n` +
          `Notes: ${surveyNotes || "Rooftop shadow analysis & feasibility test"}`
      );
      window.open(`https://api.whatsapp.com/send?phone=919936992282&text=${text}`, "_blank");
      setSurveyModalOpen(false);
      setSurveySubmitted(false);
    }, 1200);
  };

  return (
    <section className="relative w-full py-10 sm:py-16 bg-[#eef4f9] print:bg-white print:py-0" id="quotation-invoice">
      <div className="max-w-[1100px] mx-auto px-3 sm:px-6 lg:px-8">
        {/* =========================================================================
            TOP CONTROL BAR: PACKAGE SELECTOR & ACTIONS (HIDDEN IN PRINT)
            ========================================================================= */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 mb-6 shadow-md border border-gray-200/80 print:hidden space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 text-orange-600 text-xs font-black uppercase tracking-wider mb-1">
                <Sparkles className="w-3.5 h-3.5 text-orange-500" />
                <span>OFFICIAL TAX INVOICE &amp; QUOTATION GENERATOR</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-[#0c2340]">
                MK Jantabazar Equipment Pvt. Ltd. (Prigo Energy)
              </h2>
              <p className="text-xs text-gray-500 font-medium">
                Official document format matching government tax invoices, company GSTIN &amp; bank authorization.
              </p>
            </div>

            {/* Main Action Buttons */}
            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-black text-white font-bold text-xs shadow-sm transition-all cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 text-blue-300" />
                <span>Print / Download PDF</span>
              </button>

              <button
                onClick={handleWhatsAppShare}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition-all cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Send on WhatsApp</span>
              </button>

              <button
                onClick={() => setSurveyModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-black text-xs shadow-md transition-all cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Site Survey</span>
              </button>
            </div>
          </div>

          {/* Quick Package Selector */}
          <div className="pt-3 border-t border-gray-100 flex flex-col md:flex-row md:items-center gap-3">
            <span className="text-xs font-black text-gray-700 uppercase tracking-wider whitespace-nowrap">
              Select Solar Project:
            </span>
            <select
              value={selectedPresetId}
              onChange={(e) => setSelectedPresetId(e.target.value)}
              className="flex-1 bg-slate-50 border border-gray-300 text-xs sm:text-sm font-bold text-[#0c2340] rounded-xl p-2.5 focus:outline-none focus:border-[#005ea6] shadow-xs"
            >
              {quotationPresets.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} — ₹{p.totalWithTax.toLocaleString("en-IN")}{" "}
                  {p.subsidyAmount ? `(Net: ₹${p.netPayable?.toLocaleString("en-IN")})` : ""}
                </option>
              ))}
            </select>
          </div>

          {/* Collapsible/Quick Client Details Editor */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 text-xs">
            <div>
              <label className="text-[10px] font-bold text-gray-400 block mb-0.5">Billed To (Client Name):</label>
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="w-full bg-slate-50 border border-gray-200 rounded-lg px-2.5 py-1.5 font-bold text-[#0c2340]"
                placeholder="Client Name"
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-gray-400 block mb-0.5">Mobile Number:</label>
              <input
                type="text"
                value={clientMobile}
                onChange={(e) => setClientMobile(e.target.value)}
                className="w-full bg-slate-50 border border-gray-200 rounded-lg px-2.5 py-1.5 font-bold text-[#0c2340]"
                placeholder="Mobile Number"
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-gray-400 block mb-0.5">Invoice/Quote No &amp; Date:</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={invoiceNo}
                  onChange={(e) => setInvoiceNo(e.target.value)}
                  className="w-20 bg-slate-50 border border-gray-200 rounded-lg px-2 py-1.5 font-bold text-[#0c2340]"
                  placeholder="Inv #"
                />
                <input
                  type="text"
                  value={invoiceDate}
                  onChange={(e) => setInvoiceDate(e.target.value)}
                  className="flex-1 bg-slate-50 border border-gray-200 rounded-lg px-2 py-1.5 font-bold text-[#0c2340]"
                  placeholder="Date"
                />
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            THE OFFICIAL TAX INVOICE & ESTIMATE DOCUMENT (MATCHES PRINTED INVOICE EXACTLY)
            ========================================================================= */}
        <div className="bg-white rounded-none sm:rounded-2xl border-2 border-black/80 shadow-2xl p-5 sm:p-8 md:p-10 font-sans text-gray-900 print:shadow-none print:border-black print:p-0">
          {/* Top Header: Company Brand Logo, Name & Credentials */}
          <div className="border-b-2 border-black pb-4 mb-3">
            <div className="flex items-start justify-between gap-4">
              {/* Brand Logo from Website */}
              <div className="flex flex-col items-center sm:items-start flex-shrink-0">
                <div className="relative w-28 h-20 sm:w-36 sm:h-24">
                  <Image
                    src="/images/logo.png"
                    alt="Prigo Logo - हमारा परिवार जनता बाजार"
                    fill
                    className="object-contain object-left"
                    priority
                  />
                </div>
              </div>

              {/* Company Details Center */}
              <div className="flex-1 text-center pr-4">
                <h1 className="text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-tight text-gray-950">
                  MK JANTABAZAR EQUIPMENT PVT. LTD
                </h1>
                <p className="text-[11px] sm:text-xs font-semibold text-gray-800 leading-tight mt-1">
                  House no 101, Deoria Road, Kasia, Kushinagar, Uttar Pradesh, 274402
                </p>
                <p className="text-[11px] sm:text-xs font-bold text-gray-900 mt-0.5">
                  Phone: 9936992282, 9336313866 &bull; Email: jantabazarfiltration@gmail.com
                </p>
                <div className="flex items-center justify-center gap-4 text-xs font-black text-gray-950 mt-1">
                  <span>GSTIN : 09AAOCM2533M1ZZ</span>
                  <span>PAN No: AAOCM2533M</span>
                </div>
              </div>

              {/* Copies Indicator Box */}
              <div className="hidden sm:block text-[10px] border border-gray-400 p-1.5 rounded text-gray-600 space-y-0.5 whitespace-nowrap">
                <div className="font-bold text-black border-b border-gray-300 pb-0.5">Original for Recipient</div>
                <div>Duplicate for Transporter</div>
                <div>Triplicate for Supplier</div>
              </div>
            </div>
          </div>

          {/* Title Ribbon: TAX INVOICE */}
          <div className="bg-gray-100 border border-black text-center py-1.5 mb-3 font-black tracking-widest uppercase text-sm sm:text-base">
            TAX INVOICE / OFFICIAL PROJECT ESTIMATE
          </div>

          {/* Invoice Meta Grid */}
          <div className="border border-black text-[11px] sm:text-xs grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-black mb-3">
            <div className="p-2 space-y-1">
              <div>
                <span className="text-gray-500">Invoice No:</span> <strong className="font-black text-black">{invoiceNo}</strong>
              </div>
              <div>
                <span className="text-gray-500">Invoice Date:</span> <strong className="font-bold">{invoiceDate}</strong>
              </div>
              <div>
                <span className="text-gray-500">Reverse Charge:</span> <strong>No</strong>
              </div>
            </div>

            <div className="p-2 space-y-1">
              <div>
                <span className="text-gray-500">Challan No:</span> <strong>-</strong>
              </div>
              <div>
                <span className="text-gray-500">Date of Supply:</span> <strong>{invoiceDate}</strong>
              </div>
              <div>
                <span className="text-gray-500">Place of Supply:</span> <strong>Uttar Pradesh</strong>
              </div>
            </div>

            <div className="p-2 space-y-1">
              <div>
                <span className="text-gray-500">State:</span> <strong>Uttar Pradesh</strong>
              </div>
              <div>
                <span className="text-gray-500">State Code:</span> <strong>09</strong>
              </div>
              <div>
                <span className="text-gray-500">Vehicle No:</span> <strong>-</strong>
              </div>
            </div>

            <div className="p-2 space-y-1">
              <div>
                <span className="text-gray-500">PO Date:</span> <strong>{invoiceDate}</strong>
              </div>
              <div>
                <span className="text-gray-500">LR Number:</span> <strong>-</strong>
              </div>
              <div>
                <span className="text-gray-500">Transporter:</span> <strong>-</strong>
              </div>
            </div>
          </div>

          {/* Receiver / Consignee Two-Column Table */}
          <div className="border border-black text-[11px] sm:text-xs grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-black mb-3">
            {/* Details of Receiver | Billed to */}
            <div className="p-2.5">
              <div className="font-black text-black border-b border-gray-300 pb-1 mb-1.5 uppercase text-[11px]">
                Details of Receiver | Billed to:
              </div>
              <div className="space-y-1 text-gray-800">
                <div>
                  <span className="text-gray-500 font-medium">Name:</span> <strong className="text-black font-black">{clientName}</strong>
                </div>
                <div>
                  <span className="text-gray-500 font-medium">Address:</span> <span>{clientAddress}</span>
                </div>
                <div>
                  <span className="text-gray-500 font-medium">MOBILE:</span> <strong className="text-black font-black">{clientMobile}</strong>
                </div>
                <div>
                  <span className="text-gray-500 font-medium">State:</span> Uttar Pradesh &nbsp;&nbsp;|&nbsp;&nbsp;{" "}
                  <span className="text-gray-500 font-medium">State Code:</span> 09
                </div>
              </div>
            </div>

            {/* Details of Consignee | Shipped to */}
            <div className="p-2.5">
              <div className="font-black text-black border-b border-gray-300 pb-1 mb-1.5 uppercase text-[11px]">
                Details of Consignee | Shipped to:
              </div>
              <div className="space-y-1 text-gray-800">
                <div>
                  <span className="text-gray-500 font-medium">Name:</span> <strong className="text-black font-black">{clientName}</strong>
                </div>
                <div>
                  <span className="text-gray-500 font-medium">Address:</span> <span>{clientAddress}</span>
                </div>
                <div>
                  <span className="text-gray-500 font-medium">MOBILE:</span> <strong className="text-black font-black">{clientMobile}</strong>
                </div>
                <div>
                  <span className="text-gray-500 font-medium">State:</span> Uttar Pradesh &nbsp;&nbsp;|&nbsp;&nbsp;{" "}
                  <span className="text-gray-500 font-medium">State Code:</span> 09
                </div>
              </div>
            </div>
          </div>

          {/* Main Product Line Items Table */}
          <div className="border border-black overflow-x-auto mb-3">
            <table className="w-full text-left border-collapse text-[11px] sm:text-xs">
              <thead>
                <tr className="border-b border-black bg-gray-100 font-black text-black text-center divide-x divide-black">
                  <th className="py-2 px-1 w-8">Sr. No.</th>
                  <th className="py-2 px-3 text-left">Name of product &amp; Full Specifications</th>
                  <th className="py-2 px-2 w-16">HSN/SAC</th>
                  <th className="py-2 px-2 w-12">QTY</th>
                  <th className="py-2 px-2 w-12">Unit</th>
                  <th className="py-2 px-2 w-20">Rate</th>
                  <th className="py-2 px-2 w-24">Taxable Value</th>
                  <th className="py-2 px-2 w-20" colSpan={2}>
                    CGST
                  </th>
                  <th className="py-2 px-2 w-20" colSpan={2}>
                    SGST
                  </th>
                  <th className="py-2 px-3 w-24 text-right">Total</th>
                </tr>
                <tr className="border-b border-black bg-gray-50 text-[10px] font-bold text-center divide-x divide-black">
                  <th colSpan={7}></th>
                  <th className="py-1 px-1">Rate</th>
                  <th className="py-1 px-1">Amount</th>
                  <th className="py-1 px-1">Rate</th>
                  <th className="py-1 px-1">Amount</th>
                  <th></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black font-medium">
                <tr className="divide-x divide-black align-top">
                  <td className="py-3 px-1 text-center font-bold">1</td>
                  <td className="py-3 px-3">
                    <div className="font-black text-black text-xs sm:text-sm whitespace-pre-line">
                      {selectedPreset.systemName}
                    </div>

                    <div className="mt-2.5 space-y-1.5 text-gray-800 text-[11px]">
                      <div className="font-bold text-blue-900">• {selectedPreset.panelDetail}</div>
                      <div className="font-bold text-blue-900">• {selectedPreset.inverterDetail}</div>
                      <div className="font-semibold text-gray-700 whitespace-pre-line">
                        • {selectedPreset.structureDetail}
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-2 text-center font-bold">{selectedPreset.hsn}</td>
                  <td className="py-3 px-2 text-center font-black">1</td>
                  <td className="py-3 px-2 text-center">NOS</td>
                  <td className="py-3 px-2 text-center font-bold">
                    ₹{selectedPreset.totalWithTax.toLocaleString("en-IN")}
                  </td>
                  <td className="py-3 px-2 text-center font-bold">
                    ₹{selectedPreset.taxableValue.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
                  </td>
                  <td className="py-3 px-1 text-center">{selectedPreset.cgstRate}%</td>
                  <td className="py-3 px-1 text-center font-bold">
                    ₹{selectedPreset.cgstAmount.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
                  </td>
                  <td className="py-3 px-1 text-center">{selectedPreset.sgstRate}%</td>
                  <td className="py-3 px-1 text-center font-bold">
                    ₹{selectedPreset.sgstAmount.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
                  </td>
                  <td className="py-3 px-3 text-right font-black text-black">
                    ₹{selectedPreset.totalWithTax.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                  </td>
                </tr>

                {/* Total Quantity Row */}
                <tr className="divide-x divide-black font-black bg-gray-50 border-t border-black text-center">
                  <td colSpan={3} className="py-1.5 px-3 text-right">
                    Total Quantity
                  </td>
                  <td className="py-1.5 px-2">1</td>
                  <td colSpan={2}></td>
                  <td className="py-1.5 px-2">
                    ₹{selectedPreset.taxableValue.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
                  </td>
                  <td></td>
                  <td className="py-1.5 px-1">
                    ₹{selectedPreset.cgstAmount.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
                  </td>
                  <td></td>
                  <td className="py-1.5 px-1">
                    ₹{selectedPreset.sgstAmount.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
                  </td>
                  <td className="py-1.5 px-3 text-right">
                    ₹{selectedPreset.totalWithTax.toLocaleString("en-IN")}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Amount In Words & Financial Summary */}
          <div className="border border-black grid grid-cols-1 sm:grid-cols-12 divide-y sm:divide-y-0 sm:divide-x divide-black mb-3 text-xs">
            <div className="sm:col-span-7 p-3 flex flex-col justify-between">
              <div>
                <span className="text-gray-500 font-bold block mb-1">Total Invoice Amount in words:</span>
                <div className="font-black text-sm sm:text-base text-black italic">
                  {selectedPreset.totalInWords}
                </div>
              </div>

              {/* Special PM Surya Ghar Subsidy Callout if applicable */}
              {selectedPreset.subsidyAmount && selectedPreset.subsidyAmount > 0 && (
                <div className="mt-3 p-2.5 bg-green-50 border border-green-300 rounded-lg text-green-950">
                  <div className="flex justify-between font-black text-xs text-green-800">
                    <span>Less: PM Surya Ghar Central Govt Subsidy:</span>
                    <span>- ₹{selectedPreset.subsidyAmount.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between font-black text-sm text-[#005ea6] pt-1 mt-1 border-t border-green-200">
                    <span>Net Effective Customer Investment:</span>
                    <span>₹{selectedPreset.netPayable?.toLocaleString("en-IN")}*</span>
                  </div>
                  <p className="text-[10px] text-green-700 mt-1">
                    *Govt subsidy is deposited directly into customer&apos;s bank account via DBT post DISCOM commissioning.
                  </p>
                </div>
              )}
            </div>

            <div className="sm:col-span-5 p-3 space-y-1.5 font-bold text-gray-800">
              <div className="flex justify-between text-xs">
                <span>Total Amount Before Tax :</span>
                <span>₹{selectedPreset.taxableValue.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between text-xs text-gray-600">
                <span>Add : CGST :</span>
                <span>₹{selectedPreset.cgstAmount.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between text-xs text-gray-600">
                <span>Add : SGST :</span>
                <span>₹{selectedPreset.sgstAmount.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between text-xs pt-1 border-t border-gray-300 text-gray-700">
                <span>Tax Amount : GST :</span>
                <span>
                  ₹{(selectedPreset.cgstAmount + selectedPreset.sgstAmount).toLocaleString("en-IN", {
                    maximumFractionDigits: 2,
                  })}
                </span>
              </div>
              <div className="flex justify-between text-base font-black text-black pt-1 border-t-2 border-black">
                <span>Amount With Tax :</span>
                <span>₹{selectedPreset.totalWithTax.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</span>
              </div>
            </div>
          </div>

          {/* Bank Details & Authorised Signatory */}
          <div className="border border-black grid grid-cols-1 sm:grid-cols-12 divide-y sm:divide-y-0 sm:divide-x divide-black mb-3 text-xs">
            {/* Bank Details matching invoice */}
            <div className="sm:col-span-6 p-3">
              <div className="font-black text-black border-b border-gray-300 pb-1 mb-2 uppercase text-[11px] flex items-center justify-between">
                <span>Bank Details (For NEFT / RTGS / Cheque)</span>
                <Building2 className="w-3.5 h-3.5 text-gray-500" />
              </div>
              <div className="space-y-1 font-semibold text-gray-800">
                <div>
                  <span className="text-gray-500">Account Holder Name :</span>{" "}
                  <strong className="text-black font-black uppercase">Mk jantabazar equipment pvt ltd</strong>
                </div>
                <div>
                  <span className="text-gray-500">Bank Account Number :</span>{" "}
                  <strong className="text-black font-black tracking-wider text-sm">60541546897</strong>
                </div>
                <div>
                  <span className="text-gray-500">Bank IFSC Code :</span>{" "}
                  <strong className="text-black font-black tracking-wider">MAHB0002781</strong>
                </div>
                <div>
                  <span className="text-gray-500">Bank Name :</span> <strong>Bank of Maharashtra</strong>
                </div>
                <div>
                  <span className="text-gray-500">Bank Branch Name :</span> <strong>KASIA</strong>
                </div>
              </div>
            </div>

            {/* Authorised Signatory matching invoice */}
            <div className="sm:col-span-6 p-3 flex flex-col justify-between text-right">
              <div className="text-[11px] text-gray-500 italic">
                Certified that the particular given above are true and correct
              </div>

              <div className="pt-8 pb-1">
                <div className="font-black text-xs sm:text-sm text-black">
                  For, MK JANTABAZAR EQUIPMENT PVT. LTD
                </div>

                {/* Digital Signature cursive mark */}
                <div className="my-1 text-2xl font-serif italic text-blue-900 tracking-wider">
                  Manish Kumar Patel
                </div>

                <div className="text-[11px] font-bold text-gray-600">Authorised Signatory</div>
              </div>
            </div>
          </div>

          {/* Terms and Conditions (Verbatim from Invoice) */}
          <div className="border border-black p-3 text-[10px] sm:text-[11px] leading-relaxed text-gray-700">
            <div className="font-black text-black uppercase tracking-wider mb-1.5">Terms And Conditions:</div>
            <ol className="list-decimal list-inside space-y-0.5">
              <li>This is an electronically generated quotation / invoice document.</li>
              <li>All disputes are subject to KUSHINAGAR jurisdiction.</li>
              <li>RO Membrane Without warranty &amp; Guarantee.</li>
              <li>Electric Motor &amp; Components will be warranty under Manufacturing Company.</li>
              <li>Goods sold will not be returned or exchanged under any condition.</li>
              <li>Installation is dependent on site clearance and technical readiness.</li>
              <li>Technician&apos;s fare for installation or service charged by customer.</li>
              <li>If spare damaged during transport, responsibility goes to transport carrier not to Company.</li>
              <li>Service provided by company after email and video sent, but spare provided by customer at the time of service.</li>
              <li>Panel, Inverter, Battery, GTI, VFD warranty comes under Manufacturing Company (25-Yr Panel, 5-Yr Inverter).</li>
              <li>Service is provided through online video call, remote telemetry and certified field technicians.</li>
              <li>Without bill / invoice no warranty or guarantee can be claimed.</li>
              <li>3 Times service in one year, on each service customer can provide photos to company email ID: jantabazarfiltration@gmail.com.</li>
            </ol>
          </div>
        </div>

        {/* Bottom Floating Action Bar for Mobile & Desktop */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-2xl bg-white shadow-md border border-gray-200 print:hidden">
          <div className="text-xs text-gray-600">
            <strong className="text-[#0c2340] block text-sm">Need a Custom Quote or Rooftop Feasibility Inspection?</strong>
            Our Kushinagar solar engineers visit your home/site within 24–48 hours across Uttar Pradesh &amp; Bihar.
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={handleWhatsAppShare}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition-colors cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span>Send to WhatsApp</span>
            </button>

            <button
              onClick={() => setSurveyModalOpen(true)}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-6 py-3 rounded-xl bg-[#005ea6] hover:bg-[#004880] text-white font-black text-xs shadow-md transition-colors cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Site Survey</span>
            </button>
          </div>
        </div>
      </div>

      {/* =========================================================================
          BOOK FREE SITE SURVEY MODAL
          ========================================================================= */}
      {surveyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-fadeIn print:hidden">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl relative border border-gray-200">
            <button
              onClick={() => setSurveyModalOpen(false)}
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-700 p-1 rounded-full hover:bg-gray-100"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-5">
              <span className="text-[11px] font-black text-orange-600 uppercase tracking-wider block mb-1">
                PRIGO TECHNICAL FIELD SURVEY
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-[#0c2340]">
                Book Solar Rooftop Site Survey
              </h3>
              <p className="text-xs text-gray-500 font-medium mt-1">
                Our certified engineer will conduct a rooftop shadow analysis, structure load check, and DISCOM feasibility test.
              </p>
            </div>

            {surveySubmitted ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="font-black text-lg text-[#0c2340]">Survey Booked Successfully!</h4>
                <p className="text-xs text-gray-600 max-w-xs mx-auto">
                  Opening WhatsApp to connect you directly with engineer Manish Kumar Patel...
                </p>
              </div>
            ) : (
              <form onSubmit={handleSurveySubmit} className="space-y-3.5 text-xs">
                <div>
                  <label className="font-bold text-gray-700 block mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full bg-slate-50 border border-gray-300 rounded-xl px-3 py-2.5 font-semibold text-gray-900 focus:outline-none focus:border-[#005ea6]"
                    placeholder="e.g. Raju Prasad"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-gray-700 block mb-1">Mobile Number *</label>
                    <input
                      type="tel"
                      required
                      value={clientMobile}
                      onChange={(e) => setClientMobile(e.target.value)}
                      className="w-full bg-slate-50 border border-gray-300 rounded-xl px-3 py-2.5 font-semibold text-gray-900 focus:outline-none focus:border-[#005ea6]"
                      placeholder="e.g. 9936992282"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-gray-700 block mb-1">Preferred Survey Date</label>
                    <input
                      type="date"
                      value={surveyDate}
                      onChange={(e) => setSurveyDate(e.target.value)}
                      className="w-full bg-slate-50 border border-gray-300 rounded-xl px-3 py-2.5 font-semibold text-gray-900 focus:outline-none focus:border-[#005ea6]"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-bold text-gray-700 block mb-1">Site Location / Village / City *</label>
                  <input
                    type="text"
                    required
                    value={clientAddress}
                    onChange={(e) => setClientAddress(e.target.value)}
                    className="w-full bg-slate-50 border border-gray-300 rounded-xl px-3 py-2.5 font-semibold text-gray-900 focus:outline-none focus:border-[#005ea6]"
                    placeholder="e.g. Kasia, Kushinagar, UP"
                  />
                </div>

                <div>
                  <label className="font-bold text-gray-700 block mb-1">Project Selected</label>
                  <div className="p-2.5 bg-blue-50 border border-blue-200 rounded-xl text-blue-950 font-bold text-xs">
                    {selectedPreset.name} (₹{selectedPreset.totalWithTax.toLocaleString("en-IN")})
                  </div>
                </div>

                <div>
                  <label className="font-bold text-gray-700 block mb-1">Additional Requirements (Optional)</label>
                  <textarea
                    rows={2}
                    value={surveyNotes}
                    onChange={(e) => setSurveyNotes(e.target.value)}
                    className="w-full bg-slate-50 border border-gray-300 rounded-xl px-3 py-2 font-semibold text-gray-900 focus:outline-none focus:border-[#005ea6]"
                    placeholder="e.g. Need Atta Chakki 10HP motor inspection or rooftop shadow analysis"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-gradient-to-r from-[#005ea6] to-sky-700 hover:from-[#004880] hover:to-sky-800 text-white font-black text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Confirm Survey Booking via WhatsApp</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
