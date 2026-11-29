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
} from "lucide-react";

type ProjectType = "ongrid" | "offgrid" | "hybrid" | "chakki";

export default function SolarPackagesPricing() {
  const [activeType, setActiveType] = useState<ProjectType>("ongrid");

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

  return (
    <section className="relative w-full py-16 sm:py-24 bg-gradient-to-b from-[#f7faff] via-white to-[#f7faff]" id="packages">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200/80 text-orange-600 text-xs font-black tracking-wider uppercase mb-3 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-orange-500 fill-orange-500" />
            <span>PRIGO AUTHORIZED SOLAR PRICING</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0c2340] tracking-tight leading-[1.15] mb-4">
            Transparent Solar Packages. <br />
            <span className="text-[#005ea6]">Top Brands</span> &amp; <span className="text-orange-500">Govt Subsidy.</span>
          </h2>

          <p className="text-sm sm:text-base text-gray-600 font-medium leading-relaxed">
            Real manufacturer-backed rates for On-Grid, Off-Grid, Hybrid, and Agricultural Atta Chakki installations.
            Full package includes Tier-1 panels, inverters, structure, cabling, and complete liaison.
          </p>

          {/* Authorized Partner Marquee / Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mr-2">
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
              <div className="absolute right-4 top-2 bottom-2 w-96 opacity-10 pointer-events-none select-none hidden lg:block">
                <Zap className="w-full h-full text-white" />
              </div>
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

              <div className="mt-4 text-xs text-gray-500 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#005ea6]" />
                <span>All packages include solar panels, mounting frame, inverter, 150Ah batteries, DC cabling &amp; complete installation.</span>
              </div>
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

              <div className="mt-4 text-xs text-gray-500 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#005ea6]" />
                <span>Hybrid systems are compliant with PM Surya Ghar regulations for eligible DCR panels.</span>
              </div>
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

        {/* System Components Breakdown Box */}
        <div className="mt-14 bg-white rounded-3xl p-6 sm:p-10 border border-gray-100 shadow-xl">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-black text-orange-600 uppercase tracking-widest">
              WHAT IS INCLUDED IN EVERY PRIGO SOLAR PROJECT
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-[#0c2340] mt-1">
              Complete Hardware, Engineering &amp; Warranty Standard
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
      </div>
    </section>
  );
}
