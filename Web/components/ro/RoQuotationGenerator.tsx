"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import {
  Droplets,
  Building2,
  Shield,
  Snowflake,
  CreditCard,
  Factory,
  Download,
  Share2,
  Calendar,
  CheckCircle2,
  FileText,
  User,
  MapPin,
  Phone,
  AlertCircle,
  Loader2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  X,
  Check,
  Award,
  Clock,
  Gauge,
  HelpCircle,
} from "lucide-react";

type RoCategory = "frp" | "ss" | "chiller" | "atm" | "bottling";

export default function RoQuotationGenerator() {
  // Quotation Customizer States
  const [qCategory, setQCategory] = useState<RoCategory>("frp");
  const [qCapacity, setQCapacity] = useState<string>("500lph");
  const [qPumpBrand, setQPumpBrand] = useState<string>("cnp");

  // Customer Details (Mandatory for Download)
  const [customerName, setCustomerName] = useState<string>("");
  const [customerCity, setCustomerCity] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [formErrors, setFormErrors] = useState<{
    name?: boolean;
    city?: boolean;
    phone?: boolean;
  }>({});
  const [validationMessage, setValidationMessage] = useState<string>("");

  // Survey Booking Modal State
  const [surveyModalOpen, setSurveyModalOpen] = useState<boolean>(false);
  const [surveySubmitted, setSurveySubmitted] = useState<boolean>(false);
  const [surveyWaterSource, setSurveyWaterSource] = useState<string>("Deep Borewell (TDS > 1000)");

  // PDF Generation State
  const [isGeneratingPdf, setIsGeneratingPdf] = useState<boolean>(false);

  // Quotation Number & Date
  const [quoteId, setQuoteId] = useState<string>("MKJ-RO-2026-2184");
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
    setQuoteId(`MKJ-RO-${today.getFullYear()}-${randomHash}`);
  }, []);

  // When category changes, set default capacity
  const handleCategoryChange = (cat: RoCategory) => {
    setQCategory(cat);
    if (cat === "frp") setQCapacity("500lph");
    else if (cat === "ss") setQCapacity("500lph_ss");
    else if (cat === "chiller") setQCapacity("chiller_1_5");
    else if (cat === "atm") setQCapacity("atm_coin");
    else if (cat === "bottling") setQCapacity("pouch");
  };

  // High-Pressure Pump & Component Brands
  const pumpBrands = [
    { id: "cnp", name: "CNP Multistage Pump", desc: "Nanfang Vertical High-Pressure (Global Benchmark)" },
    { id: "cri", name: "CRI High-Pressure Pump", desc: "Heavy-Duty Cast Iron/SS Impeller (Indian Standard)" },
    { id: "lubi", name: "Lubi Multistage Pump", desc: "Energy Efficient Industrial Grade Performance" },
    { id: "grundfos", name: "Grundfos Industrial Pump", desc: "Premium Danish Engineering & Extended Lifetime" },
  ];

  const getPumpDisplayName = (id: string) => {
    switch (id) {
      case "cnp":
        return "CNP Nanfang Vertical Multistage Pump";
      case "cri":
        return "CRI High-Pressure Industrial Pump";
      case "lubi":
        return "Lubi Multistage Vertical Pump";
      case "grundfos":
        return "Grundfos Industrial Multistage Pump";
      default:
        return "CNP High-Pressure Pump";
    }
  };

  // Quotation Calculation Engine
  const getQuoteDetails = () => {
    let title = "";
    let gross = 0;
    let capacityOutput = "";
    let bestFor = "";
    let membrane = "Dow Filmtec / Toray TFC 4040 Rejection Membrane";
    let pump = getPumpDisplayName(qPumpBrand);
    let vessels = "Dual FRP Pressure Vessels with Sand & Carbon Media";
    let skid = "Heavy-Duty Coated MS / SS Skid Structure";
    let panel = "Microprocessor Automatic RO Control Panel with Dry Run & Overload Protection";
    let dosing = "Electronic Chemical Antiscalant Dosing Pump & 5-Micron Spun Pre-Filter";

    // FRP Commercial RO Plants
    if (qCategory === "frp") {
      vessels = "Dual FRP 1054/1354 Pressure Vessels with Activated Carbon & Quartz Sand Media";
      skid = "Corrosion-Resistant Industrial Powder-Coated MS Skid";
      if (qCapacity === "250lph") {
        title = "250 LPH Commercial FRP Reverse Osmosis (RO) Plant";
        gross = 65000;
        capacityOutput = "250 Litres / Hour (~2,000 Litres / Day)";
        bestFor = "Small Clinics, Gyms, Hostels & Offices (up to 50 people)";
        membrane = "1x 4040 High-Rejection TFC RO Membrane (Dow / Toray)";
      } else if (qCapacity === "500lph") {
        title = "500 LPH Commercial FRP Reverse Osmosis (RO) Plant";
        gross = 75000;
        capacityOutput = "500 Litres / Hour (~4,000 to 5,000 Litres / Day)";
        bestFor = "Restaurants, Hotels, Schools, Commercial Water Distribution";
        membrane = "2x 4040 High-Rejection TFC RO Membranes (Dow / Toray)";
      } else if (qCapacity === "1000lph") {
        title = "1000 LPH Commercial FRP Reverse Osmosis (RO) Plant";
        gross = 105000;
        capacityOutput = "1,000 Litres / Hour (~8,000 to 10,000 Litres / Day)";
        bestFor = "Packaged Water Plants, Colleges, Industrial Factories";
        membrane = "4x 4040 High-Flow Low Energy RO Membranes";
      } else {
        // 2000 LPH
        title = "2000 LPH Mega Commercial FRP Reverse Osmosis (RO) Plant";
        gross = 195000;
        capacityOutput = "2,000 Litres / Hour (~16,000 to 20,000 Litres / Day)";
        bestFor = "Mega Water Bottling Units, Municipal Institutions & Breweries";
        membrane = "8x 4040 or 2x 8040 High-Rejection Brackish Water Membranes";
      }
    }
    // Stainless Steel SS 304 RO Plants
    else if (qCategory === "ss") {
      vessels = "Dual 304 Sanitary Stainless Steel Media Vessels (Carbon & Sand Filter)";
      skid = "All-SS 304 Food & Pharma Grade Structural Skid & High-Pressure Plumbing";
      if (qCapacity === "500lph_ss") {
        title = "500 LPH Stainless Steel (SS 304) Commercial RO Plant";
        gross = 145000;
        capacityOutput = "500 Litres / Hour (~4,000 Litres / Day)";
        bestFor = "Pharmaceutical Laboratories, Food Processing & Dairy Units";
        membrane = "2x 4040 Food-Grade Certified TFC RO Membranes";
      } else if (qCapacity === "1000lph_ss") {
        title = "1000 LPH Stainless Steel (SS 304) Industrial RO Plant";
        gross = 175000;
        capacityOutput = "1,000 Litres / Hour (~8,000 Litres / Day)";
        bestFor = "High-Volume Beverage Production & Sanitary Water Packaging";
        membrane = "4x 4040 Industrial Sanitary RO Membranes";
      } else {
        // 2000 LPH SS
        title = "2000 LPH Heavy Industrial Stainless Steel (SS 304) RO Plant";
        gross = 265000;
        capacityOutput = "2,000 Litres / Hour (~16,000+ Litres / Day)";
        bestFor = "Mega Bottling Lines, Export Food Processing & Chemical Units";
        membrane = "2x 8040 Heavy Industrial Sanitary RO Membranes";
      }
    }
    // Water Chillers
    else if (qCategory === "chiller") {
      membrane = "Heavy-Duty Food Grade SS 304 Water Cooling Tank";
      vessels = "Copper Cooling Coils with High Thermal Heat Transfer";
      pump = "High-Efficiency Inline Water Circulation Booster";
      dosing = "Automatic Digital Temperature Thermostat Controller (10°C to 15°C)";
      panel = "Overload Thermal Protection & Refrigerant Pressure Gauge Monitoring";
      if (qCapacity === "chiller_1_5") {
        title = "1.5 Ton Commercial Water Chiller System";
        gross = 42000;
        capacityOutput = "150 to 200 Litres / Hour Rapid Chilling";
        bestFor = "Restaurants, Office Canteens, Small Packaged Water Outlets";
        skid = "Corrosion-Free Powder Coated Outdoor / Indoor Cabinet";
      } else {
        // 2.0 Ton
        title = "2.0 Ton Industrial Heavy-Duty Water Chiller System";
        gross = 45000;
        capacityOutput = "250 to 350 Litres / Hour Heavy-Duty Chilling";
        bestFor = "Commercial Water Packaging, Large Institutions & Factories";
        skid = "Reinforced Industrial Casing with High Capacity Rotary Compressor";
      }
    }
    // Water ATMs
    else if (qCategory === "atm") {
      membrane = "Inbuilt Multi-Tier Cartridge Polishing Defense System";
      vessels = "Direct RO Water Tank Integration Interface";
      pump = "12V/24V Precision Solenoid Water Dispensing Valves";
      dosing = "High-Precision Pulse Water Flow Meter Sensor";
      if (qCapacity === "atm_coin") {
        title = "Automated Water ATM (Coin Reader Operated)";
        gross = 18500;
        capacityOutput = "Continuous Pure Water Dispensing on Coin Input";
        bestFor = "Villages, Bus Terminals, Marketplaces & Public Dispensaries";
        panel = "Anti-Tamper Coin Acceptor (Rs. 1, 2, 5, 10 & Custom Tokens)";
        skid = "IP65 Weatherproof Stainless Steel Locking Enclosure";
      } else {
        // atm_smart
        title = "Smart Water ATM (Coin + Dynamic UPI QR Code Reader)";
        gross = 25500;
        capacityOutput = "Instant Dispensing via UPI QR Code & Physical Coins";
        bestFor = "Urban Commercial Points, Schools, Transit Hubs & Campuses";
        panel = "Dual Payment: Dynamic UPI QR Display + Coin Validator + Cloud Telemetry";
        skid = "Weatherproof Heavy SS 304 Kiosk with Interactive Voice & LCD Screen";
      }
    }
    // Bottling & Packaging
    else {
      vessels = "Stainless Steel 304 Contact Parts & Pneumatic Filling Heads";
      membrane = "UV Sterilization Chamber for Packaging Material & Water";
      pump = "Sanitary Volumetric Positive Displacement Filling Pump";
      if (qCapacity === "pouch") {
        title = "Automatic Form Fill & Seal (FFS) Water Pouch Packing Machine";
        gross = 120000;
        capacityOutput = "2,000 to 2,500 Pouches / Hour (200ml to 250ml)";
        bestFor = "Packaged Drinking Water Sachet Manufacturing & Distribution";
        panel = "Microprocessor Photocell Control Panel for Precise Film Tracking";
        skid = "Heavy Industrial Structural Frame with Roll Film Holder";
        dosing = "Adjustable Volume Piston Dosing (100ml - 300ml Range)";
      } else if (qCapacity === "bottle_18") {
        title = "Automatic 18 BPM Rinsing, Filling & Capping (RFC) Bottling Machine";
        gross = 180000;
        capacityOutput = "18 Bottles / Minute (~1,080 Bottles / Hour)";
        bestFor = "Mineral Water Bottling Plants (250ml, 500ml, 1L, 2L Bottles)";
        panel = "PLC Programmable Logic Controller with Touchscreen HMI";
        skid = "All SS 304 Monoblock Rotary Rinsing, Filling & Screw Capping Machine";
        dosing = "Zero Drip Pneumatic Liquid Filling Valves";
      } else {
        // bottle_22
        title = "Automatic 22 BPM High-Speed RFC Mineral Water Bottling Plant";
        gross = 235000;
        capacityOutput = "22 Bottles / Minute (~1,320 Bottles / Hour)";
        bestFor = "High-Capacity Mineral Water Brands & Automated Production";
        panel = "Advanced PLC with Variable Speed Frequency Inverter & Safety Interlocks";
        skid = "Heavy-Duty Monoblock Sanitary Stainless Steel RFC Bottling Line";
        dosing = "High-Speed Electro-Pneumatic Diving Filling Heads";
      }
    }

    return {
      title,
      gross,
      capacityOutput,
      bestFor,
      membrane,
      pump,
      vessels,
      skid,
      panel,
      dosing,
    };
  };

  const quote = getQuoteDetails();

  // Helper to load image as base64 for PDF
  const loadImageBase64 = async (url: string): Promise<string | null> => {
    try {
      const response = await fetch(url);
      if (!response.ok) return null;
      const blob = await response.blob();
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.onerror = () => resolve(null);
        reader.readAsDataURL(blob);
      });
    } catch {
      return null;
    }
  };

  // Professional PDF Generation using jsPDF and autoTable (Zero Overlap, Real Signature)
  const handleDownloadPDF = async () => {
    // Mandatory customer fields validation
    const isNameValid = customerName.trim().length > 0;
    const isCityValid = customerCity.trim().length > 0;
    const cleanPhone = customerPhone.replace(/\D/g, "");
    const isPhoneValid = cleanPhone.length >= 10;

    if (!isNameValid || !isCityValid || !isPhoneValid) {
      setFormErrors({
        name: !isNameValid,
        city: !isCityValid,
        phone: !isPhoneValid,
      });
      setValidationMessage(
        "Please provide your Full Name, Address/City, and a valid 10-digit Phone number to download your quotation."
      );
      if (typeof document !== "undefined") {
        const formEl = document.getElementById("ro-quotation-client-form");
        if (formEl) {
          formEl.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }
      return;
    }

    setFormErrors({});
    setValidationMessage("");

    try {
      setIsGeneratingPdf(true);
      const pumpName = getPumpDisplayName(qPumpBrand);

      // Initialize Portrait A4 PDF
      const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      // 1. Company Logo
      const logoData = await loadImageBase64("/images/logo.png");
      if (logoData) {
        try {
          doc.addImage(logoData, "PNG", 14, 11, 20, 20);
        } catch (e) {
          console.error("Logo insertion error", e);
        }
      }

      // 2. Company Header Letterhead
      doc.setFont("helvetica", "bold");
      doc.setFontSize(13);
      doc.setTextColor(12, 35, 64); // Dark Navy
      doc.text("MK JANTABAZAR EQUIPMENT PVT.LTD", 38, 16);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.5);
      doc.setTextColor(70, 75, 85);
      doc.text(
        "House no 101, Deoria Road, Kasia, Kushinagar, Kushinagar, Uttar Pradesh - 274402",
        38,
        21
      );
      doc.text(
        "Helpline: +91 9936992282, +91 9336313866  |  Email: jantabazarfiltration@gmail.com",
        38,
        25.5
      );

      // Header Right Box: GST & PAN
      doc.setDrawColor(215, 225, 238);
      doc.setFillColor(248, 250, 253);
      doc.roundedRect(138, 11, 58, 18, 2, 2, "FD");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.5);
      doc.setTextColor(0, 94, 166);
      doc.text("GSTIN: 09AAOCM2533M1ZZ", 141, 16);

      doc.setTextColor(50, 60, 70);
      doc.text("PAN No: AAOCM2533M", 141, 20.5);

      doc.setTextColor(2, 132, 199);
      doc.setFontSize(7);
      doc.text("Authorized Water Treatment Machinery", 141, 25);

      // Blue accent line
      doc.setDrawColor(0, 94, 166);
      doc.setLineWidth(0.7);
      doc.line(14, 32, 196, 32);

      // 3. Quotation Meta Strip
      doc.setFillColor(243, 247, 252);
      doc.setDrawColor(220, 230, 242);
      doc.roundedRect(14, 35, 182, 16, 2, 2, "FD");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.5);
      doc.setTextColor(12, 35, 64);
      doc.text("OFFICIAL RO & WATER TREATMENT MACHINERY QUOTATION", 18, 41);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.5);
      doc.setTextColor(70, 80, 90);
      const clientLabel = `Client: ${customerName.trim()}, ${customerCity.trim()} (Mob: ${customerPhone.trim()})`;
      doc.text(clientLabel, 18, 47);

      // Right meta
      doc.setFont("helvetica", "bold");
      doc.setTextColor(0, 94, 166);
      doc.text(`Ref: ${quoteId}`, 142, 41);

      doc.setFont("helvetica", "normal");
      doc.setTextColor(80, 85, 95);
      doc.text(`Date: ${currentDateStr}  |  Validity: 30 Days`, 142, 47);

      // 4. Project Highlights Strip
      doc.setFillColor(240, 249, 255);
      doc.setDrawColor(186, 230, 253);
      doc.roundedRect(14, 54, 182, 14, 2, 2, "FD");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(9);
      doc.setTextColor(3, 105, 161);
      doc.text(`Plant Model: ${quote.title}`, 18, 60);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.5);
      doc.setTextColor(60, 60, 60);
      doc.text(
        `Production Output: ${quote.capacityOutput}   •   Recommended For: ${quote.bestFor}`,
        18,
        65
      );

      // 5. Bill of Materials AutoTable
      autoTable(doc, {
        startY: 71,
        margin: { left: 14, right: 14 },
        head: [
          ["S.No", "Component / Machinery Technical Specifications", "Brand / Standard", "Qty / Spec", "Warranty"],
        ],
        body: [
          [
            "1",
            `High Pressure Multistage Pump\n${quote.pump}`,
            pumpName.split(" ")[0] || "CNP",
            "1 Unit",
            "1 Year",
          ],
          [
            "2",
            `Membrane Separation & Filtration\n${quote.membrane}`,
            "Dow / Toray / Filmtec",
            "Full Set",
            "1 Year",
          ],
          [
            "3",
            `Pre-Treatment Multi-Grade Dual Columns\n${quote.vessels}`,
            "MK Jantabazar Standard",
            "Sand + Carbon",
            "3 Years",
          ],
          [
            "4",
            `Structural Frame & Skid Assembly\n${quote.skid}`,
            "Industrial 304 SS / GI",
            "Complete Skid",
            "10-Yr Integrity",
          ],
          [
            "5",
            `Dosing & Micron Sediment Pre-Filtration\n${quote.dosing}`,
            "Automatic Certified",
            "1 Complete Set",
            "Standard OEM",
          ],
          [
            "6",
            `Electrical Control Panel & Instrumentation\n${quote.panel}`,
            "MK Industrial Automation",
            "Turnkey Panel",
            "1 Year",
          ],
        ],
        theme: "grid",
        headStyles: {
          fillColor: [12, 35, 64],
          textColor: [255, 255, 255],
          fontSize: 8,
          fontStyle: "bold",
          cellPadding: 3,
        },
        bodyStyles: {
          fontSize: 7.5,
          cellPadding: 2.5,
          textColor: [40, 50, 60],
        },
        columnStyles: {
          0: { cellWidth: 10, halign: "center" },
          1: { cellWidth: 84 },
          2: { cellWidth: 32 },
          3: { cellWidth: 32 },
          4: { cellWidth: 24, halign: "right" },
        },
      });

      // 6. Pricing Summary Card
      const finalY = (doc as any).lastAutoTable?.finalY || 155;
      const cardY = finalY + 4;

      doc.setFillColor(248, 250, 252);
      doc.setDrawColor(203, 213, 225);
      doc.roundedRect(14, cardY, 182, 32, 2, 2, "FD");

      // Column 1: Gross Machine Cost
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.5);
      doc.setTextColor(100, 116, 139);
      doc.text("TOTAL MACHINERY & PLANT COST", 18, cardY + 7);

      doc.setFontSize(13);
      doc.setTextColor(12, 35, 64);
      doc.text(`Rs. ${quote.gross.toLocaleString("en-IN")}`, 18, cardY + 14);

      doc.setFontSize(6.5);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(140, 150, 160);
      doc.text("Includes Machine, Skid & Pre-Treatment", 18, cardY + 19);

      // Column 2: Water Output Rating
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.5);
      doc.setTextColor(3, 105, 161);
      doc.text("PURIFIED WATER PRODUCTION RATE", 76, cardY + 7);

      doc.setFontSize(11);
      doc.setTextColor(2, 132, 199);
      doc.text(`${quote.capacityOutput.split("(")[0].trim()}`, 76, cardY + 14);

      doc.setFontSize(6.5);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(3, 105, 161);
      doc.text("Continuous Safe Drinking Water Output", 76, cardY + 19);

      // Column 3: Net Payable Amount
      doc.setFillColor(238, 246, 255);
      doc.roundedRect(136, cardY + 2, 56, 27, 1.5, 1.5, "F");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.5);
      doc.setTextColor(0, 94, 166);
      doc.text("NET PLANT INVESTMENT", 140, cardY + 8);

      doc.setFontSize(13.5);
      doc.text(`Rs. ${quote.gross.toLocaleString("en-IN")}*`, 140, cardY + 16);

      doc.setFontSize(6.5);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(30, 64, 175);
      doc.text("Ex-Works / Delivery & Installation Extra", 140, cardY + 21);

      // Support line below
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7);
      doc.setTextColor(15, 23, 42);
      doc.text(
        "Doorstep Installation Available Across UP, Bihar & Northern India   |   TDS Reduction up to 98%",
        18,
        cardY + 27
      );

      // 7. Warranties & Terms
      const termsY = cardY + 36;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.5);
      doc.setTextColor(12, 35, 64);
      doc.text("TERMS & TECHNICAL CONDITIONS:", 14, termsY);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(6.8);
      doc.setTextColor(70, 80, 90);
      const termsList = [
        "1. 1-Year On-Site Comprehensive Technical Warranty on High-Pressure Pumps, Inverters, and Electrical Panels.",
        "2. Water output guaranteed to conform to IS:10500 standards subject to raw water TDS and recommended pre-treatment.",
        "3. Turnkey delivery, installation, plumbing layout, and staff commissioning conducted by factory-trained technicians.",
        "4. Payment terms: 50% advance along with purchase order, 40% on material dispatch, 10% post-commissioning.",
      ];
      let tY = termsY + 4;
      termsList.forEach((line) => {
        doc.text(line, 14, tY);
        tY += 3.8;
      });

      // 8. Real Signature & Signatory Block
      const signY = tY + 4;
      const sigData = await loadImageBase64("/images/signature.png");
      if (sigData) {
        try {
          doc.addImage(sigData, "PNG", 140, signY - 2, 42, 19);
        } catch (e) {
          console.error("Signature insertion error", e);
        }
      }

      const lineY = signY + 17;
      doc.setDrawColor(180, 190, 205);
      doc.line(135, lineY, 190, lineY);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.5);
      doc.setTextColor(12, 35, 64);
      doc.text("Authorized Signatory", 135, lineY + 4);

      doc.setFontSize(7);
      doc.setTextColor(0, 94, 166);
      doc.text("Manish Kumar Patel", 135, lineY + 7.5);

      doc.setFontSize(6.8);
      doc.setTextColor(80, 90, 100);
      doc.text("MK JANTABAZAR EQUIPMENT PVT.LTD", 135, lineY + 11);

      doc.setTextColor(110, 120, 130);
      doc.setFont("helvetica", "normal");
      doc.text("Deoria Road, Kasia, Kushinagar (UP)", 135, lineY + 14.5);

      // Save PDF directly to user's device
      doc.save(`MK_Jantabazar_RO_Quotation_${quoteId}.pdf`);
    } catch (err) {
      console.error("PDF generation failed:", err);
      alert("Unable to generate PDF at this moment. Please try again.");
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handleWhatsAppQuote = () => {
    if (typeof window !== "undefined") {
      const pumpName = getPumpDisplayName(qPumpBrand);
      const custGreeting = customerName.trim() ? `Dear ${customerName.trim()},\n\n` : "";

      const text = encodeURIComponent(
        `${custGreeting}*OFFICIAL RO & WATER TREATMENT MACHINERY QUOTATION*\n` +
          `*Company:* MK JANTABAZAR EQUIPMENT PVT.LTD\n` +
          `*Address:* House no 101, Deoria Road, Kasia, Kushinagar, UP - 274402\n` +
          `*Contact:* +91 9936992282, +91 9336313866\n` +
          `*GSTIN:* 09AAOCM2533M1ZZ | *PAN:* AAOCM2533M\n` +
          `*Quotation Ref:* ${quoteId}\n` +
          `-----------------------------------------\n` +
          `*Machinery:* ${quote.title}\n` +
          `*Production Output:* ${quote.capacityOutput}\n` +
          `*High-Pressure Pump:* ${pumpName}\n` +
          `*Membrane Spec:* ${quote.membrane}\n` +
          `*Pre-Treatment Media:* ${quote.vessels}\n` +
          `*Skid Construction:* ${quote.skid}\n` +
          `*Control Panel:* ${quote.panel}\n` +
          `-----------------------------------------\n` +
          `*TOTAL PLANT INVESTMENT:* Rs. ${quote.gross.toLocaleString("en-IN")}*\n` +
          `*Recommended For:* ${quote.bestFor}\n` +
          `-----------------------------------------\n` +
          `*Doorstep Delivery, Installation & Commissioning across UP, Bihar & North India.*\n` +
          `Reply to confirm order or book a free raw water TDS inspection.`
      );
      window.open(`https://wa.me/919936992282?text=${text}`, "_blank");
    }
  };

  return (
    <section className="relative w-full py-10 sm:py-16 bg-gradient-to-b from-blue-50/40 via-white to-blue-50/20" id="ro-quotation-generator">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Main Card Container */}
        <div className="bg-white rounded-3xl sm:rounded-[36px] shadow-xl border border-gray-200/90 p-4 sm:p-8 lg:p-10 relative overflow-hidden">
          {/* Subtle Water Tech Accents */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-100/30 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

          {/* Section Toolbar Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 sm:pb-8 border-b border-gray-200 gap-4 relative z-10">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#005ea6] text-[10px] sm:text-xs font-black tracking-wider uppercase mb-2">
                <Sparkles className="w-3.5 h-3.5 text-[#005ea6]" />
                <span>OFFICIAL RO MACHINERY QUOTATION GENERATOR</span>
              </div>
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-[#005ea6]" />
                <h3 className="text-base sm:text-2xl font-black text-[#0c2340]">
                  RO Plant Cost &amp; Machinery Quotation Generator
                </h3>
              </div>
              <p className="hidden sm:block text-xs text-gray-500 font-semibold mt-1">
                Customize commercial FRP &amp; SS RO plants, water chillers, ATMs, and packaging lines with official signed PDF proposals.
              </p>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap sm:flex-nowrap">
              <button
                onClick={handleDownloadPDF}
                disabled={isGeneratingPdf}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#0c2340] hover:bg-black text-white font-bold text-[11px] sm:text-xs transition-colors cursor-pointer shadow-md disabled:opacity-75"
              >
                {isGeneratingPdf ? (
                  <>
                    <Loader2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 animate-spin text-cyan-300" />
                    <span>Generating PDF...</span>
                  </>
                ) : (
                  <>
                    <Download className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-blue-300" />
                    <span>Download Quotation</span>
                  </>
                )}
              </button>

              <button
                onClick={handleWhatsAppQuote}
                className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] sm:text-xs shadow-md transition-colors cursor-pointer"
              >
                <Share2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                <span>Share on WhatsApp</span>
              </button>

              <button
                onClick={() => setSurveyModalOpen(true)}
                className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-[11px] sm:text-xs shadow-md transition-colors cursor-pointer"
              >
                <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                <span>Book Free Water Survey</span>
              </button>
            </div>
          </div>

          {/* STEP 1: Select Machinery Category */}
          <div className="pt-6 sm:pt-8 relative z-10">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs sm:text-sm font-extrabold text-[#0c2340] tracking-wide uppercase">
                1. Select Machinery Category
              </h4>
              <span className="text-[10px] sm:text-xs text-[#005ea6] font-bold">
                Commercial &amp; Industrial Systems
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-3 mb-6">
              {[
                {
                  id: "frp",
                  label: "FRP Commercial RO",
                  sub: "250 to 2000 LPH",
                  icon: Building2,
                },
                {
                  id: "ss",
                  label: "SS 304 Food Grade",
                  sub: "Sanitary Pharma SS",
                  icon: Shield,
                },
                {
                  id: "chiller",
                  label: "Water Chillers",
                  sub: "1.5 & 2.0 Ton Cooling",
                  icon: Snowflake,
                },
                {
                  id: "atm",
                  label: "Smart Water ATMs",
                  sub: "Coin + UPI Dispenser",
                  icon: CreditCard,
                },
                {
                  id: "bottling",
                  label: "Bottling & Pouch",
                  sub: "Packaging Lines",
                  icon: Factory,
                },
              ].map((cat) => {
                const Icon = cat.icon;
                const isSelected = qCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => handleCategoryChange(cat.id as RoCategory)}
                    className={`p-2.5 sm:p-4 rounded-xl sm:rounded-2xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? "bg-blue-50 text-[#005ea6] border-[#005ea6] shadow-sm ring-1 sm:ring-2 ring-[#005ea6]/30"
                        : "bg-white text-gray-800 border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${isSelected ? "text-[#005ea6]" : "text-gray-400"}`} />
                      {isSelected && <Check className="w-3.5 h-3.5 text-[#005ea6]" />}
                    </div>
                    <div className="font-extrabold text-xs sm:text-sm leading-tight">{cat.label}</div>
                    <div className="hidden sm:block text-[11px] text-gray-500 font-medium mt-0.5">{cat.sub}</div>
                  </button>
                );
              })}
            </div>

            {/* STEP 2: Select Plant Capacity / Machinery Model */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-xs sm:text-sm font-extrabold text-[#0c2340] tracking-wide uppercase">
                  2. Select Capacity / Model
                </h4>
                <span className="text-[10px] sm:text-xs text-emerald-700 font-bold">
                  {qCategory === "frp" && "High Recovery TFC Systems"}
                  {qCategory === "ss" && "Food & Pharma Compliant"}
                  {qCategory === "chiller" && "Instant Rapid Inline Cooling"}
                  {qCategory === "atm" && "Automated Public Water Station"}
                  {qCategory === "bottling" && "High-Precision Packaging"}
                </span>
              </div>

              {/* Dynamic Capacity Buttons Based on Category */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
                {/* FRP Options */}
                {qCategory === "frp" && (
                  <>
                    {[
                      { id: "250lph", label: "250 LPH Plant", sub: "Small Hospitals & Gyms", price: "Rs. 65,000" },
                      { id: "500lph", label: "500 LPH Plant", sub: "Hotels & Restaurants", price: "Rs. 75,000", popular: true },
                      { id: "1000lph", label: "1000 LPH Plant", sub: "Commercial Bottling", price: "Rs. 1,05,000" },
                      { id: "2000lph", label: "2000 LPH Plant", sub: "Mega Industrial Units", price: "Rs. 1,95,000" },
                    ].map((cap) => (
                      <button
                        key={cap.id}
                        onClick={() => setQCapacity(cap.id)}
                        className={`p-2.5 sm:p-4 rounded-xl sm:rounded-2xl border text-left transition-all cursor-pointer relative ${
                          qCapacity === cap.id
                            ? "bg-blue-50 text-[#005ea6] border-[#005ea6] shadow-sm ring-1 sm:ring-2 ring-[#005ea6]/30"
                            : "bg-white text-gray-800 border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        {cap.popular && (
                          <span className="absolute top-2 right-2 text-[8px] sm:text-[9.5px] font-bold px-1.5 py-0.5 rounded-full bg-orange-100 text-orange-800 border border-orange-200">
                            POPULAR
                          </span>
                        )}
                        <div className="font-extrabold text-xs sm:text-sm leading-tight">{cap.label}</div>
                        <div className="text-[10px] sm:text-xs text-[#005ea6] font-black mt-1">{cap.price}</div>
                        <div className="hidden sm:block text-[11px] text-gray-500 font-medium mt-0.5">{cap.sub}</div>
                      </button>
                    ))}
                  </>
                )}

                {/* SS 304 Options */}
                {qCategory === "ss" && (
                  <>
                    {[
                      { id: "500lph_ss", label: "500 LPH SS 304", sub: "Pharma & Laboratories", price: "Rs. 1,45,000" },
                      { id: "1000lph_ss", label: "1000 LPH SS 304", sub: "Industrial Processing", price: "Rs. 1,75,000", popular: true },
                      { id: "2000lph_ss", label: "2000 LPH SS 304", sub: "Beverage Bottling Line", price: "Rs. 2,65,000" },
                    ].map((cap) => (
                      <button
                        key={cap.id}
                        onClick={() => setQCapacity(cap.id)}
                        className={`p-2.5 sm:p-4 rounded-xl sm:rounded-2xl border text-left transition-all cursor-pointer relative ${
                          qCapacity === cap.id
                            ? "bg-blue-50 text-[#005ea6] border-[#005ea6] shadow-sm ring-1 sm:ring-2 ring-[#005ea6]/30"
                            : "bg-white text-gray-800 border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        {cap.popular && (
                          <span className="absolute top-2 right-2 text-[8px] sm:text-[9.5px] font-bold px-1.5 py-0.5 rounded-full bg-orange-100 text-orange-800 border border-orange-200">
                            STANDARD
                          </span>
                        )}
                        <div className="font-extrabold text-xs sm:text-sm leading-tight">{cap.label}</div>
                        <div className="text-[10px] sm:text-xs text-[#005ea6] font-black mt-1">{cap.price}</div>
                        <div className="hidden sm:block text-[11px] text-gray-500 font-medium mt-0.5">{cap.sub}</div>
                      </button>
                    ))}
                  </>
                )}

                {/* Chiller Options */}
                {qCategory === "chiller" && (
                  <>
                    {[
                      { id: "chiller_1_5", label: "1.5 Ton AC Chiller", sub: "150–200 LPH Rapid Cool", price: "Rs. 42,000" },
                      { id: "chiller_2_0", label: "2.0 Ton AC Chiller", sub: "250–350 LPH Heavy Commercial", price: "Rs. 45,000", popular: true },
                    ].map((cap) => (
                      <button
                        key={cap.id}
                        onClick={() => setQCapacity(cap.id)}
                        className={`p-2.5 sm:p-4 rounded-xl sm:rounded-2xl border text-left transition-all cursor-pointer relative ${
                          qCapacity === cap.id
                            ? "bg-blue-50 text-[#005ea6] border-[#005ea6] shadow-sm ring-1 sm:ring-2 ring-[#005ea6]/30"
                            : "bg-white text-gray-800 border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        {cap.popular && (
                          <span className="absolute top-2 right-2 text-[8px] sm:text-[9.5px] font-bold px-1.5 py-0.5 rounded-full bg-cyan-100 text-cyan-800 border border-cyan-200">
                            HIGH FLOW
                          </span>
                        )}
                        <div className="font-extrabold text-xs sm:text-sm leading-tight">{cap.label}</div>
                        <div className="text-[10px] sm:text-xs text-[#005ea6] font-black mt-1">{cap.price}</div>
                        <div className="hidden sm:block text-[11px] text-gray-500 font-medium mt-0.5">{cap.sub}</div>
                      </button>
                    ))}
                  </>
                )}

                {/* Water ATM Options */}
                {qCategory === "atm" && (
                  <>
                    {[
                      { id: "atm_coin", label: "Coin Reader ATM", sub: "Rs. 1, 2, 5, 10 & Tokens", price: "Rs. 18,500" },
                      { id: "atm_smart", label: "Smart Coin + UPI QR ATM", sub: "Dual Cashless Dispenser", price: "Rs. 25,500", popular: true },
                    ].map((cap) => (
                      <button
                        key={cap.id}
                        onClick={() => setQCapacity(cap.id)}
                        className={`p-2.5 sm:p-4 rounded-xl sm:rounded-2xl border text-left transition-all cursor-pointer relative ${
                          qCapacity === cap.id
                            ? "bg-blue-50 text-[#005ea6] border-[#005ea6] shadow-sm ring-1 sm:ring-2 ring-[#005ea6]/30"
                            : "bg-white text-gray-800 border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        {cap.popular && (
                          <span className="absolute top-2 right-2 text-[8px] sm:text-[9.5px] font-bold px-1.5 py-0.5 rounded-full bg-purple-100 text-purple-800 border border-purple-200">
                            SMART UPI
                          </span>
                        )}
                        <div className="font-extrabold text-xs sm:text-sm leading-tight">{cap.label}</div>
                        <div className="text-[10px] sm:text-xs text-[#005ea6] font-black mt-1">{cap.price}</div>
                        <div className="hidden sm:block text-[11px] text-gray-500 font-medium mt-0.5">{cap.sub}</div>
                      </button>
                    ))}
                  </>
                )}

                {/* Bottling & Packaging Options */}
                {qCategory === "bottling" && (
                  <>
                    {[
                      { id: "pouch", label: "Auto Water Pouch Machine", sub: "2,000–2,500 Pouches/Hr", price: "Rs. 1,20,000" },
                      { id: "bottle_18", label: "18 BPM Bottling Line", sub: "~1,080 Bottles/Hr RFC", price: "Rs. 1,80,000", popular: true },
                      { id: "bottle_22", label: "22 BPM High-Speed Line", sub: "~1,320 Bottles/Hr Automated", price: "Rs. 2,35,000" },
                    ].map((cap) => (
                      <button
                        key={cap.id}
                        onClick={() => setQCapacity(cap.id)}
                        className={`p-2.5 sm:p-4 rounded-xl sm:rounded-2xl border text-left transition-all cursor-pointer relative ${
                          qCapacity === cap.id
                            ? "bg-blue-50 text-[#005ea6] border-[#005ea6] shadow-sm ring-1 sm:ring-2 ring-[#005ea6]/30"
                            : "bg-white text-gray-800 border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        {cap.popular && (
                          <span className="absolute top-2 right-2 text-[8px] sm:text-[9.5px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                            COMPLETE RFC
                          </span>
                        )}
                        <div className="font-extrabold text-xs sm:text-sm leading-tight">{cap.label}</div>
                        <div className="text-[10px] sm:text-xs text-[#005ea6] font-black mt-1">{cap.price}</div>
                        <div className="hidden sm:block text-[11px] text-gray-500 font-medium mt-0.5">{cap.sub}</div>
                      </button>
                    ))}
                  </>
                )}
              </div>
            </div>

            {/* STEP 3: Select High-Pressure Multistage Pump Brand */}
            {(qCategory === "frp" || qCategory === "ss") && (
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xs sm:text-sm font-extrabold text-[#0c2340] tracking-wide uppercase">
                    3. Select High-Pressure Vertical Pump
                  </h4>
                  <span className="text-[10px] sm:text-xs text-gray-500 font-semibold">
                    100% Copper Winding &amp; SS Impeller
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
                  {pumpBrands.map((b) => {
                    const isSelected = qPumpBrand === b.id;
                    return (
                      <button
                        key={b.id}
                        onClick={() => setQPumpBrand(b.id)}
                        className={`p-2 sm:p-3.5 rounded-xl sm:rounded-2xl border text-center transition-all cursor-pointer ${
                          isSelected
                            ? "bg-blue-50 text-[#005ea6] border-[#005ea6] shadow-sm ring-1 sm:ring-2 ring-[#005ea6]/30 font-black"
                            : "bg-white text-gray-800 border-gray-200 hover:border-gray-300 font-bold"
                        }`}
                      >
                        <div className="text-xs sm:text-base leading-tight truncate">{b.name}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Customer Personalization Row (Mandatory for Download) - 3 columns across all devices */}
            <div
              id="ro-quotation-client-form"
              className={`mb-4 sm:mb-6 p-2.5 sm:p-4 rounded-xl sm:rounded-2xl transition-all ${
                validationMessage
                  ? "bg-red-50/70 border-2 border-red-400 shadow-md ring-2 ring-red-200"
                  : "bg-slate-50 border border-gray-200/70"
              }`}
            >
              {validationMessage && (
                <div className="mb-2 sm:mb-3 p-2 sm:p-2.5 rounded-lg bg-red-100/90 border border-red-300 text-red-800 text-[10px] sm:text-xs font-bold flex items-center gap-1.5 animate-pulse">
                  <AlertCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-600 flex-shrink-0" />
                  <span>{validationMessage}</span>
                </div>
              )}

              <div className="text-[10px] sm:text-xs font-extrabold text-[#0c2340] mb-2 flex items-center justify-between">
                <span>Customer Details</span>
                <span className="text-[8.5px] sm:text-[10px] font-semibold text-amber-800 bg-amber-100/80 px-2 py-0.5 rounded-full">
                  * Required for quotation download
                </span>
              </div>

              <div className="grid grid-cols-3 gap-1.5 sm:gap-3">
                <div>
                  <label className="text-[9px] sm:text-[11px] font-bold text-gray-700 uppercase tracking-wider block mb-0.5 sm:mb-1 truncate">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-3 h-3 text-gray-400 absolute left-2 top-2 sm:left-3 sm:top-3 hidden sm:block" />
                    <input
                      type="text"
                      placeholder="e.g. Ramesh Kumar"
                      value={customerName}
                      onChange={(e) => {
                        setCustomerName(e.target.value);
                        if (formErrors.name) setFormErrors((prev) => ({ ...prev, name: false }));
                        if (validationMessage) setValidationMessage("");
                      }}
                      className={`w-full text-[10px] sm:text-xs bg-white rounded-md sm:rounded-lg px-2 sm:pl-9 sm:pr-3 py-1.5 sm:py-2 focus:outline-none transition-all ${
                        formErrors.name
                          ? "border-2 border-red-500 bg-red-50/20 focus:border-red-600 ring-1 ring-red-300"
                          : "border border-gray-300 focus:border-[#005ea6]"
                      }`}
                    />
                  </div>
                  {formErrors.name && (
                    <span className="text-[8px] sm:text-[10px] text-red-600 font-bold block mt-0.5">
                      Name is required
                    </span>
                  )}
                </div>

                <div>
                  <label className="text-[9px] sm:text-[11px] font-bold text-gray-700 uppercase tracking-wider block mb-0.5 sm:mb-1 truncate">
                    Address / City <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="w-3 h-3 text-gray-400 absolute left-2 top-2 sm:left-3 sm:top-3 hidden sm:block" />
                    <input
                      type="text"
                      placeholder="e.g. Kasia, Kushinagar"
                      value={customerCity}
                      onChange={(e) => {
                        setCustomerCity(e.target.value);
                        if (formErrors.city) setFormErrors((prev) => ({ ...prev, city: false }));
                        if (validationMessage) setValidationMessage("");
                      }}
                      className={`w-full text-[10px] sm:text-xs bg-white rounded-md sm:rounded-lg px-2 sm:pl-9 sm:pr-3 py-1.5 sm:py-2 focus:outline-none transition-all ${
                        formErrors.city
                          ? "border-2 border-red-500 bg-red-50/20 focus:border-red-600 ring-1 ring-red-300"
                          : "border border-gray-300 focus:border-[#005ea6]"
                      }`}
                    />
                  </div>
                  {formErrors.city && (
                    <span className="text-[8px] sm:text-[10px] text-red-600 font-bold block mt-0.5">
                      Address is required
                    </span>
                  )}
                </div>

                <div>
                  <label className="text-[9px] sm:text-[11px] font-bold text-gray-700 uppercase tracking-wider block mb-0.5 sm:mb-1 truncate">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-3 h-3 text-gray-400 absolute left-2 top-2 sm:left-3 sm:top-3 hidden sm:block" />
                    <input
                      type="tel"
                      placeholder="10-digit mobile"
                      value={customerPhone}
                      onChange={(e) => {
                        setCustomerPhone(e.target.value);
                        if (formErrors.phone) setFormErrors((prev) => ({ ...prev, phone: false }));
                        if (validationMessage) setValidationMessage("");
                      }}
                      className={`w-full text-[10px] sm:text-xs bg-white rounded-md sm:rounded-lg px-2 sm:pl-9 sm:pr-3 py-1.5 sm:py-2 focus:outline-none transition-all ${
                        formErrors.phone
                          ? "border-2 border-red-500 bg-red-50/20 focus:border-red-600 ring-1 ring-red-300"
                          : "border border-gray-300 focus:border-[#005ea6]"
                      }`}
                    />
                  </div>
                  {formErrors.phone && (
                    <span className="text-[8px] sm:text-[10px] text-red-600 font-bold block mt-0.5">
                      Valid 10 digits
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* =========================================================================
                CLEAN LIGHT THEME LIVE QUOTATION DISPLAY CARD
                Layout is identical to laptop view on mobile with proportional sizing
                ========================================================================= */}
            <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-b from-[#f8fbff] to-white text-gray-900 p-3.5 sm:p-8 lg:p-9 shadow-xl relative overflow-hidden border-2 border-blue-200">
              {/* Top Meta Header */}
              <div className="flex flex-row items-center justify-between pb-3 sm:pb-6 border-b border-gray-200 gap-2 sm:gap-3">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-blue-100 text-[#005ea6] flex items-center justify-center flex-shrink-0">
                    <Droplets className="w-4 h-4 sm:w-6 sm:h-6" />
                  </div>
                  <div>
                    <div className="text-[9px] sm:text-[11px] font-bold text-[#005ea6] uppercase tracking-wider truncate">
                      Ref: #{quoteId} • 30-Day Validity
                    </div>
                    <h4 className="text-sm sm:text-2xl font-black text-[#0c2340] leading-tight">
                      {quote.title}
                    </h4>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1 px-2 sm:px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[9px] sm:text-xs font-bold whitespace-nowrap flex-shrink-0 border border-emerald-200">
                  <ShieldCheck className="w-3 h-3 text-emerald-600" />
                  <span>ISO 9001:2015 Certified</span>
                </span>
              </div>

              {/* 3 Metric Price Cards: Grid-cols-3 strictly preserved on mobile */}
              <div className="grid grid-cols-3 gap-1.5 sm:gap-4 my-3 sm:my-6">
                {/* Gross Machine Cost */}
                <div className="p-2 sm:p-5 rounded-xl sm:rounded-2xl bg-white border border-gray-200 shadow-sm flex flex-col justify-between">
                  <div className="text-[9px] sm:text-xs font-bold text-gray-500 uppercase tracking-wide truncate">
                    Gross Machine Cost
                  </div>
                  <div className="text-xs sm:text-2xl font-black text-[#0c2340] mt-1 sm:mt-1.5 truncate">
                    ₹{quote.gross.toLocaleString("en-IN")}
                  </div>
                  <div className="text-[8px] sm:text-[11px] text-gray-500 font-semibold mt-0.5 truncate">
                    Pre-Treatment &amp; Skid
                  </div>
                </div>

                {/* Production Rating */}
                <div className="p-2 sm:p-5 rounded-xl sm:rounded-2xl bg-white border border-gray-200 shadow-sm flex flex-col justify-between">
                  <div className="text-[9px] sm:text-xs font-bold text-cyan-700 uppercase tracking-wide truncate">
                    Production Rating
                  </div>
                  <div className="text-xs sm:text-2xl font-black text-cyan-600 mt-1 sm:mt-1.5 truncate">
                    {quote.capacityOutput.split("(")[0].trim()}
                  </div>
                  <div className="text-[8px] sm:text-[11px] text-cyan-700 font-semibold mt-0.5 truncate">
                    TDS Cut up to 98%
                  </div>
                </div>

                {/* Net System Investment */}
                <div className="p-2 sm:p-5 rounded-xl sm:rounded-2xl bg-blue-50/70 border-2 border-[#005ea6] shadow-sm flex flex-col justify-between">
                  <div className="text-[9px] sm:text-xs font-black text-[#005ea6] uppercase tracking-wide truncate">
                    Net Investment
                  </div>
                  <div className="text-xs sm:text-2xl font-black text-[#005ea6] mt-1 sm:mt-1.5 truncate">
                    ₹{quote.gross.toLocaleString("en-IN")}*
                  </div>
                  <div className="text-[8px] sm:text-[11px] text-blue-900 font-bold mt-0.5 truncate">
                    Turnkey Support
                  </div>
                </div>
              </div>

              {/* Technical Bill of Materials (BOM) Grid */}
              <div className="pt-2 sm:pt-4 border-t border-gray-200">
                <div className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-gray-500 mb-2 sm:mb-3">
                  Verified Bill of Materials &amp; Machinery Specifications:
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
                  <div className="p-2 sm:p-3.5 rounded-lg sm:rounded-xl bg-slate-50 border border-gray-200 text-xs">
                    <span className="text-gray-400 block text-[9px] sm:text-[10.5px]">01. High-Pressure Pump</span>
                    <strong className="text-[#0c2340] block mt-0.5 text-[10px] sm:text-xs truncate">
                      {getPumpDisplayName(qPumpBrand).split(" ")[0]} Vertical
                    </strong>
                    <span className="text-emerald-700 font-bold text-[9px] sm:text-[10.5px]">100% Copper Winding</span>
                  </div>

                  <div className="p-2 sm:p-3.5 rounded-lg sm:rounded-xl bg-slate-50 border border-gray-200 text-xs">
                    <span className="text-gray-400 block text-[9px] sm:text-[10.5px]">02. Filtration Core</span>
                    <strong className="text-[#0c2340] block mt-0.5 text-[10px] sm:text-xs truncate">
                      Dow / Toray TFC
                    </strong>
                    <span className="text-emerald-700 font-bold text-[9px] sm:text-[10.5px]">High Salt Rejection</span>
                  </div>

                  <div className="p-2 sm:p-3.5 rounded-lg sm:rounded-xl bg-slate-50 border border-gray-200 text-xs">
                    <span className="text-gray-400 block text-[9px] sm:text-[10.5px]">03. Pre-Treatment</span>
                    <strong className="text-[#0c2340] block mt-0.5 text-[10px] sm:text-xs truncate">
                      Sand &amp; Carbon Dual
                    </strong>
                    <span className="text-emerald-700 font-bold text-[9px] sm:text-[10.5px]">Multiport Valves</span>
                  </div>

                  <div className="p-2 sm:p-3.5 rounded-lg sm:rounded-xl bg-slate-50 border border-gray-200 text-xs">
                    <span className="text-gray-400 block text-[9px] sm:text-[10.5px]">04. Structural Skid</span>
                    <strong className="text-[#0c2340] block mt-0.5 text-[10px] sm:text-xs truncate">
                      {qCategory === "ss" ? "304 Stainless Steel" : "Industrial Powder MS"}
                    </strong>
                    <span className="text-emerald-700 font-bold text-[9px] sm:text-[10.5px]">Vibration Resistant</span>
                  </div>

                  <div className="p-2 sm:p-3.5 rounded-lg sm:rounded-xl bg-slate-50 border border-gray-200 text-xs">
                    <span className="text-gray-400 block text-[9px] sm:text-[10.5px]">05. Dosing &amp; Micron</span>
                    <strong className="text-[#0c2340] block mt-0.5 text-[10px] sm:text-xs truncate">
                      Antiscalant + 5 Micron
                    </strong>
                    <span className="text-emerald-700 font-bold text-[9px] sm:text-[10.5px]">Extended Life</span>
                  </div>

                  <div className="p-2 sm:p-3.5 rounded-lg sm:rounded-xl bg-slate-50 border border-gray-200 text-xs">
                    <span className="text-gray-400 block text-[9px] sm:text-[10.5px]">06. Control Panel</span>
                    <strong className="text-[#0c2340] block mt-0.5 text-[10px] sm:text-xs truncate">
                      Auto Microprocessor
                    </strong>
                    <span className="text-emerald-700 font-bold text-[9px] sm:text-[10.5px]">Dry Run Protection</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons Inside Card */}
              <div className="mt-5 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-3">
                <div className="flex flex-row items-center gap-2 sm:gap-3">
                  <button
                    onClick={handleDownloadPDF}
                    disabled={isGeneratingPdf}
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2.5 sm:py-3 rounded-xl sm:rounded-full bg-[#0c2340] hover:bg-black text-white font-black text-[11px] sm:text-sm shadow-xl transition-all cursor-pointer"
                  >
                    {isGeneratingPdf ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-cyan-300" />
                        <span>Generating...</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-3.5 h-3.5 text-blue-300" />
                        <span>Download Quotation</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={handleWhatsAppQuote}
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 sm:px-5 py-2.5 sm:py-3 rounded-xl sm:rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] sm:text-sm shadow-md transition-all cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </button>
                </div>

                <button
                  onClick={() => setSurveyModalOpen(true)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl sm:rounded-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-[11px] sm:text-sm shadow-lg transition-all cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book Free Raw Water Quality Survey</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          FREE WATER QUALITY & SITE SURVEY BOOKING MODAL
          ========================================================================= */}
      {surveyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative animate-fadeIn border border-gray-100">
            <button
              onClick={() => {
                setSurveyModalOpen(false);
                setSurveySubmitted(false);
              }}
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-700 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {!surveySubmitted ? (
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#005ea6] text-xs font-bold mb-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#005ea6]" />
                  <span>Free Doorstep Water Testing</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-[#0c2340] mb-1">
                  Schedule Raw Water TDS &amp; Site Survey
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mb-5">
                  Our certified water engineers will test your raw water TDS, hardness, pH, and recommend the exact RO capacity for your setup.
                </p>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSurveySubmitted(true);
                  }}
                  className="space-y-3.5"
                >
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Raw Water Source
                    </label>
                    <select
                      value={surveyWaterSource}
                      onChange={(e) => setSurveyWaterSource(e.target.value)}
                      className="w-full text-xs bg-slate-50 border border-gray-300 rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#005ea6]"
                    >
                      <option value="Deep Borewell (TDS > 1000)">Deep Borewell (TDS &gt; 1000)</option>
                      <option value="Groundwater / Shallow Tube-well">Groundwater / Shallow Tube-well</option>
                      <option value="Municipal / Nagar Nigam Supply">Municipal / Nagar Nigam Supply</option>
                      <option value="Industrial Hard / Saline Water">Industrial Hard / Saline Water</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">Your Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Ramesh Kumar"
                        defaultValue={customerName}
                        className="w-full text-xs bg-slate-50 border border-gray-300 rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#005ea6]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">Mobile Number *</label>
                      <input
                        type="tel"
                        required
                        placeholder="10-digit mobile"
                        defaultValue={customerPhone}
                        className="w-full text-xs bg-slate-50 border border-gray-300 rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#005ea6]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Installation City / District *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Kasia, Kushinagar, Gorakhpur"
                      defaultValue={customerCity}
                      className="w-full text-xs bg-slate-50 border border-gray-300 rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#005ea6]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-[#005ea6] hover:bg-[#004c87] text-white font-extrabold text-xs sm:text-sm shadow-lg transition-all cursor-pointer mt-2"
                  >
                    Confirm Free Water Quality Survey
                  </button>
                </form>
              </div>
            ) : (
              <div className="py-6 text-center">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-black text-[#0c2340] mb-2">Water Survey Request Received!</h4>
                <p className="text-xs sm:text-sm text-gray-600 mb-6">
                  Thank you! Our water treatment engineer will call you shortly at{" "}
                  <strong>{customerPhone || "your contact number"}</strong> to confirm the site inspection time.
                </p>
                <button
                  onClick={() => {
                    setSurveyModalOpen(false);
                    setSurveySubmitted(false);
                  }}
                  className="px-6 py-2.5 rounded-full bg-[#0c2340] text-white text-xs font-bold cursor-pointer"
                >
                  Close Window
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
