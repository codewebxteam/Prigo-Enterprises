"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Droplets,
  Building2,
  Shield,
  Snowflake,
  CreditCard,
  Factory,
  CheckCircle2,
  ArrowRight,
  PhoneCall,
  Sparkles,
  HelpCircle,
  BadgeCheck,
} from "lucide-react";

type RoCategory = "domestic" | "frp" | "ss" | "chiller" | "atm" | "bottling";

export default function RoCommercialPricing() {
  const [activeTab, setActiveTab] = useState<RoCategory>("domestic");

  // 1. Domestic RO Models
  const domesticModels = [
    {
      name: "Aqua Fresh Domestic RO",
      capacity: "12 to 15 LPH",
      price: 5000,
      badge: "VALUE CHOICE",
      desc: "Multi-stage RO purification ideal for Indian families. Low maintenance, high rejection membrane.",
      specs: ["12–15 Litres/Hour", "Multi-Stage Filtration", "Wall-Mount Compact", "1-Year Prigo Warranty"],
    },
    {
      name: "Aqua X Swift RO Purifier",
      capacity: "12 to 15 LPH",
      price: 5000,
      badge: "HIGH FLOW",
      desc: "Swift flow water dispensing with active sediment & carbon pre-filtration for municipal & borewell water.",
      specs: ["12–15 Litres/Hour", "Swift Pure Flow", "Food-Grade ABS Body", "Auto Cut-Off Sensor"],
    },
    {
      name: "Nexus Mineral RO Purifier",
      capacity: "15 LPH",
      price: 6000,
      badge: "MINERAL PLUS",
      desc: "Advanced purification with mineral booster cartridge to retain essential calcium & magnesium ions.",
      specs: ["15 Litres/Hour", "Mineral Booster", "TDS Balance Controller", "Antibacterial Filter"],
    },
    {
      name: "Piopure Premium RO System",
      capacity: "15 LPH",
      price: 6500,
      badge: "PREMIUM FINISH",
      desc: "High-grade UV + UF + RO multi-tier defense system with sleek aesthetic and low wastewater ratio.",
      specs: ["15 Litres/Hour", "RO + UV + UF Protection", "Designer Transparent Tank", "Smart Water Level LED"],
    },
  ];

  // 2. FRP RO Plants (25 to 2000 LPH)
  const frpPlants = [
    { capacity: "25 LPH FRP", price: 15000, bestFor: "Small Clinics, Cafes & Offices (up to 25 people)" },
    { capacity: "50 LPH FRP", price: 30000, bestFor: "Schools, Coaching Institutes & Small Restaurants" },
    { capacity: "100 LPH FRP", price: 45000, bestFor: "Hostels, Gyms & Medium Commercial Complexes" },
    { capacity: "250 LPH FRP", price: 65000, bestFor: "Hospitals, Food Courts & Mid-Sized Hotels" },
    { capacity: "500 LPH FRP", price: 75000, bestFor: "Commercial Water Supply, Banquet Halls & Factories" },
    { capacity: "1000 LPH FRP", price: 105000, bestFor: "Industrial Processing & Packaged Water Plants" },
    { capacity: "1500 LPH FRP", price: 145000, bestFor: "High-Volume Manufacturing & Institutional Campuses" },
    { capacity: "2000 LPH FRP", price: 195000, bestFor: "Mega Bottling Plants, Municipal Supplies & Industrial" },
  ];

  // 3. SS RO Plants (Stainless Steel Food Grade)
  const ssPlants = [
    {
      capacity: "500 LPH Stainless Steel RO Plant",
      price: 145000,
      specs: ["304 Grade Stainless Steel Skid", "High Pressure SS Pump", "Food & Pharma Grade Piping", "Automatic Control Panel"],
      desc: "Corrosion-resistant sanitary grade stainless steel RO system engineered for hygiene-sensitive industries.",
    },
    {
      capacity: "1000 LPH Stainless Steel RO Plant",
      price: 175000,
      specs: ["Heavy-Duty SS Structure", "Industrial Membrane Housing", "Dual Sand & Carbon SS Vessels", "Digital Flow Meters"],
      desc: "High-capacity continuous water production plant built to stringent food and pharmaceutical standards.",
    },
    {
      capacity: "2000 LPH Stainless Steel RO Plant",
      price: 265000,
      specs: ["Mega 2000 LPH Output", "Multistage High Recovery Pumps", "Automated CIP System Ready", "Full Sanitary Compliance"],
      desc: "Industrial flagship water purification plant for large beverage manufacturing and commercial distribution.",
    },
  ];

  // 4. Industrial Water Chillers
  const chillers = [
    {
      ton: "1.5 Ton AC Water Chiller",
      price: 42000,
      brands: ["Speed", "Lancer", "Spoda", "Spitzer", "Commander"],
      desc: "Rapid inline water cooling system for restaurants, offices, schools, and commercial water outlets.",
      coolingCap: "Cools up to 150–200 Litres/Hour rapidly to 10°C–15°C.",
    },
    {
      ton: "2.0 Ton AC Water Chiller",
      price: 45000,
      brands: ["Speed", "Lancer", "Spoda", "Spitzer", "Commander"],
      desc: "Heavy-duty commercial refrigeration unit for high-demand institutions, packaging units, and industrial water.",
      coolingCap: "Cools up to 250–350 Litres/Hour with heavy-duty rotary compressor.",
    },
  ];

  // 5. Water ATM Systems
  const waterAtms = [
    {
      name: "Water ATM with Coin Reader Only",
      price: 18500,
      desc: "Automated coin-operated water dispensing unit. Accepts standard 1, 2, 5, and 10 Rupee coins or tokens.",
      features: [
        "Stainless Steel Weatherproof Cabinet",
        "High-Precision Flow Sensor Calibration",
        "Anti-Tamper Coin Acceptor",
        "24x7 Unattended Pure Water Dispensing",
      ],
    },
    {
      name: "Smart Water ATM with Coin + QR Code Reader",
      price: 25500,
      badge: "MOST ADVANCED",
      desc: "Hybrid automated kiosk that accepts both physical Coins and instant UPI QR Code payments (Paytm, PhonePe, GPay).",
      features: [
        "Dual Payment: Coins + Dynamic UPI QR Codes",
        "Live Audio Guide & Multi-Language Display",
        "Cloud Monitoring & Daily Sales Telemetry",
        "Solar Compatible & Battery Backup Ready",
      ],
    },
  ];

  // 6. Bottle Filling & Packaging Machinery
  const bottlingMachines = [
    {
      name: "Automatic Bottle Filling & Capping Machine (18 BPM)",
      speed: "18 Bottles Per Minute (~1,080 BPH)",
      price: 180000,
      brand: "Crown / Chaitra Engineering",
      desc: "Monoblock 3-in-1 rotary/linear machine that handles bottle rinsing, high-precision volumetric filling, and airtight screw capping.",
      specs: ["18 BPM Output", "Crown / Chaitra Certified", "Zero Drip Filling Valves", "Stainless Steel 304 Contact Parts"],
    },
    {
      name: "Automatic Bottle Filling & Capping Machine (22 BPM)",
      speed: "22 Bottles Per Minute (~1,320 BPH)",
      price: 235000,
      brand: "Crown / Chaitra Engineering",
      desc: "High-speed automated bottling assembly line for commercial mineral water plants, fruit juices, and beverage packaging.",
      specs: ["22 BPM High Capacity", "Pneumatic Cap Placement", "PLC Touchscreen Control", "Heavy Industrial Duty"],
    },
    {
      name: "Automatic Water Pouch Packing Machine",
      speed: "2,000 to 2,500 Pouches / Hour",
      price: 120000,
      brand: "Crown / Chaitra Engineering",
      desc: "Form, Fill, and Seal (FFS) automated pouch packaging machine for 200ml – 250ml hygienic drinking water sachets.",
      specs: ["Roll Film Feeding", "UV Sterilization of Pouch Film", "Precise Volume Dosing", "Continuous Heat Sealing"],
    },
  ];

  return (
    <section className="relative w-full py-16 sm:py-24 bg-gradient-to-b from-white via-[#f4f9fd] to-white" id="ro-pricing">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-[#005ea6] text-xs font-black tracking-wider uppercase mb-3 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#005ea6]" />
            <span>PRIGO AUTHORIZED WATER SYSTEMS PRICING</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0c2340] tracking-tight leading-[1.15] mb-4">
            Complete RO &amp; Commercial <br />
            <span className="text-[#005ea6]">Water Treatment</span> Machinery.
          </h2>

          <p className="text-sm sm:text-base text-gray-600 font-medium leading-relaxed">
            From 12–15 LPH domestic water purifiers to 2000 LPH commercial FRP &amp; Stainless Steel RO plants,
            Industrial Chillers, Smart Water ATMs, and Automatic Packaging Lines.
          </p>
        </div>

        {/* Category Navigation Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10 max-w-5xl mx-auto">
          <button
            onClick={() => setActiveTab("domestic")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm transition-all duration-200 shadow-sm cursor-pointer ${
              activeTab === "domestic"
                ? "bg-[#005ea6] text-white shadow-md shadow-blue-500/25 scale-[1.02]"
                : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200"
            }`}
          >
            <Droplets className={`w-4 h-4 ${activeTab === "domestic" ? "text-cyan-300" : "text-[#005ea6]"}`} />
            <span>Domestic RO (12–15 LPH)</span>
          </button>

          <button
            onClick={() => setActiveTab("frp")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm transition-all duration-200 shadow-sm cursor-pointer ${
              activeTab === "frp"
                ? "bg-[#005ea6] text-white shadow-md shadow-blue-500/25 scale-[1.02]"
                : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200"
            }`}
          >
            <Building2 className={`w-4 h-4 ${activeTab === "frp" ? "text-cyan-300" : "text-[#005ea6]"}`} />
            <span>FRP RO Plants (25–2000 LPH)</span>
          </button>

          <button
            onClick={() => setActiveTab("ss")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm transition-all duration-200 shadow-sm cursor-pointer ${
              activeTab === "ss"
                ? "bg-[#005ea6] text-white shadow-md shadow-blue-500/25 scale-[1.02]"
                : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200"
            }`}
          >
            <Shield className={`w-4 h-4 ${activeTab === "ss" ? "text-cyan-300" : "text-[#005ea6]"}`} />
            <span>Stainless Steel (SS) RO</span>
          </button>

          <button
            onClick={() => setActiveTab("chiller")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm transition-all duration-200 shadow-sm cursor-pointer ${
              activeTab === "chiller"
                ? "bg-[#005ea6] text-white shadow-md shadow-blue-500/25 scale-[1.02]"
                : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200"
            }`}
          >
            <Snowflake className={`w-4 h-4 ${activeTab === "chiller" ? "text-cyan-300" : "text-[#005ea6]"}`} />
            <span>Water Chillers</span>
          </button>

          <button
            onClick={() => setActiveTab("atm")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm transition-all duration-200 shadow-sm cursor-pointer ${
              activeTab === "atm"
                ? "bg-[#005ea6] text-white shadow-md shadow-blue-500/25 scale-[1.02]"
                : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200"
            }`}
          >
            <CreditCard className={`w-4 h-4 ${activeTab === "atm" ? "text-cyan-300" : "text-[#005ea6]"}`} />
            <span>Water ATMs</span>
          </button>

          <button
            onClick={() => setActiveTab("bottling")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm transition-all duration-200 shadow-sm cursor-pointer ${
              activeTab === "bottling"
                ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/25 scale-[1.02]"
                : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200"
            }`}
          >
            <Factory className={`w-4 h-4 ${activeTab === "bottling" ? "text-white" : "text-orange-500"}`} />
            <span>Bottling &amp; Pouch Machines</span>
          </button>
        </div>

        {/* -------------------------------------------------------------
            TAB 1: DOMESTIC RO (12 TO 15 LPH)
            ------------------------------------------------------------- */}
        {activeTab === "domestic" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {domesticModels.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-6 border border-gray-200/80 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-50 text-[#005ea6] border border-blue-100">
                        {item.badge}
                      </span>
                      <span className="text-xs font-bold text-gray-400">{item.capacity}</span>
                    </div>

                    <h4 className="text-lg font-black text-[#0c2340] mb-1 group-hover:text-[#005ea6] transition-colors">
                      {item.name}
                    </h4>

                    <div className="flex items-baseline gap-2 mb-3">
                      <span className="text-2xl font-black text-[#0c2340]">₹{item.price.toLocaleString("en-IN")}</span>
                      <span className="text-xs font-semibold text-gray-400">incl. GST</span>
                    </div>

                    <p className="text-xs text-gray-500 font-medium leading-relaxed mb-4">
                      {item.desc}
                    </p>

                    <div className="space-y-1.5 mb-6 text-xs text-gray-600 font-semibold border-t border-gray-100 pt-3">
                      {item.specs.map((s, sIdx) => (
                        <div key={sIdx} className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-green-600 flex-shrink-0" />
                          <span>{s}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link
                    href="#book-service"
                    className="w-full py-2.5 px-4 rounded-full bg-[#005ea6] hover:bg-[#004880] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-all"
                  >
                    <span>Order / Book Demo</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* -------------------------------------------------------------
            TAB 2: FRP RO PLANTS (25 TO 2000 LPH)
            ------------------------------------------------------------- */}
        {activeTab === "frp" && (
          <div className="space-y-8 animate-fadeIn">
            {/* Header info card */}
            <div className="bg-gradient-to-r from-[#003d73] via-[#005ea6] to-sky-700 text-white rounded-3xl p-6 sm:p-8 shadow-xl">
              <div className="max-w-3xl">
                <span className="inline-block px-3 py-1 rounded-full bg-amber-400 text-gray-950 font-black text-xs uppercase tracking-wider mb-2">
                  Heavy-Duty Commercial Grade
                </span>
                <h3 className="text-2xl sm:text-3xl font-black mb-2">
                  FRP Commercial RO Plants (25 LPH to 2000 LPH)
                </h3>
                <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
                  Equipped with high-pressure stainless steel vertical multistage pumps, multi-port automatic valves, 
                  and high-rejection Dow / Hydranautics equivalent membranes. Ideal for hospitals, hotels, hostels, and water packaging.
                </p>
              </div>
            </div>

            {/* Pricing Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {frpPlants.map((plant, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="text-[11px] font-black text-orange-600 uppercase tracking-wider mb-1">
                      CAPACITY TIER 0{idx + 1}
                    </div>
                    <h4 className="text-lg font-black text-[#0c2340] mb-2">{plant.capacity}</h4>

                    <div className="mb-3">
                      <span className="text-2xl font-black text-[#005ea6]">₹{plant.price.toLocaleString("en-IN")}</span>
                      <span className="text-[10px] text-gray-400 ml-1">/ Complete Plant</span>
                    </div>

                    <div className="p-3 bg-slate-50 rounded-xl mb-4 border border-gray-100">
                      <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Best Suited For:</div>
                      <p className="text-xs text-gray-700 font-medium leading-relaxed">{plant.bestFor}</p>
                    </div>
                  </div>

                  <Link
                    href="#book-service"
                    className="w-full py-2 px-3 rounded-full bg-[#005ea6] hover:bg-[#004880] text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs transition-colors"
                  >
                    <span>Get Plant Quotation</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* -------------------------------------------------------------
            TAB 3: STAINLESS STEEL (SS) RO PLANTS
            ------------------------------------------------------------- */}
        {activeTab === "ss" && (
          <div className="space-y-8 animate-fadeIn">
            <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
              <div className="max-w-3xl">
                <span className="inline-block px-3 py-1 rounded-full bg-cyan-400 text-slate-950 font-black text-xs uppercase tracking-wider mb-2">
                  Food &amp; Pharmaceutical Grade
                </span>
                <h3 className="text-2xl sm:text-3xl font-black mb-2">
                  All-Stainless Steel (SS 304 / SS 316) RO Plants
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Engineered with 100% SS skid frames, sanitary grade stainless steel piping, and corrosion-resistant vessels.
                  Designed for strict regulatory compliance in pharmaceuticals, mineral water bottling, and dairy industries.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {ssPlants.map((plant, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-6 sm:p-7 border border-gray-200 shadow-lg hover:shadow-xl transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="text-xs font-black text-orange-500 uppercase tracking-wider mb-1">
                      HEAVY INDUSTRIAL LINE
                    </div>
                    <h4 className="text-xl font-black text-[#0c2340] mb-2">{plant.capacity}</h4>

                    <div className="mb-4">
                      <span className="text-3xl font-black text-[#005ea6]">₹{plant.price.toLocaleString("en-IN")}</span>
                    </div>

                    <p className="text-xs text-gray-500 font-medium leading-relaxed mb-5">
                      {plant.desc}
                    </p>

                    <div className="space-y-2 mb-6 border-t border-gray-100 pt-4">
                      {plant.specs.map((sp, spIdx) => (
                        <div key={spIdx} className="flex items-center gap-2 text-xs font-semibold text-gray-700">
                          <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                          <span>{sp}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link
                    href="#book-service"
                    className="w-full py-3 px-4 rounded-full bg-gradient-to-r from-[#005ea6] to-sky-700 hover:opacity-95 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-all"
                  >
                    <span>Request SS Plant Drawing &amp; Quote</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* -------------------------------------------------------------
            TAB 4: WATER CHILLERS
            ------------------------------------------------------------- */}
        {activeTab === "chiller" && (
          <div className="space-y-8 animate-fadeIn">
            <div className="bg-gradient-to-r from-sky-900 via-blue-900 to-cyan-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
              <div className="max-w-3xl">
                <span className="inline-block px-3 py-1 rounded-full bg-cyan-300 text-sky-950 font-black text-xs uppercase tracking-wider mb-2">
                  Authorized Multi-Brand Chillers
                </span>
                <h3 className="text-2xl sm:text-3xl font-black mb-2">
                  Commercial AC Water Chillers (1.5 Ton &amp; 2 Ton)
                </h3>
                <p className="text-xs sm:text-sm text-cyan-100 leading-relaxed">
                  Authorized sales and installation for top Indian chiller brands: <strong>Speed, Lancer, Spoda, Spitzer, and Commander</strong>.
                  Ensures ice-cold, refreshing drinking water at peak summer temperatures for schools, colleges, and factory workers.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {chillers.map((c, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-lg hover:shadow-xl transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-black text-[#005ea6] uppercase tracking-wider">
                        COMMERCIAL AIR COOLED
                      </span>
                      <span className="text-xs font-bold text-gray-400">Rotary Compressor</span>
                    </div>

                    <h4 className="text-2xl font-black text-[#0c2340] mb-2">{c.ton}</h4>

                    <div className="mb-4">
                      <span className="text-3xl font-black text-[#005ea6]">₹{c.price.toLocaleString("en-IN")}</span>
                    </div>

                    <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed mb-4">
                      {c.desc}
                    </p>

                    <div className="p-4 bg-sky-50 rounded-2xl border border-sky-100 mb-5">
                      <div className="text-xs font-black text-sky-900 mb-1">Cooling Performance:</div>
                      <p className="text-xs text-sky-800 font-semibold">{c.coolingCap}</p>
                    </div>

                    <div className="mb-6">
                      <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                        Available Brands:
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {c.brands.map((b, bIdx) => (
                          <span
                            key={bIdx}
                            className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-gray-800 border border-gray-200"
                          >
                            {b}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <Link
                    href="#book-service"
                    className="w-full py-3 px-4 rounded-full bg-[#005ea6] hover:bg-[#004880] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-all"
                  >
                    <span>Order Water Chiller</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* -------------------------------------------------------------
            TAB 5: WATER ATMS
            ------------------------------------------------------------- */}
        {activeTab === "atm" && (
          <div className="space-y-8 animate-fadeIn">
            <div className="bg-gradient-to-r from-emerald-950 via-teal-900 to-emerald-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
              <div className="max-w-3xl">
                <span className="inline-block px-3 py-1 rounded-full bg-amber-400 text-emerald-950 font-black text-xs uppercase tracking-wider mb-2">
                  24x7 Self-Service Water Kiosks
                </span>
                <h3 className="text-2xl sm:text-3xl font-black mb-2">
                  Smart Coin &amp; QR Code Water ATM Systems
                </h3>
                <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed">
                  Turnkey automated water vending solutions for village panchayats, bus stands, railway stations, 
                  markets, and commercial housing societies. Generates passive income while providing purified water at ₹1–₹5.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {waterAtms.map((atm, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-lg hover:shadow-xl transition-all flex flex-col justify-between"
                >
                  <div>
                    {atm.badge && (
                      <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-200 inline-block mb-3">
                        {atm.badge}
                      </span>
                    )}

                    <h4 className="text-2xl font-black text-[#0c2340] mb-2">{atm.name}</h4>

                    <div className="mb-4">
                      <span className="text-3xl font-black text-[#005ea6]">₹{atm.price.toLocaleString("en-IN")}</span>
                    </div>

                    <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed mb-6">
                      {atm.desc}
                    </p>

                    <div className="space-y-2 mb-6 border-t border-gray-100 pt-4">
                      {atm.features.map((f, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-2 text-xs font-semibold text-gray-700">
                          <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link
                    href="#book-service"
                    className="w-full py-3 px-4 rounded-full bg-[#005ea6] hover:bg-[#004880] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-all"
                  >
                    <span>Order Water ATM Kiosk</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* -------------------------------------------------------------
            TAB 6: BOTTLING & POUCH PACKAGING MACHINERY
            ------------------------------------------------------------- */}
        {activeTab === "bottling" && (
          <div className="space-y-8 animate-fadeIn">
            <div className="bg-gradient-to-r from-amber-700 via-orange-600 to-amber-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
              <div className="max-w-3xl">
                <span className="inline-block px-3 py-1 rounded-full bg-white text-orange-950 font-black text-xs uppercase tracking-wider mb-2">
                  High-Speed Packaging Automation
                </span>
                <h3 className="text-2xl sm:text-3xl font-black mb-2">
                  Mineral Water Bottling &amp; Pouch Packaging Plants
                </h3>
                <p className="text-xs sm:text-sm text-amber-50 leading-relaxed">
                  Authorized systems by <strong>Crown &amp; Chaitra Engineering</strong>. 
                  Automatic Bottle Rinsing, Filling, Capping lines (18 BPM &amp; 22 BPM) and automatic water pouch packaging machines.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {bottlingMachines.map((m, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-6 sm:p-7 border border-gray-200 shadow-lg hover:shadow-xl transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-black text-orange-600 uppercase tracking-wider">
                        {m.brand}
                      </span>
                    </div>

                    <h4 className="text-xl font-black text-[#0c2340] mb-2">{m.name}</h4>

                    <div className="mb-4">
                      <span className="text-3xl font-black text-[#005ea6]">₹{m.price.toLocaleString("en-IN")}</span>
                    </div>

                    <p className="text-xs text-gray-500 font-medium leading-relaxed mb-5">
                      {m.desc}
                    </p>

                    <div className="space-y-2 mb-6 border-t border-gray-100 pt-4">
                      {m.specs.map((sp, spIdx) => (
                        <div key={spIdx} className="flex items-center gap-2 text-xs font-semibold text-gray-700">
                          <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                          <span>{sp}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link
                    href="#book-service"
                    className="w-full py-3 px-4 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-all"
                  >
                    <span>Request Machinery Specs</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bottom Support Banner */}
        <div className="mt-14 bg-white rounded-3xl p-6 sm:p-10 border border-gray-200 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-black text-orange-600 uppercase tracking-widest">
              COMMERCIAL WATER PLANT CONSULTATION
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-[#0c2340] mt-1 mb-2">
              Setting up a Packaged Drinking Water Plant or Water ATM?
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 font-medium leading-relaxed">
              Prigo provides end-to-end turnkey engineering: raw water test analysis, FSSAI / BIS certification guidance, 
              plant machinery supply, piping installation, and preventive AMC maintenance.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <a
              href="tel:+919936992282"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#005ea6] text-white font-bold text-xs sm:text-sm shadow-md hover:bg-[#004880] transition-colors"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Call +91 9936992282</span>
            </a>
            <Link
              href="#ro-quotation-generator"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-orange-500 text-white font-bold text-xs sm:text-sm shadow-md hover:bg-orange-600 transition-colors"
            >
              <span>Get Plant Quotation &amp; Survey</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
