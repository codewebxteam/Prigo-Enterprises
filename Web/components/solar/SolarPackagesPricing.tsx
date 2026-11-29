"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Zap,
  BatteryCharging,
  Cpu,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Award,
  HelpCircle,
  FileCheck,
  TrendingDown,
  PhoneCall,
  Wheat,
  Printer,
  Share2,
  Calendar,
  FileText,
  BadgeCheck,
  Building,
  MapPin,
  Mail,
  Phone,
  User,
  X,
  Check,
} from "lucide-react";

type ProjectType = "ongrid" | "offgrid" | "hybrid" | "chakki";

export default function SolarPackagesPricing() {
  const [activeType, setActiveType] = useState<ProjectType>("ongrid");

  // Quotation Customizer States
  const [qType, setQType] = useState<ProjectType>("ongrid");
  const [qCapacity, setQCapacity] = useState<string>("3kw");
  const [qBrand, setQBrand] = useState<string>("amric");

  // Customer Personalized Details (Optional for quote personalization)
  const [customerName, setCustomerName] = useState<string>("");
  const [customerCity, setCustomerCity] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");

  // Survey Booking Modal State
  const [surveyModalOpen, setSurveyModalOpen] = useState<boolean>(false);
  const [surveySubmitted, setSurveySubmitted] = useState<boolean>(false);
  const [surveyRoofType, setSurveyRoofType] = useState<string>("RCC Concrete Roof");

  // Quotation Number & Date
  const [quoteId, setQuoteId] = useState<string>("MKJ-SLR-2026-1048");
  const [currentDateStr, setCurrentDateStr] = useState<string>("29-Nov-2026");

  useEffect(() => {
    const today = new Date();
    const formatted = today.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
    setCurrentDateStr(formatted);
    const randomHash = Math.floor(1000 + Math.random() * 9000);
    setQuoteId(`MKJ-SLR-${today.getFullYear()}-${randomHash}`);
  }, []);

  // Authorized Brands
  const authorizedBrands = [
    { name: "TATA Power Solar", badge: "Tier-1 Indian Brand" },
    { name: "Adani Solar", badge: "High Efficiency" },
    { name: "Waaree Energies", badge: "Global Certified" },
    { name: "Luminous", badge: "Household Trust" },
    { name: "UTL / Fujiyama", badge: "Best Value & Tech" },
    { name: "Amric Solar", badge: "High Performance" },
  ];

  // Components Included
  const includedComponents = [
    { title: "Solar Panels", desc: "DCR & Non-DCR Mono PERC / TopCon High Efficiency" },
    { title: "Solar Inverters", desc: "GTI (Grid-Tie), Hybrid, or Heavy-Duty Pure Sine Wave" },
    { title: "Battery Bank", desc: "150Ah Solar Rated (Heavy-Duty Lead-Acid or Lithium-ion)" },
    { title: "Nextbrio VFD", desc: "Variable Frequency Drive for Atta Chakki & Agri Motors" },
    { title: "GI Structure & BOS", desc: "Hot-Dip Galvanized Purlin, Rafter, ACDB, DCDB, Earthing, LA & Wire" },
  ];

  // Quotation Pricing Lookup Logic
  const getQuoteDetails = () => {
    let title = "";
    let gross = 0;
    let subsidy = 0;
    let units = "";
    let monthlySavings = "";
    let panelWatts = "550W Mono PERC DCR Grade";
    let panelCount = "6 Panels (3,300W Peak)";
    let battery = "None (Direct Net-Metered Grid Connected)";
    let inverter = "3 kW High Efficiency Grid-Tie Inverter (GTI)";
    let structure = "Elevated Hot-Dip GI Structure (Purlin, Rafter, 150 km/h Wind Rated)";

    if (qType === "ongrid") {
      subsidy = 108000;
      if (qCapacity === "3kw") {
        title = "3 kW On-Grid Rooftop Solar Project (PM Surya Ghar Approved)";
        units = "12 to 15 Units / Day (~400 Units / Month)";
        monthlySavings = "₹2,800 to ₹3,500 / Month (~₹40,000 / Year)";
        panelCount = "6 Panels (3,300W Peak)";
        inverter = "3 kW High Efficiency Single-Phase Grid-Tie Inverter (GTI)";
        if (qBrand === "amric") gross = 160000;
        else if (qBrand === "utl") gross = 170000;
        else gross = 175000;
      } else {
        // 5kw
        title = "5 kW On-Grid Rooftop Solar Project (PM Surya Ghar Approved)";
        units = "20 to 25 Units / Day (~700 Units / Month)";
        monthlySavings = "₹5,000 to ₹6,500 / Month (~₹70,000 / Year)";
        panelCount = "10 Panels (5,500W Peak)";
        inverter = "5 kW Three-Phase / Single-Phase Grid-Tie Inverter (GTI)";
        if (qBrand === "amric") gross = 270000;
        else if (qBrand === "utl") gross = 280000;
        else gross = 300000;
      }
    } else if (qType === "offgrid") {
      subsidy = 0;
      panelWatts = "550W Mono PERC Panels";
      inverter = "Pure Sine Wave Off-Grid Solar PCU with Dual MPPT";
      if (qCapacity === "3kw") {
        title = "3 kW Off-Grid Solar System with Battery Backup";
        units = "12 to 15 Units / Day + 24x7 Power Backup";
        monthlySavings = "Zero Power Outages / Diesel Cut";
        panelCount = "6 Panels (3,300W Peak)";
        battery = "4x 150Ah C10 Tall Tubular Solar Batteries (48V Bank)";
        if (qBrand === "amric") gross = 150000;
        else if (qBrand === "utl") gross = 160000;
        else if (qBrand === "luminous") gross = 170000;
        else gross = 185000; // tata, waaree, adani
      } else if (qCapacity === "5kw") {
        title = "5 kW Off-Grid Solar System with Heavy Battery Bank";
        units = "20 to 25 Units / Day + High-Capacity Backup";
        monthlySavings = "100% Complete Grid Independence";
        panelCount = "10 Panels (5,500W Peak)";
        battery = "8x 150Ah C10 Tall Tubular Solar Batteries (96V Bank)";
        if (qBrand === "amric") gross = 235000;
        else if (qBrand === "utl") gross = 250000;
        else if (qBrand === "luminous") gross = 270000;
        else gross = 280000; // tata, waaree, adani
      } else {
        // 10kw
        title = "10 kW Industrial Commercial Off-Grid Solar Bank";
        units = "40 to 50 Units / Day";
        monthlySavings = "Heavy Institutional Load Operation";
        panelCount = "18 Panels (9,900W Peak)";
        battery = "16x 150Ah Heavy Duty Tubular / Lithium Energy Bank";
        gross = 520000;
      }
    } else if (qType === "hybrid") {
      subsidy = 0;
      inverter = "Smart Multi-Mode Hybrid Solar Inverter (Export + Battery Storage)";
      if (qCapacity === "3kw") {
        title = "3 kW Hybrid Solar System (Grid-Export + Battery)";
        units = "Powers Home + Battery Charge + Surplus Export to Grid";
        monthlySavings = "Dual Advantage: Savings + 24x7 Backup";
        panelCount = "6 Panels (3,300W Peak DCR)";
        battery = "150Ah C10 Solar Battery Bank";
        if (qBrand === "amric") gross = 205000;
        else if (qBrand === "utl") gross = 220000;
        else if (qBrand === "luminous") gross = 240000;
        else gross = 260000; // adani, tata, waaree
      } else {
        // 5kw
        title = "5 kW Hybrid Solar System (Grid-Export + Battery)";
        units = "Heavy Load Multi-Mode Solar Operation";
        monthlySavings = "Powers ACs + High Storage + Export";
        panelCount = "10 Panels (5,500W Peak DCR)";
        battery = "High-Capacity 150Ah Solar Battery Bank";
        if (qBrand === "amric") gross = 295000;
        else if (qBrand === "utl") gross = 320000;
        else if (qBrand === "luminous") gross = 328000;
        else gross = 350000; // adani, tata, waaree
      }
    } else {
      // chakki
      subsidy = 0;
      battery = "Direct Sun-Drive via Nextbrio VFD (Zero Battery Required)";
      inverter = "Nextbrio High-Torque Variable Frequency Drive (VFD)";
      structure = "Heavy Industrial Galvanized Steel High-Rise Frame";
      if (qCapacity === "7.5kw") {
        title = "7.5 kW Solar Atta Chakki / Agricultural VFD Project";
        units = "Runs 5 HP to 7.5 HP 3-Phase Electric Motor";
        monthlySavings = "100% Diesel Free (~₹25,000/month saved)";
        panelCount = "14 Panels (7,700W Peak)";
        if (qBrand === "amric") gross = 235000;
        else if (qBrand === "utl") gross = 250000;
        else gross = 270000;
      } else if (qCapacity === "10kw") {
        title = "10 kW Solar Atta Chakki / Flour Mill Project";
        units = "Runs 10 HP Continuous Flour Mill Motor";
        monthlySavings = "Zero Commercial Tariff (~₹35,000/month saved)";
        panelCount = "18 Panels (9,900W Peak)";
        if (qBrand === "amric") gross = 340000;
        else if (qBrand === "utl") gross = 360000;
        else gross = 375000;
      } else {
        // 15kw
        title = "15 kW Industrial Solar Atta Chakki & Expeller Line";
        units = "Runs 15 HP Heavy Mill + Mustard Oil Expeller Line";
        monthlySavings = "Total Agro-Industry Power Independence";
        panelCount = "28 Panels (15,400W Peak)";
        if (qBrand === "amric") gross = 475000;
        else if (qBrand === "utl") gross = 500000;
        else gross = 520000;
      }
    }

    const net = gross - subsidy;
    return {
      title,
      gross,
      subsidy,
      net,
      units,
      monthlySavings,
      panelWatts,
      panelCount,
      battery,
      inverter,
      structure,
    };
  };

  const quote = getQuoteDetails();

  const getBrandDisplayName = (id: string) => {
    switch (id) {
      case "amric":
        return "Amric Solar";
      case "utl":
        return "UTL / Fujiyama";
      case "luminous":
        return "Luminous Solar";
      case "tata":
        return "TATA Power Solar";
      case "waaree":
        return "Waaree Energies";
      case "adani":
        return "Adani Solar";
      default:
        return "Tier-1 Solar Brand";
    }
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const handleWhatsAppQuote = () => {
    if (typeof window !== "undefined") {
      const brandName = getBrandDisplayName(qBrand);
      const custGreeting = customerName.trim() ? `Dear ${customerName.trim()},\n\n` : "";

      const text = encodeURIComponent(
        `${custGreeting}*OFFICIAL SOLAR PROJECT QUOTATION & ESTIMATE*\n` +
          `*Company:* MK JANTABAZAR EQUIPMENT PVT.LTD\n` +
          `*Address:* House no 101, Deoria Road, Kasia, Kushinagar, UP - 274402\n` +
          `*Contact:* +91 9936992282, +91 9336313866\n` +
          `*GSTIN:* 09AAOCM2533M1ZZ | *PAN:* AAOCM2533M\n` +
          `*Quotation Ref:* ${quoteId}\n` +
          `-----------------------------------------\n` +
          `*Project:* ${quote.title}\n` +
          `*Brand Selected:* ${brandName}\n` +
          `*PV Modules:* ${quote.panelCount} (${quote.panelWatts})\n` +
          `*Inverter/Drive:* ${quote.inverter}\n` +
          `*Battery Storage:* ${quote.battery}\n` +
          `*Mounting Structure:* ${quote.structure}\n` +
          `*Expected Daily Output:* ${quote.units}\n` +
          `-----------------------------------------\n` +
          `*Total Gross System Cost:* ₹${quote.gross.toLocaleString("en-IN")}\n` +
          (quote.subsidy > 0
            ? `*Less PM Surya Ghar Govt Subsidy:* -₹${quote.subsidy.toLocaleString("en-IN")} (Direct DBT to Bank)\n`
            : "") +
          `*★ NET PAYABLE BY CUSTOMER:* ₹${quote.net.toLocaleString("en-IN")}*\n` +
          `*Estimated Monthly Savings:* ${quote.monthlySavings}\n` +
          `-----------------------------------------\n` +
          `*Includes:* Complete Supply, Installation, Testing, Commissioning, ACDB/DCDB, Earthing, LA & Full DISCOM Net-Metering Liaison.\n` +
          `*Warranties:* 25-Year Panel Performance | 5-Year Inverter & Battery Warranty.\n\n` +
          `*View Live Digital Quotation & Download PDF:*\n${window.location.href}`
      );
      window.open(`https://api.whatsapp.com/send?text=${text}`, "_blank");
    }
  };

  const handleSurveySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSurveySubmitted(true);
  };

  return (
    <>
      <section className="relative w-full py-12 sm:py-20 bg-gradient-to-b from-[#f7faff] via-white to-[#f7faff]" id="packages">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 print:hidden">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200/80 text-orange-600 text-xs font-black tracking-wider uppercase mb-3 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-orange-500 fill-orange-500" />
              <span>MK JANTABAZAR EQUIPMENT PVT.LTD • OFFICIAL QUOTATION PORTAL</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0c2340] tracking-tight leading-[1.15] mb-3">
              Solar Project Quotations &amp; <span className="text-[#005ea6]">Estimates.</span>
            </h2>

            <p className="text-xs sm:text-sm md:text-base text-gray-600 font-medium leading-relaxed max-w-2xl mx-auto">
              Customized project proposals backed by manufacturer warranties from Tata, Adani, Waaree, Luminous, UTL &amp; Amric.
              Generate your formal estimate, calculate your government subsidy, download a PDF, or book a site survey.
            </p>

            {/* Authorized Partner Marquee / Pills */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mr-1">
                Authorized Brands:
              </span>
              {authorizedBrands.map((b, idx) => (
                <div
                  key={idx}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-gray-200/80 shadow-xs text-xs font-bold text-[#0c2340]"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#005ea6]" />
                  <span>{b.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* =========================================================================
              WHAT IS INCLUDED IN EVERY PRIGO SOLAR PROJECT (UPPERMOST SECTION)
              ========================================================================= */}
          <div className="mb-14 bg-white rounded-3xl p-6 sm:p-10 border border-gray-100 shadow-xl print:hidden">
            <div className="max-w-2xl mb-8">
              <span className="text-xs font-black text-orange-600 uppercase tracking-widest">
                WHAT IS INCLUDED IN EVERY PRIGO SOLAR PROJECT
              </span>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-[#0c2340] mt-1">
                Complete Hardware, Engineering &amp; Warranty Standard
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 font-medium mt-1.5">
                Every Prigo Solar installation by MK Jantabazar Equipment Pvt. Ltd. is an end-to-end turnkey project. We supply tier-1 components, certified installation, and take care of complete DISCOM liaison &amp; subsidies.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {includedComponents.map((item, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-gray-100 hover:border-blue-200 transition-all">
                  <div className="w-8 h-8 rounded-xl bg-blue-100 text-[#005ea6] flex items-center justify-center font-black text-xs mb-3">
                    0{idx + 1}
                  </div>
                  <h4 className="font-black text-sm text-[#0c2340] mb-1">{item.title}</h4>
                  <p className="text-xs text-gray-500 font-medium leading-relaxed">{item.desc}</p>
                </div>
              ))}

              {/* Talk to Expert Card */}
              <div className="p-4 rounded-2xl bg-gradient-to-br from-[#005ea6] to-sky-700 text-white flex flex-col justify-between">
                <div>
                  <h4 className="font-black text-sm mb-1">Need a Custom Solar Project?</h4>
                  <p className="text-xs text-blue-100 font-medium leading-relaxed">
                    Call our certified solar engineers for free rooftop shadow analysis and ROI report.
                  </p>
                </div>
                <div className="flex items-center gap-2 mt-3 flex-wrap">
                  <a
                    href="tel:9936992282"
                    className="inline-flex items-center gap-1.5 text-xs font-black bg-white text-[#005ea6] px-3.5 py-1.5 rounded-full hover:bg-gray-100 transition-colors"
                  >
                    <PhoneCall className="w-3 h-3" />
                    <span>9936992282</span>
                  </a>
                  <a
                    href="tel:9336313866"
                    className="inline-flex items-center gap-1.5 text-xs font-black bg-white text-[#005ea6] px-3.5 py-1.5 rounded-full hover:bg-gray-100 transition-colors"
                  >
                    <PhoneCall className="w-3 h-3" />
                    <span>9336313866</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================================
              FEATURED: LIVE INTERACTIVE DIGITAL QUOTATION CUSTOMIZER & OFFICIAL SLIP
              ========================================================================= */}
          <div className="mb-16 bg-white rounded-3xl p-5 sm:p-8 lg:p-10 shadow-2xl border-2 border-blue-100 relative overflow-hidden" id="quotation-generator">
            {/* Top Toolbar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-gray-200 gap-4 print:hidden">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <FileText className="w-5 h-5 text-[#005ea6]" />
                  <h3 className="text-xl sm:text-2xl font-black text-[#0c2340]">
                    Customize Your Project Quotation
                  </h3>
                </div>
                <p className="text-xs text-gray-500 font-semibold">
                  Select your system, capacity, and brand to generate an official proposal with full BOM and subsidy math.
                </p>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#0c2340] hover:bg-black text-white font-bold text-xs transition-colors cursor-pointer shadow-sm"
                >
                  <Printer className="w-3.5 h-3.5 text-blue-300" />
                  <span>Print Quotation / Save PDF</span>
                </button>

                <button
                  onClick={handleWhatsAppQuote}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition-colors cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share on WhatsApp</span>
                </button>

                <button
                  onClick={() => setSurveyModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-xs shadow-sm transition-all cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book a Site Survey</span>
                </button>
              </div>
            </div>

            {/* Interactive Selectors Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 my-6 p-4 rounded-2xl bg-[#f8fbfe] border border-blue-50 print:hidden">
              {/* 1. Project Type Selector */}
              <div>
                <label className="text-xs font-black text-gray-600 uppercase tracking-wider block mb-1.5">
                  1. Select System Type
                </label>
                <select
                  value={qType}
                  onChange={(e) => {
                    const val = e.target.value as ProjectType;
                    setQType(val);
                    if (val === "chakki") setQCapacity("7.5kw");
                    else setQCapacity("3kw");
                  }}
                  className="w-full text-xs sm:text-sm font-bold bg-white text-gray-800 border border-gray-300 rounded-xl p-2.5 focus:outline-none focus:border-[#005ea6] shadow-xs"
                >
                  <option value="ongrid">⚡ On-Grid (PM Surya Ghar Subsidy)</option>
                  <option value="offgrid">🔋 Off-Grid (150Ah Battery Backup)</option>
                  <option value="hybrid">🔄 Hybrid (Grid + Battery)</option>
                  <option value="chakki">🌾 Solar Atta Chakki (VFD)</option>
                </select>
              </div>

              {/* 2. Capacity Selector */}
              <div>
                <label className="text-xs font-black text-gray-600 uppercase tracking-wider block mb-1.5">
                  2. Select System Capacity
                </label>
                <select
                  value={qCapacity}
                  onChange={(e) => setQCapacity(e.target.value)}
                  className="w-full text-xs sm:text-sm font-bold bg-white text-gray-800 border border-gray-300 rounded-xl p-2.5 focus:outline-none focus:border-[#005ea6] shadow-xs"
                >
                  {qType === "chakki" ? (
                    <>
                      <option value="7.5kw">7.5 kW Project (5–7.5 HP Motor)</option>
                      <option value="10kw">10 kW Project (10 HP Atta Chakki)</option>
                      <option value="15kw">15 kW Project (15 HP Heavy Mill + Expeller)</option>
                    </>
                  ) : (
                    <>
                      <option value="3kw">3 kW System (12–15 Units/Day • 2-3 BHK)</option>
                      <option value="5kw">5 kW System (20–25 Units/Day • Villas &amp; ACs)</option>
                      {qType === "offgrid" && <option value="10kw">10 kW Commercial Bank</option>}
                    </>
                  )}
                </select>
              </div>

              {/* 3. Brand Selector */}
              <div>
                <label className="text-xs font-black text-gray-600 uppercase tracking-wider block mb-1.5">
                  3. Select Preferred Brand
                </label>
                <select
                  value={qBrand}
                  onChange={(e) => setQBrand(e.target.value)}
                  className="w-full text-xs sm:text-sm font-bold bg-white text-gray-800 border border-gray-300 rounded-xl p-2.5 focus:outline-none focus:border-[#005ea6] shadow-xs"
                >
                  <option value="amric">Amric Solar</option>
                  <option value="utl">UTL / Fujiyama</option>
                  <option value="luminous">Luminous Solar</option>
                  {qType !== "chakki" && (
                    <>
                      <option value="tata">TATA Power Solar</option>
                      <option value="waaree">Waaree Energies</option>
                      <option value="adani">Adani Solar</option>
                    </>
                  )}
                </select>
              </div>
            </div>

            {/* Optional Customer Personalization Form */}
            <div className="mb-6 p-4 rounded-2xl bg-slate-50 border border-gray-200/70 grid grid-cols-1 sm:grid-cols-3 gap-3 print:hidden">
              <div>
                <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-1">
                  Customer / Business Name (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Ramesh Kumar / Sharma Flour Mill"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full text-xs bg-white border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-[#005ea6]"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-1">
                  City / Location (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Kushinagar / Deoria / Gorakhpur"
                  value={customerCity}
                  onChange={(e) => setCustomerCity(e.target.value)}
                  className="w-full text-xs bg-white border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-[#005ea6]"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-1">
                  Customer Phone (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. +91 98765 XXXXX"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full text-xs bg-white border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-[#005ea6]"
                />
              </div>
            </div>

            {/* =========================================================================
                THE FORMAL OFFICIAL QUOTATION DOCUMENT (EXACT LETTERHEAD & PRINT VIEW)
                ========================================================================= */}
            <div
              id="printable-quotation"
              className="bg-white rounded-2xl p-6 sm:p-9 border-2 border-gray-300 relative shadow-sm text-gray-800"
            >
              {/* Formal Company Header Letterhead */}
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-6 border-b-2 border-gray-800 gap-4">
                <div className="flex items-center gap-4">
                  {/* Company Logo from website */}
                  <div className="relative w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0">
                    <Image
                      src="/images/logo.png"
                      alt="Prigo Energy - MK Jantabazar Equipment Pvt. Ltd."
                      fill
                      className="object-contain"
                    />
                  </div>

                  <div>
                    <h3 className="text-xl sm:text-2xl font-black text-[#0c2340] tracking-tight uppercase">
                      MK JANTABAZAR EQUIPMENT PVT.LTD
                    </h3>
                    <p className="text-xs text-gray-600 font-semibold leading-relaxed mt-0.5">
                      House no 101, Deoria Road, Kasia, Kushinagar, Kushinagar, Uttar Pradesh - 274402
                    </p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600 font-bold mt-1">
                      <span>Tel: +91 9936992282, +91 9336313866</span>
                      <span>Email: jantabazarfiltration@gmail.com</span>
                    </div>
                  </div>
                </div>

                <div className="text-left md:text-right bg-slate-50 p-3 rounded-xl border border-gray-200">
                  <div className="text-xs font-black text-[#005ea6]">GSTIN: 09AAOCM2533M1ZZ</div>
                  <div className="text-xs font-black text-gray-700">PAN No: AAOCM2533M</div>
                  <div className="text-[11px] text-gray-500 font-bold mt-1">PM Surya Ghar Registered Vendor</div>
                </div>
              </div>

              {/* Quotation Metadata Banner */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-4 border-b border-gray-200 gap-2 text-xs">
                <div>
                  <span className="text-gray-400 font-bold uppercase text-[10px]">Proposal Prepared For:</span>
                  <div className="font-black text-sm text-[#0c2340]">
                    {customerName.trim() ? customerName : "Valued Customer"}
                    {customerCity.trim() ? ` (${customerCity})` : ""}
                  </div>
                  {customerPhone.trim() && <div className="text-gray-500 font-medium">Contact: {customerPhone}</div>}
                </div>

                <div className="text-left sm:text-right">
                  <div className="font-bold text-gray-700">
                    Quotation Ref: <strong className="text-[#005ea6]">{quoteId}</strong>
                  </div>
                  <div className="text-gray-500 font-medium">
                    Date of Issue: <strong>{currentDateStr}</strong> | Validity: <strong>30 Days</strong>
                  </div>
                </div>
              </div>

              {/* Project Title & System Overview */}
              <div className="my-5 p-4 rounded-xl bg-blue-50/50 border border-blue-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-orange-600 bg-orange-100/70 px-2.5 py-0.5 rounded-full inline-block mb-1">
                    PROJECT TITLE
                  </span>
                  <h4 className="text-lg sm:text-xl font-black text-[#0c2340]">{quote.title}</h4>
                  <p className="text-xs text-gray-600 font-medium mt-0.5">
                    Authorized OEM Brand: <strong>{getBrandDisplayName(qBrand)}</strong>
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <span className="text-[10px] font-bold text-gray-400 uppercase block">Daily Expected Output</span>
                  <span className="text-sm font-black text-emerald-800">{quote.units}</span>
                </div>
              </div>

              {/* Itemized Bill of Materials (BOM) Table */}
              <div className="my-6 overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-100 border-y-2 border-gray-300 text-gray-700 font-black uppercase text-[10.5px]">
                      <th className="py-2.5 px-3">S.No</th>
                      <th className="py-2.5 px-3">Item Description &amp; Technical Specifications</th>
                      <th className="py-2.5 px-3">Brand / Make</th>
                      <th className="py-2.5 px-3">Qty / Rating</th>
                      <th className="py-2.5 px-3 text-right">Warranty</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 font-medium text-gray-700">
                    <tr>
                      <td className="py-2.5 px-3 font-bold text-[#0c2340]">1.</td>
                      <td className="py-2.5 px-3">
                        <strong className="text-[#0c2340] block">Solar Photovoltaic (PV) Modules</strong>
                        High-efficiency Mono PERC / TopCon Half-Cut DCR Modules ({quote.panelWatts})
                      </td>
                      <td className="py-2.5 px-3 font-bold text-[#005ea6]">{getBrandDisplayName(qBrand)}</td>
                      <td className="py-2.5 px-3">{quote.panelCount}</td>
                      <td className="py-2.5 px-3 text-right font-bold text-green-700">25 Years</td>
                    </tr>

                    <tr>
                      <td className="py-2.5 px-3 font-bold text-[#0c2340]">2.</td>
                      <td className="py-2.5 px-3">
                        <strong className="text-[#0c2340] block">Power Conditioning Unit / Inverter / Drive</strong>
                        {quote.inverter}
                      </td>
                      <td className="py-2.5 px-3 font-bold text-[#005ea6]">{getBrandDisplayName(qBrand)}</td>
                      <td className="py-2.5 px-3">1 Set</td>
                      <td className="py-2.5 px-3 text-right font-bold text-green-700">5 Years</td>
                    </tr>

                    <tr>
                      <td className="py-2.5 px-3 font-bold text-[#0c2340]">3.</td>
                      <td className="py-2.5 px-3">
                        <strong className="text-[#0c2340] block">Energy Storage / Battery Bank</strong>
                        {quote.battery}
                      </td>
                      <td className="py-2.5 px-3 font-bold text-[#005ea6]">{getBrandDisplayName(qBrand)}</td>
                      <td className="py-2.5 px-3">{qType === "offgrid" || qType === "hybrid" ? "Standard Bank" : "N/A"}</td>
                      <td className="py-2.5 px-3 text-right font-bold text-green-700">
                        {qType === "offgrid" || qType === "hybrid" ? "5 Years" : "N/A"}
                      </td>
                    </tr>

                    <tr>
                      <td className="py-2.5 px-3 font-bold text-[#0c2340]">4.</td>
                      <td className="py-2.5 px-3">
                        <strong className="text-[#0c2340] block">Module Mounting Structure (MMS)</strong>
                        Heavy-Duty Hot-Dip Galvanized Iron (GI Purlin &amp; Rafter), 150 km/h wind tested
                      </td>
                      <td className="py-2.5 px-3 font-bold">MK Jantabazar GI</td>
                      <td className="py-2.5 px-3">Complete Array</td>
                      <td className="py-2.5 px-3 text-right font-bold text-green-700">25 Years Corrosion</td>
                    </tr>

                    <tr>
                      <td className="py-2.5 px-3 font-bold text-[#0c2340]">5.</td>
                      <td className="py-2.5 px-3">
                        <strong className="text-[#0c2340] block">Balance of System (BOS) &amp; Electricals</strong>
                        ACDB &amp; DCDB with MCB/SPD, 4 sq mm UV-rated Solar DC Cable, Chemical Earthing (3 pits), Lightning Arrester (LA), Conduits &amp; Accessories
                      </td>
                      <td className="py-2.5 px-3 font-bold">Standard Certified</td>
                      <td className="py-2.5 px-3">1 Complete Set</td>
                      <td className="py-2.5 px-3 text-right font-bold text-green-700">Standard OEM</td>
                    </tr>

                    <tr>
                      <td className="py-2.5 px-3 font-bold text-[#0c2340]">6.</td>
                      <td className="py-2.5 px-3">
                        <strong className="text-[#0c2340] block">Engineering, Installation &amp; Liaison</strong>
                        Full turnkey installation, testing, DISCOM net-metering liaison, and commissioning
                      </td>
                      <td className="py-2.5 px-3 font-bold text-[#005ea6]">Prigo Engineers</td>
                      <td className="py-2.5 px-3">Turnkey SITC</td>
                      <td className="py-2.5 px-3 text-right font-bold text-green-700">5-Yr AMC Support</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Commercial Pricing & Subsidy Calculation Box */}
              <div className="bg-slate-50 rounded-2xl p-5 border border-gray-200 my-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center divide-y sm:divide-y-0 sm:divide-x divide-gray-200">
                  <div className="p-2">
                    <span className="text-xs text-gray-500 font-bold block uppercase mb-1">Total Gross Project Cost</span>
                    <span className="text-2xl sm:text-3xl font-black text-[#0c2340]">
                      ₹{quote.gross.toLocaleString("en-IN")}
                    </span>
                    <span className="text-[11px] text-gray-400 block mt-0.5">Includes Supply, Installation &amp; Taxes</span>
                  </div>

                  <div className="p-2">
                    <span className="text-xs text-green-700 font-bold block uppercase mb-1">PM Surya Ghar Govt Subsidy</span>
                    <span className="text-2xl sm:text-3xl font-black text-green-600">
                      {quote.subsidy > 0 ? `- ₹${quote.subsidy.toLocaleString("en-IN")}` : "Direct Commercial"}
                    </span>
                    <span className="text-[11px] text-green-700 font-semibold block mt-0.5">
                      {quote.subsidy > 0 ? "Direct Benefit Transfer to Your Account" : "Eligible for 40% Deprec. Benefit"}
                    </span>
                  </div>

                  <div className="p-2 bg-blue-100/50 rounded-xl">
                    <span className="text-xs text-[#005ea6] font-black block uppercase mb-1">★ Net Customer Investment</span>
                    <span className="text-3xl sm:text-4xl font-black text-[#005ea6]">
                      ₹{quote.net.toLocaleString("en-IN")}*
                    </span>
                    <span className="text-[11px] text-blue-900 font-bold block mt-0.5">Net Effective Payable</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-200/80 flex flex-wrap items-center justify-between text-xs text-gray-600 gap-2">
                  <span>
                    Estimated Monthly Savings: <strong className="text-emerald-700 font-black">{quote.monthlySavings}</strong>
                  </span>
                  <span>
                    Estimated Payback Period: <strong className="text-blue-900 font-black">14 – 18 Months</strong>
                  </span>
                </div>
              </div>

              {/* Terms & Conditions & Signatory */}
              <div className="pt-4 border-t border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-gray-600">
                <div>
                  <h5 className="font-black text-[#0c2340] uppercase tracking-wider mb-2">Terms &amp; Warranties:</h5>
                  <ul className="space-y-1 list-disc list-inside">
                    <li>25-Year Linear Performance Warranty on Tier-1 Solar PV Modules.</li>
                    <li>5-Year Comprehensive Warranty on Inverter and Battery Bank.</li>
                    <li>All DISCOM Net-Metering documentation &amp; subsidy inspection handled by company.</li>
                    <li>Payment terms: 50% advance with work order, 40% on dispatch, 10% on commissioning.</li>
                  </ul>
                </div>

                <div className="flex flex-col justify-end items-start md:items-end text-left md:text-right">
                  <div className="w-40 border-b border-gray-400 mb-1" />
                  <span className="font-black text-sm text-[#0c2340]">Authorized Signatory</span>
                  <span className="font-bold text-xs text-gray-700">MK JANTABAZAR EQUIPMENT PVT.LTD</span>
                  <span className="text-[11px] text-gray-500">Deoria Road, Kasia, Kushinagar (UP)</span>
                  <span className="text-[10px] text-gray-400">Helpline: 9936992282, 9336313866</span>
                </div>
              </div>

              {/* Bottom Print / Share Buttons on the document itself */}
              <div className="mt-8 pt-5 border-t border-gray-200 flex flex-wrap items-center justify-between gap-3 print:hidden">
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrint}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#0c2340] hover:bg-black text-white font-bold text-xs transition-colors cursor-pointer shadow-xs"
                  >
                    <Printer className="w-3.5 h-3.5 text-blue-300" />
                    <span>Print Quotation Sheet</span>
                  </button>

                  <button
                    onClick={handleWhatsAppQuote}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>Share on WhatsApp</span>
                  </button>
                </div>

                <button
                  onClick={() => setSurveyModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book Free Site Survey for this Setup</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* =========================================================================
              DETAILED PROJECT TYPE TABS & BRAND COMPARISON MATRICES
              ========================================================================= */}
          <div className="mb-8 text-center max-w-2xl mx-auto print:hidden">
            <span className="text-xs font-black text-orange-600 uppercase tracking-widest block mb-1">
              EXPLORE ALL PLANS SIDE-BY-SIDE
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-[#0c2340]">
              Complete System Brand Price Comparison
            </h3>
          </div>

          {/* System Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10 max-w-4xl mx-auto print:hidden">
            <button
              onClick={() => setActiveType("ongrid")}
              className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-black text-xs sm:text-sm transition-all duration-200 shadow-sm cursor-pointer ${
                activeType === "ongrid"
                  ? "bg-[#005ea6] text-white shadow-md shadow-blue-500/25 scale-[1.02]"
                  : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200"
              }`}
            >
              <Zap className={`w-4 h-4 ${activeType === "ongrid" ? "text-amber-300" : "text-[#005ea6]"}`} />
              <span>On-Grid (PM Surya Ghar Subsidy)</span>
            </button>

            <button
              onClick={() => setActiveType("offgrid")}
              className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-black text-xs sm:text-sm transition-all duration-200 shadow-sm cursor-pointer ${
                activeType === "offgrid"
                  ? "bg-[#005ea6] text-white shadow-md shadow-blue-500/25 scale-[1.02]"
                  : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200"
              }`}
            >
              <BatteryCharging className={`w-4 h-4 ${activeType === "offgrid" ? "text-amber-300" : "text-[#005ea6]"}`} />
              <span>Off-Grid (Battery Storage)</span>
            </button>

            <button
              onClick={() => setActiveType("hybrid")}
              className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-black text-xs sm:text-sm transition-all duration-200 shadow-sm cursor-pointer ${
                activeType === "hybrid"
                  ? "bg-[#005ea6] text-white shadow-md shadow-blue-500/25 scale-[1.02]"
                  : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200"
              }`}
            >
              <Cpu className={`w-4 h-4 ${activeType === "hybrid" ? "text-amber-300" : "text-[#005ea6]"}`} />
              <span>Hybrid Solar (Grid + Battery)</span>
            </button>

            <button
              onClick={() => setActiveType("chakki")}
              className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-black text-xs sm:text-sm transition-all duration-200 shadow-sm cursor-pointer ${
                activeType === "chakki"
                  ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/25 scale-[1.02]"
                  : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200"
              }`}
            >
              <Wheat className={`w-4 h-4 ${activeType === "chakki" ? "text-white" : "text-orange-500"}`} />
              <span>Solar Atta Chakki (VFD)</span>
            </button>
          </div>

          {/* -------------------------------------------------------------
              TAB 1: ON-GRID SOLAR (WITH PM SURYA GHAR SUBSIDY)
              ------------------------------------------------------------- */}
          {activeType === "ongrid" && (
            <div className="space-y-8 animate-fadeIn print:hidden">
              {/* Subsidy Highlight Banner */}
              <div className="bg-gradient-to-r from-blue-900 via-[#005ea6] to-sky-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
                <div className="relative z-10 max-w-3xl">
                  <div className="inline-flex items-center gap-2 bg-amber-400 text-gray-950 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider mb-3">
                    <Award className="w-4 h-4" />
                    <span>PM Surya Ghar: Muft Bijli Yojana Approved</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
                    Get Flat ₹1,08,000 Direct Govt Subsidy on On-Grid Rooftop!
                  </h3>
                  <p className="text-xs sm:text-sm text-blue-100 font-medium leading-relaxed mb-4">
                    On-Grid systems connect with DISCOM net-metering to export excess energy back to the grid. 
                    Includes DCR Tier-1 Solar Panels + High-efficiency GTI (Grid Tie Inverter) + Hot-Dip GI Mounting Structure + Full Liaison.
                  </p>
                  <div className="flex flex-wrap gap-4 text-xs font-bold text-amber-300">
                    <span>✓ 300 Units Free Power / Mo</span>
                    <span>✓ 25-Year Panel Performance Warranty</span>
                    <span>✓ 100% Zero Electricity Bill Target</span>
                  </div>
                </div>
              </div>

              {/* Pricing Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                {/* 3 kW On-Grid */}
                <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#005ea6]/30 shadow-lg hover:shadow-2xl transition-all relative flex flex-col justify-between">
                  <div className="absolute top-5 right-5 bg-blue-50 text-[#005ea6] font-extrabold text-xs px-3 py-1 rounded-full border border-blue-200">
                    MOST POPULAR
                  </div>
                  <div>
                    <div className="text-xs font-black text-orange-500 uppercase tracking-widest mb-1">
                      RESIDENTIAL ROOFTOP
                    </div>
                    <h4 className="text-2xl sm:text-3xl font-black text-[#0c2340] mb-2">
                      3 kW On-Grid System
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-500 mb-6">
                      Generates 12–15 Units/Day. Perfect for 2–3 BHK homes running lights, fans, fridge &amp; 1.5 Ton AC.
                    </p>

                    {/* Brand Pricing Breakdown */}
                    <div className="bg-slate-50 rounded-2xl p-4 space-y-3 mb-6 border border-gray-100">
                      <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
                        System Cost by Brand (Before Subsidy):
                      </div>
                      <div className="flex items-center justify-between text-sm py-1 border-b border-gray-200/60">
                        <span className="font-extrabold text-[#0c2340]">Amric Solar</span>
                        <span className="font-black text-gray-800">₹1,60,000</span>
                      </div>
                      <div className="flex items-center justify-between text-sm py-1 border-b border-gray-200/60">
                        <span className="font-extrabold text-[#0c2340]">UTL / Fujiyama</span>
                        <span className="font-black text-gray-800">₹1,70,000</span>
                      </div>
                      <div className="flex items-center justify-between text-sm py-1 border-b border-gray-200/60">
                        <span className="font-extrabold text-[#0c2340]">Luminous Solar</span>
                        <span className="font-black text-gray-800">₹1,75,000</span>
                      </div>

                      {/* Subsidy Math */}
                      <div className="pt-2 text-xs space-y-1">
                        <div className="flex justify-between text-green-700 font-bold">
                          <span>Less: Govt Subsidy</span>
                          <span>- ₹1,08,000</span>
                        </div>
                        <div className="flex justify-between text-base font-black text-[#005ea6] pt-1 border-t border-green-200">
                          <span>Net Cost Starts At:</span>
                          <span>₹52,000 Only*</span>
                        </div>
                      </div>
                    </div>

                    {/* What is Included */}
                    <div className="space-y-2 mb-6 text-xs text-gray-600 font-medium">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                        <span>DCR Solar Panels (3kW Array)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                        <span>3kW High-Efficiency Grid-Tie Inverter (GTI)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                        <span>GI Structure, ACDB/DCDB, Earthing &amp; Lightning Arrester</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                        <span>Net-metering Application &amp; DISCOM Approval Support</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setQType("ongrid");
                      setQCapacity("3kw");
                      const el = document.getElementById("quotation-generator");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="w-full py-3.5 px-6 rounded-full bg-[#005ea6] hover:bg-[#004880] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
                  >
                    <span>Generate Official 3 kW Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* 5 kW On-Grid */}
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-lg hover:shadow-2xl transition-all relative flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-black text-orange-500 uppercase tracking-widest mb-1">
                      LARGE HOME &amp; VILLA
                    </div>
                    <h4 className="text-2xl sm:text-3xl font-black text-[#0c2340] mb-2">
                      5 kW On-Grid System
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-500 mb-6">
                      Generates 20–25 Units/Day. Handles multiple ACs, water heater, water pump, and heavy luxury appliances.
                    </p>

                    {/* Brand Pricing Breakdown */}
                    <div className="bg-slate-50 rounded-2xl p-4 space-y-3 mb-6 border border-gray-100">
                      <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
                        System Cost by Brand (Before Subsidy):
                      </div>
                      <div className="flex items-center justify-between text-sm py-1 border-b border-gray-200/60">
                        <span className="font-extrabold text-[#0c2340]">Amric Solar</span>
                        <span className="font-black text-gray-800">₹2,70,000</span>
                      </div>
                      <div className="flex items-center justify-between text-sm py-1 border-b border-gray-200/60">
                        <span className="font-extrabold text-[#0c2340]">UTL / Fujiyama</span>
                        <span className="font-black text-gray-800">₹2,80,000</span>
                      </div>
                      <div className="flex items-center justify-between text-sm py-1 border-b border-gray-200/60">
                        <span className="font-extrabold text-[#0c2340]">Luminous Solar</span>
                        <span className="font-black text-gray-800">₹3,00,000</span>
                      </div>

                      {/* Subsidy Math */}
                      <div className="pt-2 text-xs space-y-1">
                        <div className="flex justify-between text-green-700 font-bold">
                          <span>Less: Govt Subsidy</span>
                          <span>- ₹1,08,000</span>
                        </div>
                        <div className="flex justify-between text-base font-black text-[#005ea6] pt-1 border-t border-green-200">
                          <span>Net Cost Starts At:</span>
                          <span>₹1,62,000 Only*</span>
                        </div>
                      </div>
                    </div>

                    {/* What is Included */}
                    <div className="space-y-2 mb-6 text-xs text-gray-600 font-medium">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                        <span>DCR Solar Panels (5kW Array)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                        <span>5kW Three-Phase / Single-Phase Grid Tie Inverter</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                        <span>Heavy Duty Hot Dip GI Mounting Structure</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                        <span>Full Net-Metering Liaison &amp; Grid Synchronization</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setQType("ongrid");
                      setQCapacity("5kw");
                      const el = document.getElementById("quotation-generator");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
                  >
                    <span>Generate Official 5 kW Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* -------------------------------------------------------------
              TAB 2: OFF-GRID SOLAR (WITH BATTERIES)
              ------------------------------------------------------------- */}
          {activeType === "offgrid" && (
            <div className="space-y-8 animate-fadeIn print:hidden">
              <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
                <div className="max-w-3xl">
                  <div className="inline-flex items-center gap-2 bg-amber-400 text-slate-950 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider mb-3">
                    <BatteryCharging className="w-4 h-4" />
                    <span>24/7 Energy Independence • Zero Blackouts</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
                    Complete Off-Grid Solar with 150Ah Battery Backup
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 font-medium leading-relaxed">
                    Engineered for areas with frequent power outages or zero grid connectivity.
                    Includes Solar Panels + Solar PCU Inverter + 150Ah C10 Solar Batteries + Heavy Galvanized Iron Structure.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-100 overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[700px]">
                  <thead>
                    <tr className="border-b-2 border-gray-200 bg-slate-50 text-gray-500 uppercase text-[11px] font-black">
                      <th className="py-3.5 px-4">Capacity</th>
                      <th className="py-3.5 px-4">Amric</th>
                      <th className="py-3.5 px-4">UTL</th>
                      <th className="py-3.5 px-4">Luminous</th>
                      <th className="py-3.5 px-4">TATA Solar</th>
                      <th className="py-3.5 px-4">Waaree</th>
                      <th className="py-3.5 px-4">Adani</th>
                      <th className="py-3.5 px-4 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 font-semibold text-gray-700">
                    <tr className="hover:bg-blue-50/40 transition-colors">
                      <td className="py-4 px-4 font-black text-[#0c2340] text-sm">
                        3 kW Off-Grid <br />
                        <span className="text-[10px] text-gray-400 font-normal">with 4x 150Ah Batteries</span>
                      </td>
                      <td className="py-4 px-4 font-extrabold text-[#005ea6]">₹1,50,000 (150K)</td>
                      <td className="py-4 px-4 font-bold">₹1,60,000 (160K)</td>
                      <td className="py-4 px-4 font-bold">₹1,70,000 (170K)</td>
                      <td className="py-4 px-4 font-bold text-orange-600">₹1,85,000 (185K)</td>
                      <td className="py-4 px-4 font-bold text-orange-600">₹1,85,000 (185K)</td>
                      <td className="py-4 px-4 font-bold text-orange-600">₹1,85,000 (185K)</td>
                      <td className="py-4 px-4 text-center">
                        <button
                          onClick={() => {
                            setQType("offgrid");
                            setQCapacity("3kw");
                            const el = document.getElementById("quotation-generator");
                            if (el) el.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="inline-flex items-center gap-1 bg-[#005ea6] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-xs hover:bg-[#004880] cursor-pointer"
                        >
                          <span>Select</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </td>
                    </tr>

                    <tr className="hover:bg-blue-50/40 transition-colors bg-blue-50/20">
                      <td className="py-4 px-4 font-black text-[#0c2340] text-sm">
                        5 kW Off-Grid <br />
                        <span className="text-[10px] text-gray-400 font-normal">with 8x 150Ah Batteries</span>
                      </td>
                      <td className="py-4 px-4 font-extrabold text-[#005ea6]">₹2,35,000 (235K)</td>
                      <td className="py-4 px-4 font-bold">₹2,50,000 (250K)</td>
                      <td className="py-4 px-4 font-bold">₹2,70,000 (270K)</td>
                      <td className="py-4 px-4 font-bold text-orange-600">₹2,80,000 (280K)</td>
                      <td className="py-4 px-4 font-bold text-orange-600">₹2,80,000 (280K)</td>
                      <td className="py-4 px-4 font-bold text-orange-600">₹2,80,000 (280K)</td>
                      <td className="py-4 px-4 text-center">
                        <button
                          onClick={() => {
                            setQType("offgrid");
                            setQCapacity("5kw");
                            const el = document.getElementById("quotation-generator");
                            if (el) el.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="inline-flex items-center gap-1 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-xs hover:opacity-90 cursor-pointer"
                        >
                          <span>Select</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </td>
                    </tr>

                    <tr className="hover:bg-blue-50/40 transition-colors">
                      <td className="py-4 px-4 font-black text-[#0c2340] text-sm">
                        10 kW Commercial <br />
                        <span className="text-[10px] text-gray-400 font-normal">Industrial Off-Grid Bank</span>
                      </td>
                      <td className="py-4 px-4 text-gray-500" colSpan={6}>
                        Custom Quotation Available with High-Torque Inverters &amp; Lithium / Tubular Options.
                      </td>
                      <td className="py-4 px-4 text-center">
                        <a
                          href="tel:9936992282"
                          className="inline-flex items-center gap-1 bg-slate-800 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-xs hover:bg-slate-900"
                        >
                          <span>Call Quote</span>
                          <ArrowRight className="w-3 h-3" />
                        </a>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* -------------------------------------------------------------
              TAB 3: HYBRID SOLAR (GRID + BATTERIES)
              ------------------------------------------------------------- */}
          {activeType === "hybrid" && (
            <div className="space-y-8 animate-fadeIn print:hidden">
              <div className="bg-gradient-to-r from-[#0c2340] via-[#083a66] to-[#005ea6] rounded-3xl p-6 sm:p-8 text-white shadow-xl">
                <div className="max-w-3xl">
                  <div className="inline-flex items-center gap-2 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider mb-3">
                    <Cpu className="w-4 h-4" />
                    <span>The Ultimate Smart Solar Setup</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
                    Smart Hybrid Solar Systems (DCR Panels + Hybrid Inverter + Battery)
                  </h3>
                  <p className="text-xs sm:text-sm text-blue-100 font-medium leading-relaxed">
                    Powers your home first, charges backup batteries second, and exports any remaining power to the grid. 
                    When the grid fails, instant microsecond changeover keeps high-value appliances running without interruption.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-100 overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[700px]">
                  <thead>
                    <tr className="border-b-2 border-gray-200 bg-slate-50 text-gray-500 uppercase text-[11px] font-black">
                      <th className="py-3.5 px-4">Capacity</th>
                      <th className="py-3.5 px-4">Amric</th>
                      <th className="py-3.5 px-4">UTL</th>
                      <th className="py-3.5 px-4">Luminous</th>
                      <th className="py-3.5 px-4">Adani</th>
                      <th className="py-3.5 px-4">TATA</th>
                      <th className="py-3.5 px-4">Waaree</th>
                      <th className="py-3.5 px-4 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 font-semibold text-gray-700">
                    <tr className="hover:bg-blue-50/40 transition-colors">
                      <td className="py-4 px-4 font-black text-[#0c2340] text-sm">
                        3 kW Hybrid <br />
                        <span className="text-[10px] text-gray-400 font-normal">DCR Panels + Hybrid Inverter + Battery</span>
                      </td>
                      <td className="py-4 px-4 font-extrabold text-[#005ea6]">₹2,05,000 (205K)</td>
                      <td className="py-4 px-4 font-bold">₹2,20,000 (220K)</td>
                      <td className="py-4 px-4 font-bold">₹2,40,000 (240K)</td>
                      <td className="py-4 px-4 font-bold text-orange-600">₹2,60,000 (260K)</td>
                      <td className="py-4 px-4 font-bold text-orange-600">₹2,60,000 (260K)</td>
                      <td className="py-4 px-4 font-bold text-orange-600">₹2,60,000 (260K)</td>
                      <td className="py-4 px-4 text-center">
                        <button
                          onClick={() => {
                            setQType("hybrid");
                            setQCapacity("3kw");
                            const el = document.getElementById("quotation-generator");
                            if (el) el.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="inline-flex items-center gap-1 bg-[#005ea6] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-xs hover:bg-[#004880] cursor-pointer"
                        >
                          <span>Select</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </td>
                    </tr>

                    <tr className="hover:bg-blue-50/40 transition-colors bg-blue-50/20">
                      <td className="py-4 px-4 font-black text-[#0c2340] text-sm">
                        5 kW Hybrid <br />
                        <span className="text-[10px] text-gray-400 font-normal">DCR Panels + High-Load Hybrid PCU + Battery</span>
                      </td>
                      <td className="py-4 px-4 font-extrabold text-[#005ea6]">₹2,95,000 (295K)</td>
                      <td className="py-4 px-4 font-bold">₹3,20,000 (320K)</td>
                      <td className="py-4 px-4 font-bold">₹3,28,000 (328K)</td>
                      <td className="py-4 px-4 font-bold text-orange-600">₹3,50,000 (350K)</td>
                      <td className="py-4 px-4 font-bold text-orange-600">₹3,50,000 (350K)</td>
                      <td className="py-4 px-4 font-bold text-orange-600">₹3,50,000 (350K)</td>
                      <td className="py-4 px-4 text-center">
                        <button
                          onClick={() => {
                            setQType("hybrid");
                            setQCapacity("5kw");
                            const el = document.getElementById("quotation-generator");
                            if (el) el.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="inline-flex items-center gap-1 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-xs hover:opacity-90 cursor-pointer"
                        >
                          <span>Select</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* -------------------------------------------------------------
              TAB 4: SOLAR ATTA CHAKKI (AGRICULTURAL / VFD)
              ------------------------------------------------------------- */}
          {activeType === "chakki" && (
            <div className="space-y-8 animate-fadeIn print:hidden">
              <div className="bg-gradient-to-r from-amber-700 via-orange-600 to-amber-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
                <div className="max-w-3xl">
                  <div className="inline-flex items-center gap-2 bg-white text-orange-700 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider mb-3">
                    <Wheat className="w-4 h-4" />
                    <span>Agricultural &amp; Rural Business Innovation</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
                    Solar Atta Chakki (Flour Mill) with Nextbrio VFD Drive
                  </h3>
                  <p className="text-xs sm:text-sm text-amber-50 font-medium leading-relaxed">
                    Eliminate massive commercial electricity bills and expensive diesel generators. 
                    High-torque solar drives powered by Nextbrio Variable Frequency Drives run 7.5 HP, 10 HP &amp; 15 HP flour mills, oil expellers, and water pumps directly from sunlight.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-100 overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[650px]">
                  <thead>
                    <tr className="border-b-2 border-gray-200 bg-slate-50 text-gray-500 uppercase text-[11px] font-black">
                      <th className="py-3.5 px-4">Motor / Project Size</th>
                      <th className="py-3.5 px-4">Amric</th>
                      <th className="py-3.5 px-4">UTL</th>
                      <th className="py-3.5 px-4">Luminous</th>
                      <th className="py-3.5 px-4">Recommended Motor</th>
                      <th className="py-3.5 px-4 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 font-semibold text-gray-700">
                    <tr className="hover:bg-amber-50/40 transition-colors">
                      <td className="py-4 px-4 font-black text-[#0c2340] text-sm">
                        7.5 kW Solar Project <br />
                        <span className="text-[10px] text-gray-400 font-normal">Panel + Inverter + VFD</span>
                      </td>
                      <td className="py-4 px-4 font-extrabold text-[#005ea6]">₹2,35,000 (235K)</td>
                      <td className="py-4 px-4 font-bold">₹2,50,000 (250K)</td>
                      <td className="py-4 px-4 font-bold text-orange-600">₹2,70,000 (270K)</td>
                      <td className="py-4 px-4 text-xs font-bold text-gray-800">5 HP to 7.5 HP Motor</td>
                      <td className="py-4 px-4 text-center">
                        <button
                          onClick={() => {
                            setQType("chakki");
                            setQCapacity("7.5kw");
                            const el = document.getElementById("quotation-generator");
                            if (el) el.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="inline-flex items-center gap-1 bg-[#005ea6] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-xs hover:bg-[#004880] cursor-pointer"
                        >
                          <span>Select</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </td>
                    </tr>

                    <tr className="hover:bg-amber-50/40 transition-colors bg-amber-50/20">
                      <td className="py-4 px-4 font-black text-[#0c2340] text-sm">
                        10 kW Solar Project <br />
                        <span className="text-[10px] text-gray-400 font-normal">Panel + Inverter + VFD</span>
                      </td>
                      <td className="py-4 px-4 font-extrabold text-[#005ea6]">₹3,40,000 (340K)</td>
                      <td className="py-4 px-4 font-bold">₹3,60,000 (360K)</td>
                      <td className="py-4 px-4 font-bold text-orange-600">₹3,75,000 (375K)</td>
                      <td className="py-4 px-4 text-xs font-bold text-gray-800">10 HP Atta Chakki Motor</td>
                      <td className="py-4 px-4 text-center">
                        <button
                          onClick={() => {
                            setQType("chakki");
                            setQCapacity("10kw");
                            const el = document.getElementById("quotation-generator");
                            if (el) el.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="inline-flex items-center gap-1 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-xs hover:opacity-90 cursor-pointer"
                        >
                          <span>Select</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </td>
                    </tr>

                    <tr className="hover:bg-amber-50/40 transition-colors">
                      <td className="py-4 px-4 font-black text-[#0c2340] text-sm">
                        15 kW Solar Project <br />
                        <span className="text-[10px] text-gray-400 font-normal">Heavy-Duty Commercial Line</span>
                      </td>
                      <td className="py-4 px-4 font-extrabold text-[#005ea6]">₹4,75,000 (475K)</td>
                      <td className="py-4 px-4 font-bold">₹5,00,000 (500K)</td>
                      <td className="py-4 px-4 font-bold text-orange-600">₹5,20,000 (520K)</td>
                      <td className="py-4 px-4 text-xs font-bold text-gray-800">15 HP Motor + Expeller</td>
                      <td className="py-4 px-4 text-center">
                        <button
                          onClick={() => {
                            setQType("chakki");
                            setQCapacity("15kw");
                            const el = document.getElementById("quotation-generator");
                            if (el) el.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="inline-flex items-center gap-1 bg-slate-900 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-xs hover:bg-black cursor-pointer"
                        >
                          <span>Select</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =========================================================================
          SITE SURVEY BOOKING MODAL
          ========================================================================= */}
      {surveyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn print:hidden">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-gray-100 relative">
            <button
              onClick={() => {
                setSurveyModalOpen(false);
                setSurveySubmitted(false);
              }}
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-700 p-1 rounded-full cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {!surveySubmitted ? (
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-5 h-5 text-[#005ea6]" />
                  <h3 className="text-xl font-black text-[#0c2340]">Book Free Solar Site Survey</h3>
                </div>
                <p className="text-xs text-gray-500 font-semibold mb-5">
                  Our certified solar technician will visit your location to inspect roof structure, measure shadow, and verify DISCOM connection.
                </p>

                <form onSubmit={handleSurveySubmit} className="space-y-3.5">
                  <div>
                    <label className="text-[11px] font-bold text-gray-600 uppercase block mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Kumar"
                      defaultValue={customerName}
                      className="w-full text-xs bg-slate-50 border border-gray-300 rounded-xl p-2.5 focus:outline-none focus:border-[#005ea6]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[11px] font-bold text-gray-600 uppercase block mb-1">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 XXXXX"
                        defaultValue={customerPhone}
                        className="w-full text-xs bg-slate-50 border border-gray-300 rounded-xl p-2.5 focus:outline-none focus:border-[#005ea6]"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-gray-600 uppercase block mb-1">
                        City / District *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Kasia / Kushinagar"
                        defaultValue={customerCity}
                        className="w-full text-xs bg-slate-50 border border-gray-300 rounded-xl p-2.5 focus:outline-none focus:border-[#005ea6]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-gray-600 uppercase block mb-1">
                      Rooftop Type
                    </label>
                    <select
                      value={surveyRoofType}
                      onChange={(e) => setSurveyRoofType(e.target.value)}
                      className="w-full text-xs bg-slate-50 border border-gray-300 rounded-xl p-2.5 focus:outline-none focus:border-[#005ea6]"
                    >
                      <option value="RCC Concrete Roof">RCC Concrete Flat Roof</option>
                      <option value="Tin / Metal Shed">Industrial Tin / Metal Shed</option>
                      <option value="Tiled / Slanted Roof">Tiled / Slanted Roof</option>
                      <option value="Open Ground Mount">Open Ground Farm / Field</option>
                    </select>
                  </div>

                  <div className="p-3 bg-blue-50/60 rounded-xl border border-blue-100 text-[11px] text-[#005ea6] font-semibold">
                    Selected Proposal: <strong>{quote.title} ({getBrandDisplayName(qBrand)})</strong>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-xs shadow-md hover:from-orange-600 hover:to-amber-600 transition-all cursor-pointer mt-2"
                  >
                    Confirm &amp; Request Free Site Survey
                  </button>
                </form>
              </div>
            ) : (
              <div className="text-center py-6">
                <div className="w-14 h-14 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto mb-3">
                  <Check className="w-8 h-8 stroke-[3]" />
                </div>
                <h4 className="text-xl font-black text-[#0c2340] mb-1">Survey Request Received!</h4>
                <p className="text-xs text-gray-600 font-medium mb-4 max-w-sm mx-auto">
                  Thank you! Our engineering team from <strong>MK Jantabazar Equipment Pvt. Ltd.</strong> will contact you within 2 hours to confirm your site visit.
                </p>
                <div className="p-3 bg-slate-50 rounded-xl border border-gray-200 text-xs text-gray-700 font-bold mb-5">
                  Helpline: +91 9936992282, +91 9336313866
                </div>
                <button
                  onClick={() => {
                    setSurveyModalOpen(false);
                    setSurveySubmitted(false);
                  }}
                  className="px-6 py-2.5 rounded-full bg-[#005ea6] text-white text-xs font-bold cursor-pointer"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Global Print-only Styles to guarantee a clean executive PDF proposal */}
      <style jsx global>{`
        @media print {
          body {
            background: white !important;
            color: black !important;
          }
          header,
          footer,
          nav,
          .print\\:hidden {
            display: none !important;
          }
          #printable-quotation {
            border: 2px solid #333 !important;
            box-shadow: none !important;
            padding: 20px !important;
            margin: 0 auto !important;
            width: 100% !important;
            max-width: 100% !important;
            page-break-inside: avoid;
          }
        }
      `}</style>
    </>
  );
}
