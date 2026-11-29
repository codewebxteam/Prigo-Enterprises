"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Zap,
  Droplets,
  Sun,
  BatteryCharging,
  Cpu,
  Wheat,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  PhoneCall,
  Award,
  HelpCircle,
  Building2,
  Shield,
  Snowflake,
  CreditCard,
  Factory,
  ChevronRight,
  TrendingDown,
  Info,
  Layers,
  ArrowUpRight,
  X,
  Check,
  Share2,
} from "lucide-react";

type MainCategory = "solar" | "ro";
type SolarTab = "ongrid" | "offgrid" | "hybrid" | "chakki";
type RoTab = "domestic" | "frp" | "ss" | "chiller" | "atm" | "bottling";

interface BrandPrice {
  brand: string;
  brandId: string;
  price: number;
  isQuote?: boolean;
}

export default function HomePlansExplorer() {
  const [mainCategory, setMainCategory] = useState<MainCategory>("solar");
  const [solarTab, setSolarTab] = useState<SolarTab>("ongrid");
  const [roTab, setRoTab] = useState<RoTab>("domestic");
  const [selectedBrandFilter, setSelectedBrandFilter] = useState<string>("all");

  // Survey Booking Modal State
  const [surveyModalOpen, setSurveyModalOpen] = useState(false);
  const [surveyProduct, setSurveyProduct] = useState("");
  const [surveyName, setSurveyName] = useState("");
  const [surveyPhone, setSurveyPhone] = useState("");
  const [surveyAddress, setSurveyAddress] = useState("");
  const [surveySubmitted, setSurveySubmitted] = useState(false);

  const openSurvey = (productTitle: string) => {
    setSurveyProduct(productTitle);
    setSurveySubmitted(false);
    setSurveyModalOpen(true);
  };

  const handleSurveySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSurveySubmitted(true);
    const text = encodeURIComponent(
      `*FREE SITE FEASIBILITY SURVEY BOOKING*\n` +
      `*Company:* MK JANTABAZAR EQUIPMENT PVT.LTD\n` +
      `-----------------------------------------\n` +
      `*CUSTOMER DETAILS:*\n` +
      `• *Full Name:* ${surveyName.trim()}\n` +
      `• *Mobile / WhatsApp:* ${surveyPhone.trim()}\n` +
      `• *Installation Address:* ${surveyAddress.trim()}\n` +
      `-----------------------------------------\n` +
      `*PRODUCT / CAPACITY INQUIRY:*\n` +
      `• *Equipment / System:* ${surveyProduct}\n` +
      `-----------------------------------------\n` +
      `Please contact me to schedule our free site feasibility survey.`
    );
    if (typeof window !== "undefined") {
      window.open(`https://wa.me/919936992282?text=${text}`, "_blank");
    }
  };

  // ==========================================
  // SOLAR DATA
  // ==========================================
  const solarBrands = [
    { id: "all", name: "All Brands" },
    { id: "amric", name: "Amric Solar" },
    { id: "utl", name: "UTL / Fujiyama" },
    { id: "luminous", name: "Luminous" },
    { id: "tata", name: "TATA Power" },
    { id: "waaree", name: "Waaree" },
    { id: "adani", name: "Adani Solar" },
  ];

  // On-Grid Data
  const ongridData = [
    {
      capacity: "3 kW",
      title: "3 kW On-Grid System",
      idealFor: "2–3 BHK Homes • 12–15 Units/Day • Runs Lights, Fans, Refrigerator & 1.5 Ton AC",
      subsidy: 108000,
      components: "DCR Tier-1 Solar Panels + 3kW Grid-Tie Inverter (GTI) + Heavy GI Structure + Net Metering Liaison",
      brandPrices: [
        { brand: "Amric Solar", brandId: "amric", mrp: 160000, net: 52000 },
        { brand: "UTL / Fujiyama", brandId: "utl", mrp: 170000, net: 62000 },
        { brand: "Luminous Solar", brandId: "luminous", mrp: 175000, net: 67000 },
        { brand: "TATA Power Solar", brandId: "tata", mrp: 185000, net: 77000 },
        { brand: "Waaree Energies", brandId: "waaree", mrp: 185000, net: 77000 },
        { brand: "Adani Solar", brandId: "adani", mrp: 185000, net: 77000 },
      ],
      popular: true,
    },
    {
      capacity: "5 kW",
      title: "5 kW On-Grid System",
      idealFor: "Large Homes, Villas & Small Offices • 20–25 Units/Day • Multiple ACs & Heavy Load",
      subsidy: 108000,
      components: "DCR Tier-1 Solar Panels + 5kW Three-Phase/Single-Phase GTI + Hot Dip GI Structure + Full Discom Approval",
      brandPrices: [
        { brand: "Amric Solar", brandId: "amric", mrp: 270000, net: 162000 },
        { brand: "UTL / Fujiyama", brandId: "utl", mrp: 280000, net: 172000 },
        { brand: "Luminous Solar", brandId: "luminous", mrp: 300000, net: 192000 },
        { brand: "TATA Power Solar", brandId: "tata", mrp: 310000, net: 202000 },
        { brand: "Waaree Energies", brandId: "waaree", mrp: 310000, net: 202000 },
        { brand: "Adani Solar", brandId: "adani", mrp: 310000, net: 202000 },
      ],
      popular: false,
    },
  ];

  // Off-Grid Data
  const offgridData: { capacity: string; batterySpec: string; idealFor: string; prices: BrandPrice[] }[] = [
    {
      capacity: "3 kW Off-Grid",
      batterySpec: "Includes 4x 150Ah Solar Batteries (Complete Bank)",
      idealFor: "Homes in frequent power-cut areas • 24x7 Power Backup with Pure Sine Wave PCU",
      prices: [
        { brand: "Amric", brandId: "amric", price: 150000 },
        { brand: "UTL", brandId: "utl", price: 160000 },
        { brand: "Luminous", brandId: "luminous", price: 170000 },
        { brand: "TATA", brandId: "tata", price: 185000 },
        { brand: "Waaree", brandId: "waaree", price: 185000 },
        { brand: "Adani", brandId: "adani", price: 185000 },
      ],
    },
    {
      capacity: "5 kW Off-Grid",
      batterySpec: "Includes 8x 150Ah Solar Batteries (High-Capacity Bank)",
      idealFor: "Villas, Farmhouses & Petrol Pumps • Complete grid independence for heavy load",
      prices: [
        { brand: "Amric", brandId: "amric", price: 235000 },
        { brand: "UTL", brandId: "utl", price: 250000 },
        { brand: "Luminous", brandId: "luminous", price: 270000 },
        { brand: "TATA", brandId: "tata", price: 280000 },
        { brand: "Waaree", brandId: "waaree", price: 280000 },
        { brand: "Adani", brandId: "adani", price: 280000 },
      ],
    },
    {
      capacity: "10 kW Off-Grid",
      batterySpec: "Heavy-Duty Commercial Bank (Lithium or High-Ah Tubular Options)",
      idealFor: "Factories, Schools, Resorts & Commercial Establishments",
      prices: [
        { brand: "Amric", brandId: "amric", price: 450000, isQuote: true },
        { brand: "UTL", brandId: "utl", price: 475000, isQuote: true },
        { brand: "Luminous", brandId: "luminous", price: 495000, isQuote: true },
        { brand: "TATA", brandId: "tata", price: 520000, isQuote: true },
        { brand: "Waaree", brandId: "waaree", price: 520000, isQuote: true },
        { brand: "Adani", brandId: "adani", price: 520000, isQuote: true },
      ],
    },
  ];

  // Hybrid Data
  const hybridData = [
    {
      capacity: "3 kW Hybrid",
      spec: "DCR Panels + Smart Hybrid Inverter + Battery Storage + GI Structure",
      desc: "Powers home appliances, stores extra power in battery, and exports surplus electricity back to grid with net metering.",
      prices: [
        { brand: "Amric", brandId: "amric", price: 205000 },
        { brand: "UTL", brandId: "utl", price: 220000 },
        { brand: "Luminous", brandId: "luminous", price: 240000 },
        { brand: "Adani", brandId: "adani", price: 260000 },
        { brand: "TATA", brandId: "tata", price: 260000 },
        { brand: "Waaree", brandId: "waaree", price: 260000 },
      ],
    },
    {
      capacity: "5 kW Hybrid",
      spec: "High-Capacity DCR Panels + Multi-Mode Hybrid PCU + Battery Bank",
      desc: "Instant microsecond changeover keeps luxury appliances running during grid collapse while ensuring maximum subsidy benefits.",
      prices: [
        { brand: "Amric", brandId: "amric", price: 295000 },
        { brand: "UTL", brandId: "utl", price: 320000 },
        { brand: "Luminous", brandId: "luminous", price: 328000 },
        { brand: "Adani", brandId: "adani", price: 350000 },
        { brand: "TATA", brandId: "tata", price: 350000 },
        { brand: "Waaree", brandId: "waaree", price: 350000 },
      ],
    },
  ];

  // Atta Chakki Data
  const chakkiData = [
    {
      capacity: "7.5 kW Project",
      motor: "5 HP to 7.5 HP 3-Phase Electric Motor",
      components: "High-Wattage Solar Panels + Inverter + Nextbrio High-Torque VFD",
      ideal: "Small rural flour mill or agricultural water pump",
      prices: [
        { brand: "Amric", brandId: "amric", price: 235000 },
        { brand: "UTL", brandId: "utl", price: 250000 },
        { brand: "Luminous", brandId: "luminous", price: 270000 },
      ],
    },
    {
      capacity: "10 kW Project",
      motor: "10 HP Atta Chakki / Oil Expeller Motor",
      components: "High-Wattage Solar Panels + Heavy Solar PCU + Nextbrio VFD Soft-Starter",
      ideal: "Commercial continuous-run flour mill running up to 8 hours daily on free sun",
      prices: [
        { brand: "Amric", brandId: "amric", price: 340000 },
        { brand: "UTL", brandId: "utl", price: 360000 },
        { brand: "Luminous", brandId: "luminous", price: 375000 },
      ],
    },
    {
      capacity: "15 kW Project",
      motor: "15 HP Heavy Flour Mill & Dual Expeller Line",
      components: "Heavy Industrial Solar Panel Array + Nextbrio VFD Drive + Galvanized Frame",
      ideal: "Heavy rural commercial agro-industry operating completely diesel-free",
      prices: [
        { brand: "Amric", brandId: "amric", price: 475000 },
        { brand: "UTL", brandId: "utl", price: 500000 },
        { brand: "Luminous", brandId: "luminous", price: 520000 },
      ],
    },
  ];

  // ==========================================
  // RO & WATER TREATMENT DATA
  // ==========================================
  const domesticRo = [
    {
      name: "Aqua Fresh Domestic RO",
      capacity: "12 to 15 LPH",
      price: 5000,
      tag: "BEST VALUE",
      desc: "Proven multi-stage RO purification for Indian municipal & borewell water. Wall-mount compact aesthetic.",
      points: ["12–15 LPH Purified Flow", "Multi-Stage High Rejection", "Food-Grade ABS Tank", "1-Year Warranty"],
    },
    {
      name: "Aqua X Swift Domestic RO",
      capacity: "12 to 15 LPH",
      price: 5000,
      tag: "FAST FLOW",
      desc: "Swift flow high-efficiency membrane system for quick drinking water dispensing and low wastewater.",
      points: ["12–15 LPH Flow Rate", "Active Carbon Pre-filter", "Auto Shut-Off Float", "Minimal Electricity Use"],
    },
    {
      name: "Nexus Mineral RO Purifier",
      capacity: "15 LPH",
      price: 6000,
      tag: "MINERAL BOOSTER",
      desc: "Restores essential natural minerals (calcium, magnesium) and provides sweet, balanced, healthy water.",
      points: ["15 LPH Capacity", "TDS Balance Controller", "Active Mineral Booster", "Antibacterial Membrane"],
    },
    {
      name: "Piopure Premium RO System",
      capacity: "15 LPH",
      price: 6500,
      tag: "PREMIUM RO + UV",
      desc: "Luxury multi-tier purification system combining RO, UV, and UF filters for absolute water sterilization.",
      points: ["RO + UV + UF 3-Way Shield", "Smart LED Water Indicator", "Designer Transparent Tank", "Low TDS & High TDS Compatible"],
    },
  ];

  const frpPlants = [
    { cap: "25 LPH FRP", price: 15000, use: "Small Clinics & Boutique Offices (up to 25 staff)" },
    { cap: "50 LPH FRP", price: 30000, use: "Schools, Coaching Centers & Cafes (50–100 persons)" },
    { cap: "100 LPH FRP", price: 45000, use: "Hostels, Gymnasiums & Medium Commercial Units" },
    { cap: "250 LPH FRP", price: 65000, use: "Hospitals, Food Courts, Mid-Sized Hotels & Dining" },
    { cap: "500 LPH FRP", price: 75000, use: "Commercial Bottled Water Supply & Banquet Halls" },
    { cap: "1000 LPH FRP", price: 105000, use: "Industrial Plants, Manufacturing & Packaged Units" },
    { cap: "1500 LPH FRP", price: 145000, use: "High-Volume Educational Campuses & Industrial" },
    { cap: "2000 LPH FRP", price: 195000, use: "Large Commercial Bottling Plants & Municipal Distribution" },
  ];

  const ssPlants = [
    {
      cap: "500 LPH Stainless Steel RO Plant",
      price: 145000,
      desc: "Full 304 Grade Stainless Steel skid structure, high-pressure SS pump, and sanitary grade piping for cleanrooms.",
      features: ["304 SS Structure", "High-Pressure SS Pump", "Food & Pharma Grade", "Multiport Automated Valves"],
    },
    {
      cap: "1000 LPH Stainless Steel RO Plant",
      price: 175000,
      desc: "Commercial flagship system with dual SS vessels, high recovery membranes, and complete sanitary compliance.",
      features: ["Heavy SS Industrial Skid", "Dual Sand & Carbon SS Vessels", "Digital Flow Meters", "High Recovery Ratio"],
    },
    {
      cap: "2000 LPH Stainless Steel RO Plant",
      price: 265000,
      desc: "Industrial mega plant built for high-volume beverage, pharmaceutical, and packaged drinking water factories.",
      features: ["Mega 2000 LPH Output", "Multistage High Recovery", "Automated CIP System Ready", "Full FSSAI/BIS Compliant"],
    },
  ];

  const chillers = [
    {
      name: "1.5 Ton AC Water Chiller",
      price: 42000,
      brands: "Speed, Lancer, Spoda, Spitzer, Commander",
      cooling: "Cools 150–200 Litres/Hour rapidly to 10°C–15°C",
      desc: "Rapid cooling for institutional water coolers, restaurants, and factory workforce hydration.",
    },
    {
      name: "2.0 Ton AC Water Chiller",
      price: 45000,
      brands: "Speed, Lancer, Spoda, Spitzer, Commander",
      cooling: "Cools 250–350 Litres/Hour continuous chilled output",
      desc: "Heavy-duty commercial refrigeration rotary compressor built for continuous summer operation.",
    },
  ];

  const waterAtms = [
    {
      name: "Water ATM with Coin Reader Only",
      price: 18500,
      badge: "COIN OPERATED",
      desc: "24x7 automated self-service kiosk. Accepts standard 1, 2, 5, 10 Rupee coins or local recharge tokens.",
      specs: ["Weatherproof SS 304 Cabinet", "High-Precision Pulse Flowmeter", "Anti-Theft Coin Mechanism", "Solar Inverter Compatible"],
    },
    {
      name: "Smart Water ATM with Coin + QR Code Reader",
      price: 25500,
      badge: "SMART DIGITAL UPI",
      desc: "Hybrid vending machine accepting physical coins as well as dynamic UPI QR scans (Paytm, PhonePe, Google Pay).",
      specs: ["Accepts UPI QR + Physical Coins", "Interactive Multi-Language Voice Prompt", "Cloud Telemetry & Daily Sales Tracking", "Zero Coin-Jamming Guarantee"],
    },
  ];

  const bottlingMachines = [
    {
      name: "Automatic Bottle Filling & Capping Machine (18 BPM)",
      speed: "18 Bottles Per Minute (~1,080 BPH)",
      price: 180000,
      brand: "Crown / Chaitra Engineering",
      desc: "3-in-1 automated line: bottle rinsing, volumetric filling, and airtight cap torque sealing for 250ml–2L bottles.",
    },
    {
      name: "Automatic Bottle Filling & Capping Machine (22 BPM)",
      speed: "22 Bottles Per Minute (~1,320 BPH)",
      price: 235000,
      brand: "Crown / Chaitra Engineering",
      desc: "High-speed packaging line with PLC touchscreen automation, pneumatic cap feeding, and zero liquid dripping.",
    },
    {
      name: "Automatic Water Pouch Packing Machine",
      speed: "2,000 to 2,500 Pouches / Hour",
      price: 120000,
      brand: "Crown / Chaitra Engineering",
      desc: "Continuous form, fill, and heat seal (FFS) packaging machine for 200ml – 250ml hygienic drinking water pouches.",
    },
  ];

  return (
    <section className="relative w-full py-14 sm:py-20 bg-gradient-to-b from-[#f8fbfe] via-white to-[#f8fbfe]" id="plans">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-[#005ea6] text-xs font-black tracking-wider uppercase mb-3.5 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-orange-500 fill-orange-500" />
            <span>PRIGO ENERGY &amp; WATER SOLUTIONS • OFFICIAL PRICE LIST</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0c2340] tracking-tight leading-[1.12] mb-3">
            Transparent Plans. <span className="text-[#005ea6]">Real Pricing.</span>
          </h2>

          <p className="text-xs sm:text-sm md:text-base text-gray-600 font-medium leading-relaxed max-w-2xl mx-auto">
            Explore complete manufacturer-backed solar project packages with PM Surya Ghar subsidy,
            and commercial RO water purification plants, chillers &amp; packaging machinery.
          </p>

          {/* PRIMARY MASTER TOGGLE: SOLAR VS RO */}
          <div className="mt-8 inline-flex p-1.5 rounded-3xl bg-slate-100 border border-gray-200/80 shadow-inner max-w-md w-full">
            <button
              onClick={() => setMainCategory("solar")}
              className={`flex-1 py-3 px-4 rounded-2xl font-black text-xs sm:text-sm transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer ${
                mainCategory === "solar"
                  ? "bg-[#005ea6] text-white shadow-md shadow-blue-500/25"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              <Sun className={`w-4 h-4 ${mainCategory === "solar" ? "text-amber-300" : "text-amber-500"}`} />
              <span>☀️ Solar Power Solutions</span>
            </button>

            <button
              onClick={() => setMainCategory("ro")}
              className={`flex-1 py-3 px-4 rounded-2xl font-black text-xs sm:text-sm transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer ${
                mainCategory === "ro"
                  ? "bg-[#005ea6] text-white shadow-md shadow-blue-500/25"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              <Droplets className={`w-4 h-4 ${mainCategory === "ro" ? "text-cyan-300" : "text-sky-500"}`} />
              <span>💧 RO &amp; Water Systems</span>
            </button>
          </div>
        </div>

        {/* =========================================================================
            SECTION A: SOLAR POWER PROJECTS
            ========================================================================= */}
        {mainCategory === "solar" && (
          <div className="space-y-10 animate-fadeIn">
            {/* Solar Sub-Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 max-w-4xl mx-auto">
              <button
                onClick={() => { setSolarTab("ongrid"); setSelectedBrandFilter("all"); }}
                className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl font-black text-xs sm:text-sm transition-all cursor-pointer ${
                  solarTab === "ongrid"
                    ? "bg-[#0c2340] text-white shadow-md scale-[1.02]"
                    : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 shadow-xs"
                }`}
              >
                <Zap className={`w-4 h-4 ${solarTab === "ongrid" ? "text-amber-400" : "text-[#005ea6]"}`} />
                <span>On-Grid (PM Surya Ghar Subsidy)</span>
              </button>

              <button
                onClick={() => { setSolarTab("offgrid"); setSelectedBrandFilter("all"); }}
                className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl font-black text-xs sm:text-sm transition-all cursor-pointer ${
                  solarTab === "offgrid"
                    ? "bg-[#0c2340] text-white shadow-md scale-[1.02]"
                    : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 shadow-xs"
                }`}
              >
                <BatteryCharging className={`w-4 h-4 ${solarTab === "offgrid" ? "text-amber-400" : "text-[#005ea6]"}`} />
                <span>Off-Grid (150Ah Batteries)</span>
              </button>

              <button
                onClick={() => { setSolarTab("hybrid"); setSelectedBrandFilter("all"); }}
                className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl font-black text-xs sm:text-sm transition-all cursor-pointer ${
                  solarTab === "hybrid"
                    ? "bg-[#0c2340] text-white shadow-md scale-[1.02]"
                    : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 shadow-xs"
                }`}
              >
                <Cpu className={`w-4 h-4 ${solarTab === "hybrid" ? "text-amber-400" : "text-[#005ea6]"}`} />
                <span>Hybrid (Grid + Battery)</span>
              </button>

              <button
                onClick={() => { setSolarTab("chakki"); setSelectedBrandFilter("all"); }}
                className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl font-black text-xs sm:text-sm transition-all cursor-pointer ${
                  solarTab === "chakki"
                    ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md scale-[1.02]"
                    : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 shadow-xs"
                }`}
              >
                <Wheat className={`w-4 h-4 ${solarTab === "chakki" ? "text-white" : "text-orange-500"}`} />
                <span>Solar Atta Chakki (VFD)</span>
              </button>
            </div>

            {/* BRAND FILTER PILLS */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mr-1">
                Filter by Brand:
              </span>
              {solarBrands.map((b) => (
                <button
                  key={b.id}
                  onClick={() => setSelectedBrandFilter(b.id)}
                  className={`text-xs font-bold px-3 py-1 rounded-full transition-all cursor-pointer ${
                    selectedBrandFilter === b.id
                      ? "bg-[#005ea6] text-white shadow-xs"
                      : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                  }`}
                >
                  {b.name}
                </button>
              ))}
            </div>

            {/* -----------------------------------------------------------------
                SOLAR TAB 1: ON-GRID (PM SURYA GHAR)
                ----------------------------------------------------------------- */}
            {solarTab === "ongrid" && (
              <div className="space-y-6">
                {/* How On-Grid Works Banner */}
                <div className="bg-gradient-to-r from-[#003466] via-[#005ea6] to-sky-700 rounded-3xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
                  <div className="max-w-3xl">
                    <div className="inline-flex items-center gap-1.5 bg-amber-400 text-gray-950 font-black text-xs uppercase px-3 py-1 rounded-full mb-3">
                      <Award className="w-3.5 h-3.5" />
                      <span>PM Surya Ghar: Muft Bijli Yojana Approved • Flat ₹1,08,000 Subsidy</span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-black mb-2">
                      Generate Free Power &amp; Export Extra to the Grid
                    </h3>
                    <p className="text-xs sm:text-sm text-blue-100 font-medium leading-relaxed mb-4">
                      <strong>How it works:</strong> Solar panels generate electricity during daylight to power your home. Excess energy is automatically exported to DISCOM through a Bi-directional Net Meter. Your government subsidy (up to ₹1,08,000) is directly credited to your bank account!
                    </p>
                    <div className="flex flex-wrap gap-4 text-xs font-bold text-amber-300">
                      <span>✓ Up to 300 Units Free Electricity/Mo</span>
                      <span>✓ 25-Year Performance Warranty</span>
                      <span>✓ 100% Net-Metering Liaison Included</span>
                    </div>
                  </div>
                </div>

                {/* On-Grid Cards Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
                  {ongridData.map((item, idx) => {
                    const filteredPrices = selectedBrandFilter === "all"
                      ? item.brandPrices
                      : item.brandPrices.filter((bp) => bp.brandId === selectedBrandFilter);

                    return (
                      <div
                        key={idx}
                        className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-blue-100 shadow-md hover:shadow-xl transition-all flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-black uppercase tracking-wider text-orange-600 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
                              {item.popular ? "MOST POPULAR FOR HOMES" : "HIGH-LOAD SYSTEM"}
                            </span>
                            <span className="text-sm font-black text-[#005ea6]">{item.capacity}</span>
                          </div>

                          <h4 className="text-2xl font-black text-[#0c2340] mb-2">{item.title}</h4>
                          <p className="text-xs text-gray-500 font-medium mb-5">{item.idealFor}</p>

                          {/* Components Included Chip */}
                          <div className="p-3.5 bg-slate-50 rounded-2xl border border-gray-100 mb-6 text-xs text-gray-700">
                            <span className="font-extrabold text-[#0c2340] block mb-1">Package Includes:</span>
                            <span>{item.components}</span>
                          </div>

                          {/* Brand Prices Matrix */}
                          <div className="space-y-3 mb-6">
                            <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                              System Cost by Brand &amp; Net Price After Subsidy:
                            </div>

                            {filteredPrices.length === 0 ? (
                              <p className="text-xs text-gray-500 italic py-2">
                                For {selectedBrandFilter.toUpperCase()}, custom quotes are available.
                              </p>
                            ) : (
                              filteredPrices.map((bp, bIdx) => (
                                <div
                                  key={bIdx}
                                  className="p-3 rounded-2xl bg-gradient-to-r from-blue-50/60 to-white border border-blue-100/80 flex items-center justify-between"
                                >
                                  <div>
                                    <span className="font-black text-sm text-[#0c2340] block">{bp.brand}</span>
                                    <span className="text-[11px] text-gray-500 line-through">
                                      Gross: ₹{bp.mrp.toLocaleString("en-IN")}
                                    </span>
                                    <span className="text-[11px] text-green-700 font-bold ml-2">
                                      Subsidy: -₹1,08,000
                                    </span>
                                  </div>
                                  <div className="text-right">
                                    <span className="text-[10px] text-gray-400 font-bold block uppercase">Net Effective</span>
                                    <span className="text-xl font-black text-[#005ea6]">
                                      ₹{bp.net.toLocaleString("en-IN")}*
                                    </span>
                                  </div>
                                </div>
                              ))
                            )}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => openSurvey(`On-Grid Solar ${item.capacity} System (PM Surya Ghar Approved)`)}
                          className="w-full py-3 px-6 rounded-full bg-[#005ea6] hover:bg-[#004880] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                        >
                          <span>Book Site Survey for {item.capacity}</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* -----------------------------------------------------------------
                SOLAR TAB 2: OFF-GRID (150AH BATTERIES)
                ----------------------------------------------------------------- */}
            {solarTab === "offgrid" && (
              <div className="space-y-6">
                <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg">
                  <div className="max-w-3xl">
                    <span className="inline-block px-3 py-1 rounded-full bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider mb-2">
                      24/7 Total Power Independence • Zero Power-Cuts
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black mb-2">
                      Complete Off-Grid Solar with 150Ah Battery Bank
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      <strong>How it works:</strong> Solar panels generate direct solar energy to power your home and charge heavy-duty 150Ah C10 batteries. When the grid fails or during nighttime, your system seamlessly supplies uninterrupted power.
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-3xl p-5 sm:p-8 shadow-md border border-gray-200 overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[650px]">
                    <thead>
                      <tr className="border-b-2 border-gray-200 bg-slate-50 text-gray-500 uppercase text-[11px] font-black">
                        <th className="py-3 px-4">System Size</th>
                        <th className="py-3 px-4">Battery Bank Included</th>
                        <th className="py-3 px-4">Selected Brands &amp; Package Cost</th>
                        <th className="py-3 px-4 text-center">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 font-semibold text-gray-700">
                      {offgridData.map((item, idx) => {
                        const filtered = selectedBrandFilter === "all"
                          ? item.prices
                          : item.prices.filter((p) => p.brandId === selectedBrandFilter);

                        return (
                          <tr key={idx} className="hover:bg-blue-50/30 transition-colors">
                            <td className="py-4 px-4 font-black text-[#0c2340] text-sm">
                              {item.capacity}
                            </td>
                            <td className="py-4 px-4 text-xs text-gray-600">
                              {item.batterySpec}
                            </td>
                            <td className="py-4 px-4">
                              <div className="flex flex-wrap gap-2">
                                {filtered.map((p, pIdx) => (
                                  <div
                                    key={pIdx}
                                    className="px-2.5 py-1 rounded-xl bg-slate-100 border border-gray-200 text-xs font-bold text-gray-800"
                                  >
                                    <span className="text-gray-500">{p.brand}:</span>{" "}
                                    <span className="text-[#005ea6] font-black">
                                      {p.isQuote ? "Custom Quote" : `₹${p.price.toLocaleString("en-IN")}`}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </td>
                            <td className="py-4 px-4 text-center">
                              <button
                                onClick={() =>
                                  openSurvey(
                                    `Off-Grid Solar System: ${item.capacity} (${item.batterySpec})`
                                  )
                                }
                                className="inline-flex items-center gap-1 bg-[#005ea6] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-xs hover:bg-[#004880] cursor-pointer"
                              >
                                <span>Book Survey</span>
                                <ArrowRight className="w-3 h-3" />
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

            {/* -----------------------------------------------------------------
                SOLAR TAB 3: HYBRID SOLAR (GRID + BATTERY)
                ----------------------------------------------------------------- */}
            {solarTab === "hybrid" && (
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-[#0c2340] via-[#083a66] to-[#005ea6] rounded-3xl p-6 sm:p-8 text-white shadow-lg">
                  <div className="max-w-3xl">
                    <span className="inline-block px-3 py-1 rounded-full bg-orange-500 text-white font-black text-xs uppercase tracking-wider mb-2">
                      Smart Dual-Capability Setup
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black mb-2">
                      Hybrid Solar: Grid Export + Instant Battery Backup
                    </h3>
                    <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
                      <strong>How it works:</strong> High-efficiency DCR Solar Panels power appliances directly, charge the battery bank, and export remaining units to the grid. If the power grid collapses, your system doesn't shut down—it continues running on battery!
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {hybridData.map((item, idx) => {
                    const filtered = selectedBrandFilter === "all"
                      ? item.prices
                      : item.prices.filter((p) => p.brandId === selectedBrandFilter);

                    return (
                      <div
                        key={idx}
                        className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-md hover:shadow-xl transition-all flex flex-col justify-between"
                      >
                        <div>
                          <span className="text-xs font-black text-[#005ea6] uppercase tracking-wider block mb-1">
                            SMART HYBRID SERIES
                          </span>
                          <h4 className="text-2xl font-black text-[#0c2340] mb-2">{item.capacity}</h4>
                          <p className="text-xs text-gray-500 font-medium mb-4">{item.desc}</p>

                          <div className="p-3 bg-blue-50/60 rounded-xl border border-blue-100 text-xs text-gray-700 font-semibold mb-5">
                            {item.spec}
                          </div>

                          <div className="space-y-2 mb-6">
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">
                              System Cost by Brand:
                            </span>
                            <div className="grid grid-cols-2 gap-2">
                              {filtered.map((p, pIdx) => (
                                <div key={pIdx} className="p-2.5 rounded-xl bg-slate-50 border border-gray-100 flex items-center justify-between text-xs">
                                  <span className="font-bold text-gray-700">{p.brand}</span>
                                  <span className="font-black text-[#005ea6]">₹{p.price.toLocaleString("en-IN")}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <button
                          onClick={() =>
                            openSurvey(
                              `Hybrid Solar System: ${item.capacity} (Grid Export + Battery Backup)`
                            )
                          }
                          className="w-full py-3 px-6 rounded-full bg-[#005ea6] hover:bg-[#004880] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
                        >
                          <span>Book Site Survey for {item.capacity}</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* -----------------------------------------------------------------
                SOLAR TAB 4: SOLAR ATTA CHAKKI (VFD AGRICULTURAL)
                ----------------------------------------------------------------- */}
            {solarTab === "chakki" && (
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-amber-700 via-orange-600 to-amber-600 rounded-3xl p-6 sm:p-8 text-white shadow-lg">
                  <div className="max-w-3xl">
                    <span className="inline-block px-3 py-1 rounded-full bg-white text-orange-950 font-black text-xs uppercase tracking-wider mb-2">
                      Zero Diesel • 100% Sunlight Operation
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black mb-2">
                      Solar Atta Chakki (Flour Mill) with Nextbrio VFD
                    </h3>
                    <p className="text-xs sm:text-sm text-amber-50 leading-relaxed">
                      <strong>How it works:</strong> High-wattage solar panels generate direct current (DC), which is converted by the Nextbrio Variable Frequency Drive (VFD) into 3-phase AC power. It eliminates expensive commercial power bills and costly diesel generators completely!
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {chakkiData.map((item, idx) => {
                    const filtered = selectedBrandFilter === "all"
                      ? item.prices
                      : item.prices.filter((p) => p.brandId === selectedBrandFilter);

                    return (
                      <div
                        key={idx}
                        className="bg-white rounded-3xl p-6 border border-gray-200 shadow-md hover:shadow-xl transition-all flex flex-col justify-between"
                      >
                        <div>
                          <span className="text-xs font-black text-orange-600 uppercase tracking-wider block mb-1">
                            {item.motor}
                          </span>
                          <h4 className="text-2xl font-black text-[#0c2340] mb-2">{item.capacity}</h4>
                          <p className="text-xs text-gray-500 font-medium mb-4">{item.ideal}</p>

                          <div className="p-3 bg-amber-50 rounded-xl border border-amber-100 text-xs text-amber-950 font-medium mb-5">
                            {item.components}
                          </div>

                          <div className="space-y-2 mb-6">
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">
                              Pricing by Brand:
                            </span>
                            {filtered.map((p, pIdx) => (
                              <div key={pIdx} className="p-2 rounded-xl bg-slate-50 border border-gray-100 flex items-center justify-between text-xs">
                                <span className="font-bold text-gray-700">{p.brand}</span>
                                <span className="font-black text-[#005ea6]">₹{p.price.toLocaleString("en-IN")}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <button
                          onClick={() =>
                            openSurvey(
                              `Solar Atta Chakki System: ${item.capacity} (${item.motor})`
                            )
                          }
                          className="w-full py-2.5 px-4 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs hover:opacity-90 transition-opacity cursor-pointer"
                        >
                          <span>Book Site Survey for {item.capacity}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* =========================================================================
            SECTION B: RO & WATER TREATMENT SYSTEMS
            ========================================================================= */}
        {mainCategory === "ro" && (
          <div className="space-y-10 animate-fadeIn">
            {/* RO Sub-Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 max-w-5xl mx-auto">
              <button
                onClick={() => setRoTab("domestic")}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm transition-all cursor-pointer ${
                  roTab === "domestic"
                    ? "bg-[#0c2340] text-white shadow-md scale-[1.02]"
                    : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 shadow-xs"
                }`}
              >
                <Droplets className={`w-4 h-4 ${roTab === "domestic" ? "text-cyan-300" : "text-[#005ea6]"}`} />
                <span>Domestic RO (12–15 LPH)</span>
              </button>

              <button
                onClick={() => setRoTab("frp")}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm transition-all cursor-pointer ${
                  roTab === "frp"
                    ? "bg-[#0c2340] text-white shadow-md scale-[1.02]"
                    : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 shadow-xs"
                }`}
              >
                <Building2 className={`w-4 h-4 ${roTab === "frp" ? "text-cyan-300" : "text-[#005ea6]"}`} />
                <span>FRP Commercial (25–2000 LPH)</span>
              </button>

              <button
                onClick={() => setRoTab("ss")}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm transition-all cursor-pointer ${
                  roTab === "ss"
                    ? "bg-[#0c2340] text-white shadow-md scale-[1.02]"
                    : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 shadow-xs"
                }`}
              >
                <Shield className={`w-4 h-4 ${roTab === "ss" ? "text-cyan-300" : "text-[#005ea6]"}`} />
                <span>Stainless Steel (SS 304) Plants</span>
              </button>

              <button
                onClick={() => setRoTab("chiller")}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm transition-all cursor-pointer ${
                  roTab === "chiller"
                    ? "bg-[#0c2340] text-white shadow-md scale-[1.02]"
                    : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 shadow-xs"
                }`}
              >
                <Snowflake className={`w-4 h-4 ${roTab === "chiller" ? "text-cyan-300" : "text-[#005ea6]"}`} />
                <span>Water Chillers</span>
              </button>

              <button
                onClick={() => setRoTab("atm")}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm transition-all cursor-pointer ${
                  roTab === "atm"
                    ? "bg-[#0c2340] text-white shadow-md scale-[1.02]"
                    : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 shadow-xs"
                }`}
              >
                <CreditCard className={`w-4 h-4 ${roTab === "atm" ? "text-cyan-300" : "text-[#005ea6]"}`} />
                <span>Smart Water ATMs</span>
              </button>

              <button
                onClick={() => setRoTab("bottling")}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm transition-all cursor-pointer ${
                  roTab === "bottling"
                    ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md scale-[1.02]"
                    : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 shadow-xs"
                }`}
              >
                <Factory className={`w-4 h-4 ${roTab === "bottling" ? "text-white" : "text-orange-500"}`} />
                <span>Bottling &amp; Pouch Machinery</span>
              </button>
            </div>

            {/* -----------------------------------------------------------------
                RO TAB 1: DOMESTIC RO (12 TO 15 LPH)
                ----------------------------------------------------------------- */}
            {roTab === "domestic" && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {domesticRo.map((item, idx) => (
                    <div
                      key={idx}
                      className="bg-white rounded-3xl p-6 border border-gray-200 shadow-md hover:shadow-xl transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-50 text-[#005ea6]">
                            {item.tag}
                          </span>
                          <span className="text-xs font-bold text-gray-400">{item.capacity}</span>
                        </div>

                        <h4 className="text-lg font-black text-[#0c2340] mb-1">{item.name}</h4>

                        <div className="flex items-baseline gap-2 mb-3">
                          <span className="text-2xl font-black text-[#0c2340]">₹{item.price.toLocaleString("en-IN")}</span>
                          <span className="text-xs text-gray-400 font-semibold">incl. GST</span>
                        </div>

                        <p className="text-xs text-gray-500 font-medium leading-relaxed mb-4">
                          {item.desc}
                        </p>

                        <div className="space-y-1.5 mb-6 text-xs text-gray-600 font-semibold border-t border-gray-100 pt-3">
                          {item.points.map((p, pIdx) => (
                            <div key={pIdx} className="flex items-center gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-green-600 flex-shrink-0" />
                              <span>{p}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <button
                        onClick={() =>
                          openSurvey(
                            `Domestic RO: ${item.name} (${item.capacity}) - ₹${item.price.toLocaleString("en-IN")}`
                          )
                        }
                        className="w-full py-2.5 px-4 rounded-full bg-[#005ea6] hover:bg-[#004880] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
                      >
                        <span>Book Site Survey for {item.name}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* -----------------------------------------------------------------
                RO TAB 2: FRP COMMERCIAL PLANTS (25 TO 2000 LPH)
                ----------------------------------------------------------------- */}
            {roTab === "frp" && (
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-[#003d73] via-[#005ea6] to-sky-700 text-white rounded-3xl p-6 sm:p-8 shadow-lg">
                  <div className="max-w-3xl">
                    <span className="inline-block px-3 py-1 rounded-full bg-amber-400 text-gray-950 font-black text-xs uppercase tracking-wider mb-2">
                      High-Capacity Industrial Grade
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black mb-2">
                      FRP Commercial RO Water Plants (25 LPH to 2000 LPH)
                    </h3>
                    <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
                      <strong>How it works:</strong> Multi-stage industrial filtration: Raw water passes through Dual Sand &amp; Activated Carbon media vessels to remove turbidity, followed by high-pressure membrane separation (Dow / Hydranautics equivalent) that eliminates 99% heavy metals and TDS.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                  {frpPlants.map((plant, idx) => (
                    <div
                      key={idx}
                      className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                    >
                      <div>
                        <span className="text-[10px] font-black text-orange-600 uppercase tracking-wider block mb-1">
                          CAPACITY TIER 0{idx + 1}
                        </span>
                        <h4 className="text-lg font-black text-[#0c2340] mb-1">{plant.cap}</h4>

                        <div className="mb-3">
                          <span className="text-2xl font-black text-[#005ea6]">₹{plant.price.toLocaleString("en-IN")}</span>
                        </div>

                        <div className="p-3 bg-slate-50 rounded-xl mb-4 border border-gray-100 text-xs text-gray-600 font-medium">
                          <span className="font-bold text-gray-400 block text-[10px] uppercase mb-0.5">Ideal For:</span>
                          <span>{plant.use}</span>
                        </div>
                      </div>

                      <button
                        onClick={() =>
                          openSurvey(
                            `Commercial FRP RO Plant: ${plant.cap} - ₹${plant.price.toLocaleString("en-IN")}`
                          )
                        }
                        className="w-full py-2 px-3 rounded-full bg-[#005ea6] hover:bg-[#004880] text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                      >
                        <span>Book Site Survey for {plant.cap}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* -----------------------------------------------------------------
                RO TAB 3: STAINLESS STEEL (SS 304) RO PLANTS
                ----------------------------------------------------------------- */}
            {roTab === "ss" && (
              <div className="space-y-6">
                <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg">
                  <div className="max-w-3xl">
                    <span className="inline-block px-3 py-1 rounded-full bg-cyan-400 text-slate-950 font-black text-xs uppercase tracking-wider mb-2">
                      Pharma &amp; Food Grade Sanitary Design
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black mb-2">
                      All-Stainless Steel (SS 304 / SS 316) RO Plants
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      <strong>How it works:</strong> Engineered with 100% SS skid frames, sanitary grade stainless steel piping, and corrosion-resistant vessels. Meets strict regulatory compliance for mineral water bottling, beverages, and pharmaceuticals.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {ssPlants.map((plant, idx) => (
                    <div
                      key={idx}
                      className="bg-white rounded-3xl p-6 border border-gray-200 shadow-md hover:shadow-xl transition-all flex flex-col justify-between"
                    >
                      <div>
                        <span className="text-xs font-black text-orange-500 uppercase tracking-wider block mb-1">
                          STAINLESS STEEL LINE
                        </span>
                        <h4 className="text-xl font-black text-[#0c2340] mb-2">{plant.cap}</h4>

                        <div className="mb-4">
                          <span className="text-3xl font-black text-[#005ea6]">₹{plant.price.toLocaleString("en-IN")}</span>
                        </div>

                        <p className="text-xs text-gray-500 font-medium leading-relaxed mb-4">
                          {plant.desc}
                        </p>

                        <div className="space-y-1.5 mb-6 border-t border-gray-100 pt-3">
                          {plant.features.map((f, fIdx) => (
                            <div key={fIdx} className="flex items-center gap-2 text-xs font-semibold text-gray-700">
                              <CheckCircle2 className="w-3.5 h-3.5 text-green-600 flex-shrink-0" />
                              <span>{f}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <button
                        onClick={() =>
                          openSurvey(
                            `Stainless Steel (SS) RO Plant: ${plant.cap} - ₹${plant.price.toLocaleString("en-IN")}`
                          )
                        }
                        className="w-full py-2.5 px-4 rounded-full bg-[#005ea6] hover:bg-[#004880] text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                      >
                        <span>Book Site Survey for {plant.cap}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* -----------------------------------------------------------------
                RO TAB 4: WATER CHILLERS
                ----------------------------------------------------------------- */}
            {roTab === "chiller" && (
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-sky-900 via-blue-900 to-cyan-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg">
                  <div className="max-w-3xl">
                    <span className="inline-block px-3 py-1 rounded-full bg-cyan-300 text-sky-950 font-black text-xs uppercase tracking-wider mb-2">
                      Authorized Multi-Brand Chillers
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black mb-2">
                      Commercial AC Water Chillers (1.5 Ton &amp; 2 Ton)
                    </h3>
                    <p className="text-xs sm:text-sm text-cyan-100 leading-relaxed">
                      Authorized sales and technical support for top Indian industrial chiller brands: <strong>Speed, Lancer, Spoda, Spitzer, and Commander</strong>.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {chillers.map((c, idx) => (
                    <div
                      key={idx}
                      className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-md hover:shadow-xl transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-black text-[#005ea6] uppercase tracking-wider">
                            AIR COOLED ROTARY
                          </span>
                        </div>

                        <h4 className="text-2xl font-black text-[#0c2340] mb-2">{c.name}</h4>

                        <div className="mb-4">
                          <span className="text-3xl font-black text-[#005ea6]">₹{c.price.toLocaleString("en-IN")}</span>
                        </div>

                        <p className="text-xs text-gray-500 font-medium leading-relaxed mb-4">
                          {c.desc}
                        </p>

                        <div className="p-3 bg-sky-50 rounded-xl border border-sky-100 text-xs font-bold text-sky-900 mb-4">
                          Performance: {c.cooling}
                        </div>

                        <div className="mb-6">
                          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                            Available Brands:
                          </span>
                          <span className="text-xs font-extrabold text-[#0c2340]">{c.brands}</span>
                        </div>
                      </div>

                      <button
                        onClick={() =>
                          openSurvey(
                            `Commercial Water Chiller: ${c.name} - ₹${c.price.toLocaleString("en-IN")}`
                          )
                        }
                        className="w-full py-3 px-4 rounded-full bg-[#005ea6] hover:bg-[#004880] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
                      >
                        <span>Book Site Survey for {c.name}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* -----------------------------------------------------------------
                RO TAB 5: WATER ATMS
                ----------------------------------------------------------------- */}
            {roTab === "atm" && (
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-emerald-950 via-teal-900 to-emerald-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg">
                  <div className="max-w-3xl">
                    <span className="inline-block px-3 py-1 rounded-full bg-amber-400 text-emerald-950 font-black text-xs uppercase tracking-wider mb-2">
                      24x7 Unattended Water Vending
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black mb-2">
                      Smart Coin &amp; UPI QR Code Water ATM Systems
                    </h3>
                    <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed">
                      <strong>How it works:</strong> Automated dispensing kiosk calibrated to dispense clean, chilled drinking water in exact quantities (1L, 5L, 20L camper) upon receiving a coin or digital UPI scan.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {waterAtms.map((atm, idx) => (
                    <div
                      key={idx}
                      className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-md hover:shadow-xl transition-all flex flex-col justify-between"
                    >
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 inline-block mb-3">
                          {atm.badge}
                        </span>

                        <h4 className="text-2xl font-black text-[#0c2340] mb-2">{atm.name}</h4>

                        <div className="mb-4">
                          <span className="text-3xl font-black text-[#005ea6]">₹{atm.price.toLocaleString("en-IN")}</span>
                        </div>

                        <p className="text-xs text-gray-500 font-medium leading-relaxed mb-4">
                          {atm.desc}
                        </p>

                        <div className="space-y-1.5 mb-6 border-t border-gray-100 pt-3">
                          {atm.specs.map((s, sIdx) => (
                            <div key={sIdx} className="flex items-center gap-2 text-xs font-semibold text-gray-700">
                              <CheckCircle2 className="w-3.5 h-3.5 text-green-600 flex-shrink-0" />
                              <span>{s}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <button
                        onClick={() =>
                          openSurvey(
                            `Water ATM System: ${atm.name} - ₹${atm.price.toLocaleString("en-IN")}`
                          )
                        }
                        className="w-full py-3 px-4 rounded-full bg-[#005ea6] hover:bg-[#004880] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
                      >
                        <span>Book Site Survey for {atm.name}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* -----------------------------------------------------------------
                RO TAB 6: BOTTLING & PACKAGING MACHINERY
                ----------------------------------------------------------------- */}
            {roTab === "bottling" && (
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-amber-700 via-orange-600 to-amber-600 rounded-3xl p-6 sm:p-8 text-white shadow-lg">
                  <div className="max-w-3xl">
                    <span className="inline-block px-3 py-1 rounded-full bg-white text-orange-950 font-black text-xs uppercase tracking-wider mb-2">
                      High-Speed Packaging Automation
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black mb-2">
                      Bottle Filling, Capping &amp; Pouch Packaging Lines
                    </h3>
                    <p className="text-xs sm:text-sm text-amber-50 leading-relaxed">
                      Authorized systems by <strong>Crown &amp; Chaitra Engineering</strong> for mineral water, beverages, and packaged liquid products.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {bottlingMachines.map((m, idx) => (
                    <div
                      key={idx}
                      className="bg-white rounded-3xl p-6 border border-gray-200 shadow-md hover:shadow-xl transition-all flex flex-col justify-between"
                    >
                      <div>
                        <span className="text-xs font-black text-orange-600 uppercase tracking-wider block mb-1">
                          {m.brand}
                        </span>
                        <h4 className="text-xl font-black text-[#0c2340] mb-2">{m.name}</h4>

                        <div className="mb-4">
                          <span className="text-3xl font-black text-[#005ea6]">₹{m.price.toLocaleString("en-IN")}</span>
                        </div>

                        <div className="p-2.5 bg-orange-50 rounded-xl border border-orange-100 text-xs font-bold text-orange-900 mb-4">
                          Speed: {m.speed}
                        </div>

                        <p className="text-xs text-gray-500 font-medium leading-relaxed mb-6">
                          {m.desc}
                        </p>
                      </div>

                      <button
                        onClick={() =>
                          openSurvey(
                            `Automatic Bottling & Packaging: ${m.name} - ₹${m.price.toLocaleString("en-IN")}`
                          )
                        }
                        className="w-full py-2.5 px-4 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs hover:opacity-90 transition-opacity cursor-pointer"
                      >
                        <span>Book Site Survey for {m.name}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* BOTTOM CALL TO ACTION / DIRECT PHONE CONSULTATION */}
        <div className="mt-14 bg-gradient-to-br from-[#0c2340] to-[#005ea6] rounded-3xl p-6 sm:p-10 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-black text-amber-400 uppercase tracking-widest block mb-1">
              FREE TECHNICAL CONSULTATION &amp; SITE SURVEY
            </span>
            <h3 className="text-xl sm:text-2xl font-black tracking-tight mb-2">
              Not sure which Solar system or RO plant is right for you?
            </h3>
            <p className="text-xs sm:text-sm text-blue-100 font-medium leading-relaxed">
              Our certified Prigo Energy engineers will conduct a free rooftop shadow analysis, water TDS test, and prepare a custom ROI quotation for your home or business.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <a
              href="tel:+919936992282"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#005ea6] font-bold text-xs sm:text-sm shadow-md hover:bg-gray-100 transition-colors"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Call +91 9936992282</span>
            </a>
            <button
              type="button"
              onClick={() => openSurvey("Solar & Water Purification Systems Technical Consultation")}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-xs sm:text-sm shadow-md hover:from-orange-600 hover:to-amber-600 transition-all cursor-pointer"
            >
              <span>Book a Site Survey</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Unified Site Survey Modal for HomePlansExplorer */}
      {surveyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative border border-gray-100 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => {
                setSurveyModalOpen(false);
                setSurveySubmitted(false);
              }}
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-700 p-1 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {surveySubmitted ? (
              <div className="text-center py-6">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 stroke-[3]" />
                </div>
                <h3 className="text-2xl font-black text-[#0c2340] mb-2">Survey Booked Successfully!</h3>
                <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed mb-6">
                  Thank you! Your site survey request for <strong>{surveyProduct}</strong> has been
                  forwarded to our technical engineering team on WhatsApp (+91 9936992282).
                </p>
                <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 text-xs text-left mb-6">
                  <div className="font-bold text-[#0c2340] mb-1">Direct Technical Support:</div>
                  <div className="text-gray-600">
                    Phone / WhatsApp: <strong className="text-[#005ea6]">+91 9936992282, +91 9336313866</strong>
                  </div>
                  <div className="text-gray-600">
                    Email: <strong>jantabazarfiltration@gmail.com</strong>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <a
                    href={`https://wa.me/919936992282?text=${encodeURIComponent(
                      `*SITE SURVEY CONFIRMATION*\n` +
                      `Customer: ${surveyName}\n` +
                      `Mobile: ${surveyPhone}\n` +
                      `Address: ${surveyAddress}\n` +
                      `Requirement: ${surveyProduct}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs flex items-center justify-center gap-2 shadow-md transition-colors"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>Open WhatsApp Chat Again</span>
                  </a>

                  <button
                    onClick={() => {
                      setSurveyModalOpen(false);
                      setSurveySubmitted(false);
                    }}
                    className="w-full py-3 rounded-full bg-[#0c2340] text-white font-black text-xs hover:bg-black transition-colors cursor-pointer"
                  >
                    Close Window
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="mb-5">
                  <span className="text-[10px] font-black uppercase text-orange-600 tracking-wider">
                    MK JANTABAZAR EQUIPMENT PVT. LTD.
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-[#0c2340] mt-0.5">
                    Schedule Free Technical Site Survey
                  </h3>
                  <p className="text-xs text-gray-500 font-medium mt-1">
                    Selected Interest: <strong>{surveyProduct}</strong>
                  </p>
                </div>

                <form onSubmit={handleSurveySubmit} className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Kumar"
                      value={surveyName}
                      onChange={(e) => setSurveyName(e.target.value)}
                      className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-3 focus:outline-none focus:border-[#005ea6]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">
                      Mobile Number (WhatsApp) *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 99369 92282"
                      value={surveyPhone}
                      onChange={(e) => setSurveyPhone(e.target.value)}
                      className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-3 focus:outline-none focus:border-[#005ea6]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">
                      Installation Address / District *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. House No 101, Kasia, Kushinagar (UP)"
                      value={surveyAddress}
                      onChange={(e) => setSurveyAddress(e.target.value)}
                      className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-3 focus:outline-none focus:border-[#005ea6]"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#F47721] to-[#e06616] text-white font-black text-xs sm:text-sm hover:from-[#e06616] hover:to-[#cb570d] transition-all cursor-pointer shadow-lg shadow-orange-500/20"
                    >
                      Confirm Free Site Survey &amp; Send on WhatsApp
                    </button>
                    <p className="text-[10.5px] text-gray-400 text-center mt-2">
                      Zero survey charges • Direct WhatsApp confirmation to +91 9936992282
                    </p>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
