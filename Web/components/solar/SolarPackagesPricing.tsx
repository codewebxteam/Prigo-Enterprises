"use client";

import React, { useState } from "react";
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
} from "lucide-react";

type ProjectType = "ongrid" | "offgrid" | "hybrid" | "chakki";

export default function SolarPackagesPricing() {
  const [activeType, setActiveType] = useState<ProjectType>("ongrid");

  // Quotation Generator States
  const [qType, setQType] = useState<ProjectType>("ongrid");
  const [qCapacity, setQCapacity] = useState<string>("3kw");
  const [qBrand, setQBrand] = useState<string>("amric");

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
    let battery = "None (Grid Connected)";
    let inverter = "Grid-Tie Inverter (GTI)";

    if (qType === "ongrid") {
      subsidy = 108000;
      if (qCapacity === "3kw") {
        title = "3 kW On-Grid Rooftop Solar Project";
        units = "12 to 15 Units/Day (~400 Units/Month)";
        monthlySavings = "₹2,800 to ₹3,500 / Month";
        inverter = "3 kW High Efficiency Grid-Tie Inverter (GTI)";
        if (qBrand === "amric") gross = 160000;
        else if (qBrand === "utl") gross = 170000;
        else gross = 175000;
      } else {
        // 5kw
        title = "5 kW On-Grid Rooftop Solar Project";
        units = "20 to 25 Units/Day (~700 Units/Month)";
        monthlySavings = "₹5,000 to ₹6,500 / Month";
        inverter = "5 kW Three-Phase / Single-Phase GTI";
        if (qBrand === "amric") gross = 270000;
        else if (qBrand === "utl") gross = 280000;
        else gross = 300000;
      }
    } else if (qType === "offgrid") {
      subsidy = 0;
      inverter = "Pure Sine Wave Off-Grid Solar PCU";
      if (qCapacity === "3kw") {
        title = "3 kW Off-Grid Solar System with Batteries";
        units = "12 to 15 Units/Day + 24x7 Battery Backup";
        monthlySavings = "Zero Power-Cut Disruptions";
        battery = "4x 150Ah C10 Tall Tubular Solar Batteries";
        if (qBrand === "amric") gross = 150000;
        else if (qBrand === "utl") gross = 160000;
        else if (qBrand === "luminous") gross = 170000;
        else gross = 185000; // tata, waaree, adani
      } else if (qCapacity === "5kw") {
        title = "5 kW Off-Grid Solar System with Batteries";
        units = "20 to 25 Units/Day + Heavy Load Backup";
        monthlySavings = "Complete Grid Independence";
        battery = "8x 150Ah C10 Tall Tubular Solar Batteries";
        if (qBrand === "amric") gross = 235000;
        else if (qBrand === "utl") gross = 250000;
        else if (qBrand === "luminous") gross = 270000;
        else gross = 280000; // tata, waaree, adani
      } else {
        // 10kw
        title = "10 kW Industrial Off-Grid Solar System";
        units = "40 to 50 Units/Day";
        monthlySavings = "Custom Commercial Bank";
        battery = "Heavy Industrial Battery Bank (Tubular / Lithium)";
        gross = 520000;
      }
    } else if (qType === "hybrid") {
      subsidy = 0; // standard commercial estimate
      inverter = "Smart Multi-Mode Hybrid Solar Inverter";
      if (qCapacity === "3kw") {
        title = "3 kW Hybrid Solar System (Grid + Battery)";
        units = "Powers Home + Battery Charge + Grid Export";
        monthlySavings = "Best of Both Worlds";
        battery = "150Ah Solar Battery Storage";
        if (qBrand === "amric") gross = 205000;
        else if (qBrand === "utl") gross = 220000;
        else if (qBrand === "luminous") gross = 240000;
        else gross = 260000; // adani, tata, waaree
      } else {
        // 5kw
        title = "5 kW Hybrid Solar System (Grid + Battery)";
        units = "Heavy Load Multi-Mode Solar Operation";
        monthlySavings = "High Capacity Hybrid Flow";
        battery = "High-Capacity Battery Bank Included";
        if (qBrand === "amric") gross = 295000;
        else if (qBrand === "utl") gross = 320000;
        else if (qBrand === "luminous") gross = 328000;
        else gross = 350000; // adani, tata, waaree
      }
    } else {
      // chakki
      subsidy = 0;
      battery = "Direct Drive via Nextbrio VFD (Zero Battery Required)";
      inverter = "Nextbrio High-Torque Variable Frequency Drive (VFD)";
      if (qCapacity === "7.5kw") {
        title = "7.5 kW Solar Atta Chakki / Agri VFD Project";
        units = "Runs 5 HP to 7.5 HP 3-Phase Electric Motor";
        monthlySavings = "100% Diesel Free (~₹25,000/mo saved)";
        if (qBrand === "amric") gross = 235000;
        else if (qBrand === "utl") gross = 250000;
        else gross = 270000;
      } else if (qCapacity === "10kw") {
        title = "10 kW Solar Atta Chakki / Flour Mill Project";
        units = "Runs 10 HP Continuous Flour Mill Motor";
        monthlySavings = "Zero Commercial Power Tariff";
        if (qBrand === "amric") gross = 340000;
        else if (qBrand === "utl") gross = 360000;
        else gross = 375000;
      } else {
        // 15kw
        title = "15 kW Industrial Solar Atta Chakki & Expeller";
        units = "Runs 15 HP Heavy Mill + Oil Expeller Line";
        monthlySavings = "Commercial Agri Industry Independence";
        if (qBrand === "amric") gross = 475000;
        else if (qBrand === "utl") gross = 500000;
        else gross = 520000;
      }
    }

    const net = gross - subsidy;
    return { title, gross, subsidy, net, units, monthlySavings, battery, inverter };
  };

  const quote = getQuoteDetails();

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const handleWhatsAppQuote = () => {
    if (typeof window !== "undefined") {
      const brandName =
        qBrand === "amric"
          ? "Amric Solar"
          : qBrand === "utl"
          ? "UTL / Fujiyama"
          : qBrand === "luminous"
          ? "Luminous Solar"
          : qBrand === "tata"
          ? "TATA Power Solar"
          : qBrand === "waaree"
          ? "Waaree Energies"
          : "Adani Solar";

      const text = encodeURIComponent(
        `*Prigo Energy — Official Solar Quotation*\n\n` +
          `*Project:* ${quote.title}\n` +
          `*Selected Brand:* ${brandName}\n` +
          `*Gross System Cost:* ₹${quote.gross.toLocaleString("en-IN")}\n` +
          (quote.subsidy > 0 ? `*PM Surya Ghar Subsidy:* -₹${quote.subsidy.toLocaleString("en-IN")}\n` : "") +
          `*Net Customer Payable:* ₹${quote.net.toLocaleString("en-IN")}*\n\n` +
          `*Expected Output:* ${quote.units}\n` +
          `*Battery:* ${quote.battery}\n` +
          `*Inverter/Drive:* ${quote.inverter}\n\n` +
          `*Includes:* DCR Panels, Galvanized GI Structure, ACDB/DCDB, Earthing, LA & Full Discom Liaison.\n` +
          `*Warranty:* 25-Year Panel Performance Guarantee.\n\n` +
          `*View Full Quotation & Proposal Link:*\n${window.location.href}`
      );
      window.open(`https://api.whatsapp.com/send?text=${text}`, "_blank");
    }
  };

  return (
    <section className="relative w-full py-12 sm:py-20 bg-gradient-to-b from-[#f7faff] via-white to-[#f7faff]" id="packages">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200/80 text-orange-600 text-xs font-black tracking-wider uppercase mb-3 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-orange-500 fill-orange-500" />
            <span>PRIGO ENERGY • OFFICIAL DIGITAL QUOTATION &amp; ESTIMATE</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0c2340] tracking-tight leading-[1.15] mb-3">
            Solar Project Quotations &amp; <span className="text-[#005ea6]">Estimates.</span>
          </h2>

          <p className="text-xs sm:text-sm md:text-base text-gray-600 font-medium leading-relaxed max-w-2xl mx-auto">
            Review genuine manufacturer-backed quotations across Tata, Adani, Waaree, Luminous, UTL &amp; Amric.
            Calculate your PM Surya Ghar direct government subsidy and share or download an instant formal proposal.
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
            WHAT IS INCLUDED IN EVERY PRIGO SOLAR PROJECT (COMPONENTS & STANDARDS)
            ========================================================================= */}
        <div className="mb-14 bg-white rounded-3xl p-6 sm:p-10 border border-gray-100 shadow-xl">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-black text-orange-600 uppercase tracking-widest">
              WHAT IS INCLUDED IN EVERY PRIGO SOLAR PROJECT
            </span>
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-[#0c2340] mt-1">
              Complete Hardware, Engineering &amp; Warranty Standard
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 font-medium mt-1.5">
              Every Prigo Solar installation is an end-to-end turnkey project. We supply tier-1 components, certified installation, and take care of complete DISCOM liaison &amp; subsidies.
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
              <a
                href="tel:+919876543210"
                className="inline-flex items-center gap-2 text-xs font-black bg-white text-[#005ea6] px-4 py-2 rounded-full w-fit mt-3 hover:bg-gray-100 transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>+91 98765 43210</span>
              </a>
            </div>
          </div>
        </div>

        {/* =========================================================================
            FEATURED: LIVE INTERACTIVE DIGITAL QUOTATION GENERATOR (OFFICIAL SLIP)
            ========================================================================= */}
        <div className="mb-16 bg-white rounded-3xl p-5 sm:p-8 lg:p-10 shadow-2xl border-2 border-blue-100 relative overflow-hidden">
          {/* Top Label */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-gray-200 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <FileText className="w-5 h-5 text-[#005ea6]" />
                <h3 className="text-xl sm:text-2xl font-black text-[#0c2340]">
                  Instant Solar Quotation &amp; Estimate Generator
                </h3>
              </div>
              <p className="text-xs text-gray-500 font-semibold">
                Select your required project type, system capacity, and brand to generate an instant official estimate.
              </p>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-gray-800 font-bold text-xs transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 text-gray-600" />
                <span>Print Quotation</span>
              </button>

              <button
                onClick={handleWhatsAppQuote}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition-colors cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Share on WhatsApp</span>
              </button>
            </div>
          </div>

          {/* Interactive Selectors Bar */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6 p-4 rounded-2xl bg-[#f8fbfe] border border-blue-50">
            {/* 1. Project Type Selector */}
            <div>
              <label className="text-xs font-black text-gray-600 uppercase tracking-wider block mb-2">
                1. System Type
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
              <label className="text-xs font-black text-gray-600 uppercase tracking-wider block mb-2">
                2. System Capacity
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
              <label className="text-xs font-black text-gray-600 uppercase tracking-wider block mb-2">
                3. Preferred Brand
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

          {/* THE FORMAL QUOTATION SLIP / DOCUMENT VIEW */}
          <div className="bg-gradient-to-b from-[#fbfcff] to-white rounded-2xl p-6 sm:p-8 border-2 border-dashed border-blue-200 relative shadow-sm">
            {/* Header of Quotation Letter */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-4 border-b border-gray-200 gap-3">
              <div>
                <span className="text-[11px] font-black text-orange-600 tracking-widest uppercase">
                  PRIGO ENERGY SOLUTIONS • ESTIMATE PROPOSAL
                </span>
                <h4 className="text-lg sm:text-xl font-black text-[#0c2340] mt-0.5">{quote.title}</h4>
              </div>

              <div className="text-left sm:text-right">
                <span className="text-xs text-gray-500 font-semibold block">Quotation Ref: #PRIGO-SLR-QTN-2026</span>
                <span className="text-xs text-emerald-600 font-bold">Status: Official Verified Price</span>
              </div>
            </div>

            {/* Pricing Summary Columns */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6 text-center divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
              <div className="p-3">
                <span className="text-xs text-gray-500 font-bold block uppercase mb-1">Gross System Cost</span>
                <span className="text-2xl sm:text-3xl font-black text-[#0c2340]">
                  ₹{quote.gross.toLocaleString("en-IN")}
                </span>
                <span className="text-[11px] text-gray-400 block mt-0.5">Hardware + Installation + Taxes</span>
              </div>

              <div className="p-3">
                <span className="text-xs text-green-700 font-bold block uppercase mb-1">PM Surya Ghar Subsidy</span>
                <span className="text-2xl sm:text-3xl font-black text-green-600">
                  {quote.subsidy > 0 ? `- ₹${quote.subsidy.toLocaleString("en-IN")}` : "Direct Commercial"}
                </span>
                <span className="text-[11px] text-green-700 font-semibold block mt-0.5">
                  {quote.subsidy > 0 ? "Credited Directly to Your Bank" : "Eligible for 40% Accelerated Deprec."}
                </span>
              </div>

              <div className="p-3 bg-blue-50/60 rounded-2xl">
                <span className="text-xs text-[#005ea6] font-black block uppercase mb-1">Net Customer Investment</span>
                <span className="text-3xl sm:text-4xl font-black text-[#005ea6]">
                  ₹{quote.net.toLocaleString("en-IN")}*
                </span>
                <span className="text-[11px] text-blue-900 font-bold block mt-0.5">Net Effective Payable</span>
              </div>
            </div>

            {/* Bill of Materials (BOM) & Scope of Work */}
            <div className="border-t border-gray-200 pt-5">
              <h5 className="text-xs font-black text-gray-700 uppercase tracking-wider mb-3">
                Scope of Work &amp; Bill of Materials (BOM):
              </h5>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-gray-700">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>Solar Panels:</strong> High-efficiency Tier-1 DCR / Non-DCR Mono PERC Panels ({qBrand.toUpperCase()})
                  </span>
                </div>

                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>Inverter / Power Unit:</strong> {quote.inverter}
                  </span>
                </div>

                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>Energy Storage / Backup:</strong> {quote.battery}
                  </span>
                </div>

                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>Structure:</strong> Heavy-Duty Hot-Dip Galvanized Iron (GI Purlin &amp; Rafter) rated for 150 km/h wind
                  </span>
                </div>

                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>Electrical Balance of System:</strong> ACDB &amp; DCDB with MCB/SPD, 4 sq mm Solar DC Cables, Chemical Earthing &amp; Lightning Arrester
                  </span>
                </div>

                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>Engineering &amp; Approvals:</strong> Full DISCOM Net-Metering application, inspection, testing, and commissioning support
                  </span>
                </div>
              </div>
            </div>

            {/* Benefits & Guarantees */}
            <div className="mt-5 pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex flex-wrap items-center gap-4 text-gray-600 font-semibold">
                <span className="flex items-center gap-1.5 text-blue-900 font-extrabold">
                  <BadgeCheck className="w-4 h-4 text-[#005ea6]" />
                  25-Year Panel Performance Warranty
                </span>
                <span className="flex items-center gap-1.5 text-blue-900 font-extrabold">
                  <BadgeCheck className="w-4 h-4 text-[#005ea6]" />
                  5-Year Inverter / VFD Warranty
                </span>
                <span className="flex items-center gap-1.5 text-emerald-800 font-extrabold">
                  <BadgeCheck className="w-4 h-4 text-emerald-600" />
                  Expected Output: {quote.units}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleWhatsAppQuote}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Send Quotation to WhatsApp</span>
                </button>

                <Link
                  href="#book-service"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#005ea6] hover:bg-[#004880] text-white font-bold text-xs shadow-xs transition-colors"
                >
                  <span>Accept &amp; Book Survey</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            DETAILED PROJECT TYPE TABS & BRAND COMPARISON MATRICES
            ========================================================================= */}
        <div className="mb-8 text-center max-w-2xl mx-auto">
          <span className="text-xs font-black text-orange-600 uppercase tracking-widest block mb-1">
            EXPLORE ALL PLANS SIDE-BY-SIDE
          </span>
          <h3 className="text-2xl sm:text-3xl font-black text-[#0c2340]">
            Complete System Brand Price Comparison
          </h3>
        </div>

        {/* System Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10 max-w-4xl mx-auto">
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
          <div className="space-y-8 animate-fadeIn">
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

                <Link
                  href="#book-service"
                  className="w-full py-3.5 px-6 rounded-full bg-[#005ea6] hover:bg-[#004880] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-md transition-all"
                >
                  <span>Book Site Survey for 3 kW</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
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

                <Link
                  href="#book-service"
                  className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-md transition-all"
                >
                  <span>Book Site Survey for 5 kW</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* -------------------------------------------------------------
            TAB 2: OFF-GRID SOLAR (WITH BATTERIES)
            ------------------------------------------------------------- */}
        {activeType === "offgrid" && (
          <div className="space-y-8 animate-fadeIn">
            {/* Off-Grid Explainer Banner */}
            <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
              <div className="relative z-10 max-w-3xl">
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

            {/* Off-Grid Comparison Table */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-100 overflow-x-auto">
              <h4 className="text-lg font-black text-[#0c2340] mb-4 flex items-center gap-2">
                <span>Off-Grid Complete System Package Pricing by Brand</span>
              </h4>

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
                      <Link
                        href="#book-service"
                        className="inline-flex items-center gap-1 bg-[#005ea6] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-xs hover:bg-[#004880]"
                      >
                        <span>Select</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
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
                      <Link
                        href="#book-service"
                        className="inline-flex items-center gap-1 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-xs hover:opacity-90"
                      >
                        <span>Select</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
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
                      <Link
                        href="#book-service"
                        className="inline-flex items-center gap-1 bg-slate-800 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-xs hover:bg-slate-900"
                      >
                        <span>Get Quote</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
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
          <div className="space-y-8 animate-fadeIn">
            {/* Hybrid Explainer Banner */}
            <div className="bg-gradient-to-r from-[#0c2340] via-[#083a66] to-[#005ea6] rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
              <div className="relative z-10 max-w-3xl">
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

            {/* Hybrid Pricing Table */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-100 overflow-x-auto">
              <h4 className="text-lg font-black text-[#0c2340] mb-4 flex items-center gap-2">
                <span>Hybrid Complete System Pricing by Brand</span>
              </h4>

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
                      <Link
                        href="#book-service"
                        className="inline-flex items-center gap-1 bg-[#005ea6] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-xs hover:bg-[#004880]"
                      >
                        <span>Select</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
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
                      <Link
                        href="#book-service"
                        className="inline-flex items-center gap-1 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-xs hover:opacity-90"
                      >
                        <span>Select</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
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
          <div className="space-y-8 animate-fadeIn">
            {/* Atta Chakki Explainer Banner */}
            <div className="bg-gradient-to-r from-amber-700 via-orange-600 to-amber-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
              <div className="relative z-10 max-w-3xl">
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
                <div className="mt-4 flex flex-wrap gap-4 text-xs font-bold text-white">
                  <span>✓ 100% Diesel Free</span>
                  <span>✓ Runs Heavy 3-Phase Motors</span>
                  <span>✓ High Torque Soft Starter (Zero Motor Jerk)</span>
                </div>
              </div>
            </div>

            {/* Atta Chakki Pricing Table */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-100 overflow-x-auto">
              <h4 className="text-lg font-black text-[#0c2340] mb-4 flex items-center gap-2">
                <span>Solar Atta Chakki Complete Packages (Panels + Inverter + Nextbrio VFD)</span>
              </h4>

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
                      <Link
                        href="#book-service"
                        className="inline-flex items-center gap-1 bg-[#005ea6] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-xs hover:bg-[#004880]"
                      >
                        <span>Select</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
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
                      <Link
                        href="#book-service"
                        className="inline-flex items-center gap-1 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-xs hover:opacity-90"
                      >
                        <span>Select</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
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
                      <Link
                        href="#book-service"
                        className="inline-flex items-center gap-1 bg-slate-900 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-xs hover:bg-black"
                      >
                        <span>Select</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
