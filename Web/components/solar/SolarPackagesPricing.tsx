"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { addCrmLead, registerCustomerFromFrontend } from "@/lib/adminStore";
import {
  addToQuotationBag,
  openCombinedQuotationDrawer,
} from "@/lib/quotationBagStore";
import {
  Zap,
  BatteryCharging,
  Cpu,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Award,
  PhoneCall,
  Wheat,
  Share2,
  Calendar,
  FileText,
  MapPin,
  Phone,
  User,
  X,
  Check,
  Download,
  Loader2,
  Sun,
  Home,
  CheckCircle,
  HelpCircle,
  AlertCircle,
} from "lucide-react";

type ProjectType = "ongrid" | "offgrid" | "hybrid" | "chakki";

export default function SolarPackagesPricing() {
  const [activeType, setActiveType] = useState<ProjectType>("ongrid");

  // Quotation Customizer States
  const [qType, setQType] = useState<ProjectType>("ongrid");
  const [qCapacity, setQCapacity] = useState<string>("3kw");
  const [qBrand, setQBrand] = useState<string>("amric");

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
  const [surveyName, setSurveyName] = useState<string>("");
  const [surveyPhone, setSurveyPhone] = useState<string>("");
  const [surveyAddress, setSurveyAddress] = useState<string>("");

  const triggerDirectSolarSurvey = (name: string, phone: string, address: string) => {
    const brandName = getBrandDisplayName(qBrand);
    addCrmLead({
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      vertical: "Solar",
      interestedProduct: `${quote.title} (${brandName})`,
      estimatedValue: quote.net,
      source: "Site Survey",
      stage: "Survey Scheduled",
      assignedTo: "Er. Amit Tiwari",
      followUpDate: new Date().toISOString().split("T")[0],
      notes: `Ref: ${quoteId} | Net Investment: ₹${quote.net.toLocaleString("en-IN")}`,
    });
    registerCustomerFromFrontend({
      name,
      phone,
      address,
      vertical: "Solar",
      registeredProduct: `${quote.title} (${brandName})`,
      quotationRef: quoteId,
      totalAmount: quote.net,
      notes: "Registered via Solar Site Survey booking.",
    });
    const text = encodeURIComponent(
      `*FREE ROOFTOP SOLAR SITE SURVEY BOOKING*\n` +
      `*Company:* MK JANTABAZAR EQUIPMENT PVT.LTD\n` +
      `*Quotation Ref:* ${quoteId}\n` +
      `-----------------------------------------\n` +
      `*CUSTOMER DETAILS:*\n` +
      `• *Full Name:* ${name.trim()}\n` +
      `• *Mobile / WhatsApp:* ${phone.trim()}\n` +
      `• *Installation Address:* ${address.trim()}\n` +
      `-----------------------------------------\n` +
      `*SELECTED SOLAR PROJECT:*\n` +
      `• *Project:* ${quote.title}\n` +
      `• *OEM Brand:* ${brandName}\n` +
      `• *Array / Modules:* ${quote.panelCount} (${quote.panelWatts})\n` +
      `• *Inverter:* ${quote.inverter}\n` +
      `• *Battery:* ${quote.battery}\n` +
      `• *Expected Daily Output:* ${quote.units}\n` +
      `• *Estimated Net Investment:* ₹${quote.net.toLocaleString("en-IN")}\n` +
      `-----------------------------------------\n` +
      `Please contact me to confirm the date and time for our free rooftop shadow feasibility survey.`
    );
    if (typeof window !== "undefined") {
      window.open(`https://wa.me/919936992282?text=${text}`, "_blank");
    }
  };

  const openSurveyModal = () => {
    // If the customer has already filled customer details, send directly to WhatsApp without showing popup!
    if (customerName.trim() && customerPhone.trim() && customerCity.trim()) {
      triggerDirectSolarSurvey(customerName, customerPhone, customerCity);
      return;
    }
    setSurveyName(customerName);
    setSurveyPhone(customerPhone);
    setSurveyAddress(customerCity);
    setSurveySubmitted(false);
    setSurveyModalOpen(true);
  };

  // PDF Generation State
  const [isGeneratingPdf, setIsGeneratingPdf] = useState<boolean>(false);
  const [addedToBundle, setAddedToBundle] = useState<boolean>(false);

  const handleAddSolarToBundle = () => {
    const brandName = getBrandDisplayName(qBrand);
    addToQuotationBag({
      id: `solar-${qType}-${qCapacity}-${qBrand}`,
      vertical: "Solar",
      title: quote.title,
      subtitle: brandName,
      spec: `${quote.panelCount} | ${quote.inverter}`,
      unitPrice: quote.gross,
      subsidy: quote.subsidy,
    });
    setAddedToBundle(true);
    setTimeout(() => setAddedToBundle(false), 2500);
    openCombinedQuotationDrawer();
  };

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

  // Clean Certified Brands (No confusing extra tags)
  const certifiedBrands = [
    { id: "amric", name: "Amric Solar" },
    { id: "utl", name: "UTL / Fujiyama" },
    { id: "luminous", name: "Luminous Solar" },
    { id: "tata", name: "TATA Power Solar" },
    { id: "waaree", name: "Waaree Energies" },
    { id: "adani", name: "Adani Solar" },
  ];

  // Components Included
  const includedComponents = [
    {
      title: "Solar Photovoltaic Modules",
      desc: "Top-grade DCR Mono PERC Half-Cut Solar Panels with 25-Year Performance Warranty",
    },
    {
      title: "Solar Inverter / PCU",
      desc: "Grid-Tie (GTI), Hybrid or Heavy-Duty Pure Sine Wave Inverter with 5-Year Warranty",
    },
    {
      title: "150Ah Solar Battery",
      desc: "Heavy-Duty C10 Tall Tubular Solar Batteries for 24x7 dependable power backup",
    },
    {
      title: "Nextbrio VFD Drive",
      desc: "Heavy-duty variable frequency drive to run commercial motors without diesel",
    },
    {
      title: "Heavy Galvanized Structure & Wiring",
      desc: "Corrosion-free Hot-Dip GI Structure, ACDB/DCDB, Chemical Earthing & Lightning Arrester",
    },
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
        monthlySavings = "Rs. 2,800 to Rs. 3,500 / Month (~Rs. 40,000 / Year)";
        panelCount = "6 Panels (3,300W Peak)";
        inverter = "3 kW High Efficiency Single-Phase Grid-Tie Inverter (GTI)";
        if (qBrand === "amric") gross = 160000;
        else if (qBrand === "utl") gross = 170000;
        else if (qBrand === "luminous") gross = 175000;
        else gross = 185000; // tata, waaree, adani
      } else {
        // 5kw
        title = "5 kW On-Grid Rooftop Solar Project (PM Surya Ghar Approved)";
        units = "20 to 25 Units / Day (~700 Units / Month)";
        monthlySavings = "Rs. 5,000 to Rs. 6,500 / Month (~Rs. 70,000 / Year)";
        panelCount = "10 Panels (5,500W Peak)";
        inverter = "5 kW Three-Phase / Single-Phase Grid-Tie Inverter (GTI)";
        if (qBrand === "amric") gross = 270000;
        else if (qBrand === "utl") gross = 280000;
        else if (qBrand === "luminous") gross = 300000;
        else gross = 310000; // tata, waaree, adani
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
        title = "3 kW Smart Hybrid Solar System (Grid + Battery)";
        units = "12 to 15 Units / Day + Grid Power Export";
        monthlySavings = "Rs. 2,800/mo + Uninterrupted Power";
        panelCount = "6 Panels (3,300W Peak)";
        battery = "4x 150Ah C10 Solar Batteries / Lithium Bank";
        if (qBrand === "amric") gross = 205000;
        else if (qBrand === "utl") gross = 220000;
        else if (qBrand === "luminous") gross = 240000;
        else gross = 260000;
      } else {
        // 5kw
        title = "5 kW High-Capacity Hybrid Solar System";
        units = "20 to 25 Units / Day + Dual Backup";
        monthlySavings = "Rs. 5,500/mo + Heavy Villa Loads";
        panelCount = "10 Panels (5,500W Peak)";
        battery = "8x 150Ah C10 Solar Batteries / Lithium Bank";
        if (qBrand === "amric") gross = 295000;
        else if (qBrand === "utl") gross = 320000;
        else if (qBrand === "luminous") gross = 328000;
        else gross = 350000;
      }
    } else {
      // chakki (Atta Chakki Solar)
      subsidy = 0;
      inverter = "Nextbrio / Heavy-Duty VFD Drive (Direct Solar to Three-Phase Motor)";
      battery = "Direct Solar Drive via VFD (No Batteries Required)";
      structure = "Heavy-Duty Ground Mount / Elevated GI Structure";
      if (qCapacity === "7.5kw") {
        title = "7.5 kW Solar Atta Chakki & Commercial Motor System";
        units = "Runs 5 HP to 7.5 HP Heavy Motor Smoothly";
        monthlySavings = "Rs. 12,000 to Rs. 18,000 / Month Diesel & Power Savings";
        panelCount = "14 Panels (7,700W Peak)";
        if (qBrand === "amric") gross = 235000;
        else if (qBrand === "utl") gross = 250000;
        else gross = 270000;
      } else if (qCapacity === "10kw") {
        title = "10 kW Commercial Solar Atta Chakki Plant";
        units = "Runs 10 HP Commercial Flour Mill Smoothly";
        monthlySavings = "Rs. 20,000 to Rs. 30,000 / Month Commercial Savings";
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
    // Mandatory field validation: Name, Address/City, Phone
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
        const formEl = document.getElementById("quotation-client-form");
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
      const brandName = getBrandDisplayName(qBrand);
      const isOffgridOrHybrid = qType === "offgrid" || qType === "hybrid";

      // Initialize Portrait A4 PDF
      const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      // 1. Fetch Company Logo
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

      doc.setTextColor(217, 119, 6);
      doc.setFontSize(7);
      doc.text("PM Surya Ghar Registered Vendor", 141, 25);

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
      doc.text("OFFICIAL PROJECT ESTIMATE & QUOTATION", 18, 41);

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
      doc.setFillColor(254, 247, 240);
      doc.setDrawColor(254, 215, 170);
      doc.roundedRect(14, 54, 182, 14, 2, 2, "FD");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(9);
      doc.setTextColor(154, 52, 18);
      doc.text(`Project: ${quote.title}`, 18, 60);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.5);
      doc.setTextColor(60, 60, 60);
      doc.text(
        `OEM Brand: ${brandName}   •   Expected Daily Generation: ${quote.units}`,
        18,
        65
      );

      // 5. Bill of Materials AutoTable
      autoTable(doc, {
        startY: 71,
        margin: { left: 14, right: 14 },
        head: [
          ["S.No", "Item Description & Technical Specifications", "Brand / Make", "Qty / Spec", "Warranty"],
        ],
        body: [
          [
            "1",
            `Solar Photovoltaic (PV) Modules\nHigh-efficiency Mono PERC / TopCon Half-Cut DCR Modules (${quote.panelWatts})`,
            brandName,
            quote.panelCount,
            "25 Years",
          ],
          [
            "2",
            `Power Conditioning Unit / Inverter / Drive\n${quote.inverter}`,
            brandName,
            "1 Set",
            "5 Years",
          ],
          [
            "3",
            `Energy Storage / Battery Bank\n${quote.battery}`,
            isOffgridOrHybrid ? brandName : "N/A",
            isOffgridOrHybrid ? "Standard Bank" : "N/A",
            isOffgridOrHybrid ? "5 Years" : "N/A",
          ],
          [
            "4",
            "Module Mounting Structure (MMS)\nHeavy-Duty Hot-Dip Galvanized Iron (GI Purlin & Rafter), 150 km/h wind tested",
            "MK Jantabazar GI",
            "Complete Array",
            "25-Yr Corrosion",
          ],
          [
            "5",
            "Balance of System (BOS) & Electricals\nACDB & DCDB IP65 with SPD, 4 sq mm UV-rated Solar DC Cable, Chemical Earthing (3 pits), Lightning Arrester (LA)",
            "Certified Standard",
            "1 Complete Set",
            "Standard OEM",
          ],
          [
            "6",
            "Engineering, Installation & Net-Metering Liaison\nTurnkey installation, testing, DISCOM net-metering liaison, and subsidy paperwork",
            "Prigo Engineers",
            "Turnkey SITC",
            "5-Yr AMC Support",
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

      // 6. Pricing & Subsidy Summary Card (Zero Overlap & Proper Spacing)
      const finalY = (doc as any).lastAutoTable?.finalY || 155;
      const cardY = finalY + 4;

      doc.setFillColor(248, 250, 252);
      doc.setDrawColor(203, 213, 225);
      doc.roundedRect(14, cardY, 182, 32, 2, 2, "FD");

      // Column 1: Gross Cost
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.5);
      doc.setTextColor(100, 116, 139);
      doc.text("TOTAL GROSS PROJECT COST", 18, cardY + 7);

      doc.setFontSize(13);
      doc.setTextColor(12, 35, 64);
      doc.text(`Rs. ${quote.gross.toLocaleString("en-IN")}`, 18, cardY + 14);

      doc.setFontSize(6.5);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(140, 150, 160);
      doc.text("Includes Supply, Installation & SITC", 18, cardY + 19);

      // Column 2: Subsidy
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.5);
      doc.setTextColor(22, 101, 52);
      doc.text("PM SURYA GHAR GOVT SUBSIDY", 76, cardY + 7);

      doc.setFontSize(13);
      doc.setTextColor(22, 163, 74);
      const subText =
        quote.subsidy > 0
          ? `- Rs. ${quote.subsidy.toLocaleString("en-IN")}`
          : "Direct Commercial";
      doc.text(subText, 76, cardY + 14);

      doc.setFontSize(6.5);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(22, 101, 52);
      doc.text(
        quote.subsidy > 0
          ? "Direct Benefit Transfer to Customer Bank"
          : "Eligible for 40% Deprec. Tax Benefit",
        76,
        cardY + 19
      );

      // Column 3: Net Payable
      doc.setFillColor(238, 246, 255);
      doc.roundedRect(136, cardY + 2, 56, 27, 1.5, 1.5, "F");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.5);
      doc.setTextColor(0, 94, 166);
      doc.text("NET PAYABLE AMOUNT", 140, cardY + 8);

      doc.setFontSize(13.5);
      doc.text(`Rs. ${quote.net.toLocaleString("en-IN")}*`, 140, cardY + 16);

      doc.setFontSize(6.5);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(30, 64, 175);
      doc.text("Net Effective Investment by Customer", 140, cardY + 21);

      // Savings line below (Safe inside card, no cutoff)
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7);
      doc.setTextColor(15, 23, 42);
      doc.text(
        `Estimated Monthly Savings: ${quote.monthlySavings}   |   Payback Period: 14 to 18 Months`,
        18,
        cardY + 27
      );

      // 7. Warranties & Terms
      const termsY = cardY + 36;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.5);
      doc.setTextColor(12, 35, 64);
      doc.text("TERMS & CONDITIONS:", 14, termsY);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(6.8);
      doc.setTextColor(70, 80, 90);
      const termsList = [
        "1. 25-Year Linear Power Performance Warranty on Tier-1 Solar PV Modules as per manufacturer policy.",
        "2. 5-Year Comprehensive Warranty on Inverter and Battery Bank (for Offgrid/Hybrid systems).",
        "3. Turnkey UPCL / DISCOM net-metering liaison, documentation and subsidy portal processing handled by company.",
        "4. Payment terms: 50% advance with work order, 40% on material dispatch, 10% post-testing & commissioning.",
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
          // Signature placed cleanly above the line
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
      doc.save(`MK_Jantabazar_Solar_Quotation_${quoteId}.pdf`);

      // Register customer & CRM lead in frontend Admin Store
      registerCustomerFromFrontend({
        name: customerName,
        phone: customerPhone,
        address: customerCity,
        vertical: "Solar",
        registeredProduct: `${quote.title} (${brandName})`,
        quotationRef: quoteId,
        totalAmount: quote.net,
        notes: "Downloaded official Solar Quotation PDF.",
      });
      addCrmLead({
        name: customerName.trim(),
        phone: customerPhone.trim(),
        address: customerCity.trim(),
        vertical: "Solar",
        interestedProduct: `${quote.title} (${brandName})`,
        estimatedValue: quote.net,
        source: "Quotation Download",
        stage: "Quotation Sent",
        assignedTo: "Er. Amit Tiwari",
        followUpDate: new Date().toISOString().split("T")[0],
        notes: `Downloaded PDF Quotation ${quoteId}`,
      });
    } catch (err) {
      console.error("PDF generation failed:", err);
      alert("Unable to generate PDF at this moment. Please try again.");
    } finally {
      setIsGeneratingPdf(false);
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
        `*View Live Digital Quotation:*\n${window.location.href}`
      );
      window.open(`https://wa.me/919936992282?text=${text}`, "_blank");
    }
  };

  const handleSurveySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSurveySubmitted(true);
    if (!customerName) setCustomerName(surveyName);
    if (!customerPhone) setCustomerPhone(surveyPhone);
    if (!customerCity) setCustomerCity(surveyAddress);
    triggerDirectSolarSurvey(surveyName, surveyPhone, surveyAddress);
  };

  return (
    <>
      <section
        className="relative w-full py-12 sm:py-20 bg-gradient-to-b from-[#f7faff] via-white to-[#f7faff]"
        id="packages"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200/80 text-orange-600 text-xs font-black tracking-wider uppercase mb-3 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-orange-500 fill-orange-500" />
              <span>PRIGO SOLAR ESTIMATOR &amp; QUOTATION PORTAL</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0c2340] tracking-tight leading-[1.15] mb-3">
              Solar Project Cost, Subsidy &amp;{" "}
              <span className="text-[#005ea6]">Instant Quotation.</span>
            </h2>

            <p className="text-xs sm:text-sm md:text-base text-gray-600 font-medium leading-relaxed max-w-2xl mx-auto">
              Select your system and certified OEM brand — calculate government subsidy, estimate power savings, and download an official signed PDF quotation in seconds.
            </p>

            {/* Certified Brand Badges */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mr-1">
                Certified Brands:
              </span>
              {certifiedBrands.map((b) => (
                <div
                  key={b.id}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-gray-200 shadow-xs text-xs font-bold text-[#0c2340]"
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
          <div className="mb-14 bg-white rounded-3xl p-6 sm:p-10 border border-gray-100 shadow-xl">
            <div className="max-w-2xl mb-8">
              <span className="text-xs font-black text-orange-600 uppercase tracking-widest">
                WHAT IS INCLUDED IN EVERY PRIGO SOLAR PROJECT
              </span>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-[#0c2340] mt-1">
                Complete Hardware, Engineering &amp; Warranty Standard
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 font-medium mt-1.5">
                Every Prigo Solar installation by MK Jantabazar Equipment Pvt. Ltd. is an end-to-end turnkey
                project. We supply tier-1 components, certified installation, and take care of complete
                DISCOM liaison &amp; subsidies.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {includedComponents.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-slate-50 border border-gray-100 hover:border-blue-200 transition-all"
                >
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
              CLEAN LIGHT THEME INTERACTIVE ESTIMATOR & QUOTATION CARD
              ========================================================================= */}
          <div
            className="mb-16 bg-white rounded-2xl sm:rounded-3xl p-3 sm:p-8 lg:p-10 shadow-2xl border-2 border-blue-100 relative overflow-hidden"
            id="quotation-generator"
          >
            {/* Top Toolbar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 sm:pb-6 border-b border-gray-200 gap-3 sm:gap-4">
              <div>
                <div className="flex items-center gap-1.5 sm:gap-2 mb-0.5 sm:mb-1">
                  <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-[#005ea6]" />
                  <h3 className="text-base sm:text-2xl font-black text-[#0c2340]">
                    Solar Project Cost &amp; Quotation Generator
                  </h3>
                </div>
                <p className="hidden sm:block text-xs text-gray-500 font-semibold">
                  Calculate government subsidy and download an official signed PDF proposal instantly.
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
                      <Loader2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 animate-spin text-amber-400" />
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
                  onClick={openSurveyModal}
                  className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-[11px] sm:text-xs shadow-md transition-all cursor-pointer"
                >
                  <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  <span>Book Free Survey</span>
                </button>

                <button
                  onClick={handleAddSolarToBundle}
                  className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 rounded-full bg-[#005ea6] hover:bg-[#004880] text-white font-bold text-[11px] sm:text-xs shadow-md transition-all cursor-pointer"
                >
                  <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  <span>{addedToBundle ? "Added!" : "+ Combined Quote"}</span>
                </button>
              </div>
            </div>

            {/* 1. Choose System Type */}
            <div className="mt-4 sm:mt-6 mb-4 sm:mb-5">
              <span className="text-[11px] sm:text-xs font-black text-gray-800 uppercase tracking-wider block mb-1.5 sm:mb-2.5">
                1. Select System Type
              </span>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-1.5 sm:gap-2.5">
                {[
                  {
                    id: "ongrid",
                    label: "On-Grid Rooftop",
                    desc: "Zero Bill Target",
                    icon: Zap,
                    badge: "Subsidy: ₹1,08,000",
                  },
                  {
                    id: "offgrid",
                    label: "Off-Grid Battery",
                    desc: "24x7 Power Backup",
                    icon: BatteryCharging,
                    badge: "150Ah Battery",
                  },
                  {
                    id: "hybrid",
                    label: "Hybrid Solar",
                    desc: "Grid + Battery",
                    icon: Cpu,
                    badge: "Smart Inverter",
                  },
                  {
                    id: "chakki",
                    label: "Solar Atta Chakki",
                    desc: "Heavy Motor VFD",
                    icon: Wheat,
                    badge: "Zero Diesel",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  const isSelected = qType === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        const val = item.id as ProjectType;
                        setQType(val);
                        if (val === "chakki") setQCapacity("7.5kw");
                        else setQCapacity("3kw");
                      }}
                      className={`p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl border text-left transition-all cursor-pointer relative flex flex-col justify-between ${isSelected
                        ? "bg-blue-50/90 border-[#005ea6] shadow-sm ring-1 sm:ring-2 ring-[#005ea6]/30"
                        : "bg-white border-gray-200 hover:border-gray-300"
                        }`}
                    >
                      <div className="flex items-center justify-between mb-1 sm:mb-2">
                        <div
                          className={`w-6 h-6 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl flex items-center justify-center ${isSelected ? "bg-[#005ea6] text-white" : "bg-slate-100 text-gray-600"
                            }`}
                        >
                          <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        </div>
                        <span
                          className={`hidden sm:inline-block text-[10px] font-black uppercase px-1.5 py-0.5 rounded-full ${isSelected ? "bg-orange-500 text-white" : "bg-gray-100 text-gray-600"
                            }`}
                        >
                          {item.badge}
                        </span>
                      </div>
                      <div>
                        <div className="font-black text-xs sm:text-sm text-[#0c2340] leading-tight">
                          {item.label}
                        </div>
                        <div className="hidden sm:block text-[11px] text-gray-500 font-medium mt-0.5">
                          {item.desc}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Choose System Capacity */}
            <div className="mb-4 sm:mb-5">
              <span className="text-[11px] sm:text-xs font-black text-gray-800 uppercase tracking-wider block mb-1.5 sm:mb-2">
                2. Select System Size
              </span>
              <div className="flex flex-wrap gap-1.5 sm:gap-2.5">
                {qType === "chakki" ? (
                  <>
                    {[
                      { id: "7.5kw", label: "7.5 kW", sub: "Runs 5-7.5 HP Motor" },
                      { id: "10kw", label: "10 kW", sub: "Runs 10 HP Flour Mill" },
                      { id: "15kw", label: "15 kW", sub: "15 HP Mill + Expeller" },
                    ].map((cap) => (
                      <button
                        key={cap.id}
                        onClick={() => setQCapacity(cap.id)}
                        className={`px-3 sm:px-4 py-1.5 sm:py-2.5 rounded-lg sm:rounded-xl border text-left transition-all cursor-pointer font-bold text-xs ${qCapacity === cap.id
                          ? "bg-[#0c2340] text-white border-[#0c2340] shadow-sm"
                          : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
                          }`}
                      >
                        <span className="block font-black text-xs sm:text-sm">{cap.label}</span>
                        <span
                          className={`hidden sm:block text-[10.5px] ${qCapacity === cap.id ? "text-blue-200" : "text-gray-500"
                            }`}
                        >
                          {cap.sub}
                        </span>
                      </button>
                    ))}
                  </>
                ) : (
                  <>
                    {[
                      { id: "3kw", label: "3 kW System", sub: "12–15 Units/Day • 2-3 BHK • Most Popular" },
                      { id: "5kw", label: "5 kW System", sub: "20–25 Units/Day • Large Homes & 2-3 ACs" },
                      ...(qType === "offgrid"
                        ? [{ id: "10kw", label: "10 kW Commercial", sub: "40–50 Units/Day • Heavy Battery Bank" }]
                        : []),
                    ].map((cap) => (
                      <button
                        key={cap.id}
                        onClick={() => setQCapacity(cap.id)}
                        className={`px-3 sm:px-4 py-1.5 sm:py-2.5 rounded-lg sm:rounded-xl border text-left transition-all cursor-pointer font-bold text-xs ${qCapacity === cap.id
                          ? "bg-[#005ea6] text-white border-[#005ea6] shadow-sm"
                          : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
                          }`}
                      >
                        <span className="block font-black text-xs sm:text-sm">{cap.label}</span>
                        <span
                          className={`hidden sm:block text-[10.5px] ${qCapacity === cap.id ? "text-blue-100" : "text-gray-500"
                            }`}
                        >
                          {cap.sub}
                        </span>
                      </button>
                    ))}
                  </>
                )}
              </div>
            </div>

            {/* 3. Choose Brand */}
            <div className="mb-4 sm:mb-6">
              <span className="text-[11px] sm:text-xs font-black text-gray-800 uppercase tracking-wider block mb-1.5 sm:mb-2">
                3. Select Certified Brand
              </span>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 sm:gap-2.5">
                {certifiedBrands
                  .filter((b) => (qType === "chakki" ? ["amric", "utl", "luminous"].includes(b.id) : true))
                  .map((b) => {
                    const isSelected = qBrand === b.id;
                    return (
                      <button
                        key={b.id}
                        onClick={() => setQBrand(b.id)}
                        className={`p-2 sm:p-3.5 rounded-xl sm:rounded-2xl border text-center transition-all cursor-pointer ${isSelected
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

            {/* Customer Personalization Row (Mandatory for Download) - 3 columns across all devices */}
            <div
              id="quotation-client-form"
              className={`mb-4 sm:mb-6 p-2.5 sm:p-4 rounded-xl sm:rounded-2xl transition-all ${validationMessage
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
                      className={`w-full text-[10px] sm:text-xs bg-white rounded-md sm:rounded-lg px-2 sm:pl-9 sm:pr-3 py-1.5 sm:py-2 focus:outline-none transition-all ${formErrors.name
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
                      className={`w-full text-[10px] sm:text-xs bg-white rounded-md sm:rounded-lg px-2 sm:pl-9 sm:pr-3 py-1.5 sm:py-2 focus:outline-none transition-all ${formErrors.city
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
                      className={`w-full text-[10px] sm:text-xs bg-white rounded-md sm:rounded-lg px-2 sm:pl-9 sm:pr-3 py-1.5 sm:py-2 focus:outline-none transition-all ${formErrors.phone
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
                    <Sun className="w-4 h-4 sm:w-6 sm:h-6" />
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

                <div className="inline-flex items-center gap-1 sm:gap-2 bg-white px-2.5 sm:px-4 py-1 sm:py-2 rounded-full text-[9.5px] sm:text-xs font-bold border border-gray-300 shadow-xs flex-shrink-0">
                  <ShieldCheck className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600" />
                  <span><strong className="text-[#0c2340]">{getBrandDisplayName(qBrand)}</strong></span>
                </div>
              </div>

              {/* Three Big, Clear Numbers - ALWAYS 3 COLUMNS SIDE-BY-SIDE (SAME AS LAPTOP) */}
              <div className="grid grid-cols-3 gap-1.5 sm:gap-4 my-3 sm:my-6">
                {/* 1. Gross Cost */}
                <div className="bg-white rounded-xl sm:rounded-2xl p-2.5 sm:p-5 border border-gray-200 shadow-xs flex flex-col justify-between">
                  <span className="text-[9px] sm:text-xs font-black text-gray-500 uppercase tracking-wider block mb-0.5 sm:mb-1 truncate">
                    Gross Cost
                  </span>
                  <div className="text-xs sm:text-2xl lg:text-3xl font-black text-[#0c2340]">
                    ₹{quote.gross.toLocaleString("en-IN")}
                  </div>
                  <span className="text-[7.5px] sm:text-[11px] text-gray-500 block mt-0.5 sm:mt-1 font-medium truncate">
                    Hardware + SITC + GST
                  </span>
                </div>

                {/* 2. Subsidy */}
                <div className="bg-emerald-50 rounded-xl sm:rounded-2xl p-2.5 sm:p-5 border border-emerald-200 shadow-xs flex flex-col justify-between">
                  <span className="text-[9px] sm:text-xs font-black text-emerald-800 uppercase tracking-wider block mb-0.5 sm:mb-1 truncate">
                    Govt Subsidy
                  </span>
                  <div className="text-xs sm:text-2xl lg:text-3xl font-black text-emerald-600">
                    {quote.subsidy > 0
                      ? `- ₹${quote.subsidy.toLocaleString("en-IN")}`
                      : "Direct Comm."}
                  </div>
                  <span className="text-[7.5px] sm:text-[11px] text-emerald-700 font-semibold block mt-0.5 sm:mt-1 truncate">
                    {quote.subsidy > 0 ? "Direct Bank DBT" : "Tax Benefit"}
                  </span>
                </div>

                {/* 3. Net Customer Investment */}
                <div className="bg-blue-50/70 rounded-xl sm:rounded-2xl p-2.5 sm:p-5 border-1.5 sm:border-2 border-[#005ea6] shadow-md flex flex-col justify-between">
                  <span className="text-[9px] sm:text-xs font-black text-[#005ea6] uppercase tracking-wider block mb-0.5 sm:mb-1 truncate">
                    ★ Net Investment
                  </span>
                  <div className="text-sm sm:text-3xl lg:text-4xl font-black text-[#005ea6]">
                    ₹{quote.net.toLocaleString("en-IN")}*
                  </div>
                  <span className="text-[7.5px] sm:text-[11px] text-blue-900 font-bold block mt-0.5 sm:mt-1 truncate">
                    Payable After Subsidy
                  </span>
                </div>
              </div>

              {/* Daily Output & Monthly Savings Pill - Always in 1 row side-by-side */}
              <div className="bg-amber-50/80 border border-amber-200 rounded-xl sm:rounded-2xl p-2.5 sm:p-4 mb-3 sm:mb-6 flex flex-row items-center justify-between gap-2 text-[10px] sm:text-sm">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-600 flex-shrink-0" />
                  <span className="text-gray-800 font-medium">
                    Daily Output:{" "}
                    <strong className="text-[#0c2340] font-black">{quote.units}</strong>
                  </span>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 flex-shrink-0" />
                  <span className="text-gray-800 font-medium">
                    Monthly Savings:{" "}
                    <strong className="text-emerald-700 font-black">{quote.monthlySavings}</strong>
                  </span>
                </div>
              </div>

              {/* Included Hardware: "What is Included" - 3 columns grid on mobile too */}
              <div>
                <div className="text-[10px] sm:text-xs font-black text-gray-700 uppercase tracking-wider mb-2 sm:mb-3">
                  Bill of Materials &amp; Hardware Standard Included:
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 sm:gap-3">
                  <div className="p-2 sm:p-3.5 rounded-lg sm:rounded-xl bg-slate-50 border border-gray-200 text-xs">
                    <span className="text-gray-400 block text-[9px] sm:text-[10.5px]">01. Solar Modules</span>
                    <strong className="text-[#0c2340] block mt-0.5 text-[10px] sm:text-xs truncate">{quote.panelCount}</strong>
                    <span className="text-emerald-700 font-bold text-[9px] sm:text-[10.5px]">25-Yr Performance Warranty</span>
                  </div>

                  <div className="p-2 sm:p-3.5 rounded-lg sm:rounded-xl bg-slate-50 border border-gray-200 text-xs">
                    <span className="text-gray-400 block text-[9px] sm:text-[10.5px]">02. Inverter / Drive</span>
                    <strong className="text-[#0c2340] block mt-0.5 text-[10px] sm:text-xs truncate">{quote.inverter}</strong>
                    <span className="text-emerald-700 font-bold text-[9px] sm:text-[10.5px]">5-Yr Replacement Warranty</span>
                  </div>

                  <div className="p-2 sm:p-3.5 rounded-lg sm:rounded-xl bg-slate-50 border border-gray-200 text-xs">
                    <span className="text-gray-400 block text-[9px] sm:text-[10.5px]">03. Battery Bank</span>
                    <strong className="text-[#0c2340] block mt-0.5 text-[10px] sm:text-xs truncate">{quote.battery}</strong>
                    <span className="text-emerald-700 font-bold text-[9px] sm:text-[10.5px]">
                      {qType === "offgrid" || qType === "hybrid" ? "5-Yr Warranty" : "Grid Synchronized"}
                    </span>
                  </div>

                  <div className="p-2 sm:p-3.5 rounded-lg sm:rounded-xl bg-slate-50 border border-gray-200 text-xs">
                    <span className="text-gray-400 block text-[9px] sm:text-[10.5px]">04. Structure</span>
                    <strong className="text-[#0c2340] block mt-0.5 text-[10px] sm:text-xs truncate">Heavy Hot-Dip GI</strong>
                    <span className="text-emerald-700 font-bold text-[9px] sm:text-[10.5px]">150 km/h Wind Tested</span>
                  </div>

                  <div className="p-2 sm:p-3.5 rounded-lg sm:rounded-xl bg-slate-50 border border-gray-200 text-xs">
                    <span className="text-gray-400 block text-[9px] sm:text-[10.5px]">05. Protection</span>
                    <strong className="text-[#0c2340] block mt-0.5 text-[10px] sm:text-xs truncate">ACDB, DCDB &amp; LA</strong>
                    <span className="text-emerald-700 font-bold text-[9px] sm:text-[10.5px]">Dual Surge Protection</span>
                  </div>

                  <div className="p-2 sm:p-3.5 rounded-lg sm:rounded-xl bg-slate-50 border border-gray-200 text-xs">
                    <span className="text-gray-400 block text-[9px] sm:text-[10.5px]">06. DISCOM Liaison</span>
                    <strong className="text-[#0c2340] block mt-0.5 text-[10px] sm:text-xs truncate">Net-Meter &amp; Subsidy</strong>
                    <span className="text-emerald-700 font-bold text-[9px] sm:text-[10.5px]">Turnkey Paperwork</span>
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
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-400" />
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
                  onClick={openSurveyModal}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl sm:rounded-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-[11px] sm:text-sm shadow-lg transition-all cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book Free Rooftop Site Survey</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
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
              className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-black text-xs sm:text-sm transition-all duration-200 shadow-sm cursor-pointer ${activeType === "ongrid"
                ? "bg-[#005ea6] text-white shadow-md shadow-blue-500/25 scale-[1.02]"
                : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200"
                }`}
            >
              <Zap
                className={`w-4 h-4 ${activeType === "ongrid" ? "text-amber-300" : "text-[#005ea6]"}`}
              />
              <span>On-Grid (PM Surya Ghar Subsidy)</span>
            </button>

            <button
              onClick={() => setActiveType("offgrid")}
              className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-black text-xs sm:text-sm transition-all duration-200 shadow-sm cursor-pointer ${activeType === "offgrid"
                ? "bg-[#005ea6] text-white shadow-md shadow-blue-500/25 scale-[1.02]"
                : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200"
                }`}
            >
              <BatteryCharging
                className={`w-4 h-4 ${activeType === "offgrid" ? "text-amber-300" : "text-[#005ea6]"}`}
              />
              <span>Off-Grid (Battery Storage)</span>
            </button>

            <button
              onClick={() => setActiveType("hybrid")}
              className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-black text-xs sm:text-sm transition-all duration-200 shadow-sm cursor-pointer ${activeType === "hybrid"
                ? "bg-[#005ea6] text-white shadow-md shadow-blue-500/25 scale-[1.02]"
                : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200"
                }`}
            >
              <Cpu
                className={`w-4 h-4 ${activeType === "hybrid" ? "text-amber-300" : "text-[#005ea6]"}`}
              />
              <span>Hybrid Solar (Grid + Battery)</span>
            </button>

            <button
              onClick={() => setActiveType("chakki")}
              className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-black text-xs sm:text-sm transition-all duration-200 shadow-sm cursor-pointer ${activeType === "chakki"
                ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/25 scale-[1.02]"
                : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200"
                }`}
            >
              <Wheat
                className={`w-4 h-4 ${activeType === "chakki" ? "text-white" : "text-orange-500"}`}
              />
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
                    Get ₹1,08,000 Direct Govt Subsidy on On-Grid Rooftop!
                  </h3>
                  <p className="text-xs sm:text-sm text-blue-100 font-medium leading-relaxed mb-4">
                    On-Grid systems connect with DISCOM net-metering to export excess energy back to the
                    grid. Includes DCR Tier-1 Solar Panels + High-efficiency GTI (Grid Tie Inverter) +
                    Hot-Dip GI Mounting Structure + Full Liaison.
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
                      Generates 12–15 Units/Day. Perfect for 2–3 BHK homes running lights, fans, fridge
                      &amp; 1.5 Ton AC.
                    </p>

                    {/* Brand Pricing Breakdown */}
                    <div className="bg-slate-50 rounded-2xl p-4 space-y-2.5 mb-6 border border-gray-100">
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
                      <div className="flex items-center justify-between text-sm py-1 border-b border-gray-200/60">
                        <span className="font-extrabold text-[#0c2340]">TATA Power Solar</span>
                        <span className="font-black text-gray-800">₹1,85,000</span>
                      </div>
                      <div className="flex items-center justify-between text-sm py-1 border-b border-gray-200/60">
                        <span className="font-extrabold text-[#0c2340]">Waaree Energies</span>
                        <span className="font-black text-gray-800">₹1,85,000</span>
                      </div>
                      <div className="flex items-center justify-between text-sm py-1 border-b border-gray-200/60">
                        <span className="font-extrabold text-[#0c2340]">Adani Solar</span>
                        <span className="font-black text-gray-800">₹1,85,000</span>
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
                        <span>DCR Mono PERC / TopCon Half-Cut Solar Panels (3,300W Peak)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                        <span>High Efficiency Grid-Tie Inverter (GTI)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                        <span>Hot-Dip Galvanized Iron (GI) Structure (150 km/h wind rated)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                        <span>ACDB, DCDB, Chemical Earthing, LA &amp; Solar Cable</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                        <span>Complete UPCL / DISCOM Net-Metering Liaison &amp; Subsidy Inspection</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setQType("ongrid");
                      setQCapacity("3kw");
                      document.getElementById("quotation-generator")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="w-full text-center py-3.5 px-4 rounded-xl bg-[#005ea6] hover:bg-[#004a85] text-white font-extrabold text-xs sm:text-sm shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>Configure &amp; Generate 3 kW Quotation</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* 5 kW On-Grid */}
                <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-gray-200 hover:border-[#005ea6]/40 shadow-lg hover:shadow-2xl transition-all relative flex flex-col justify-between">
                  <div className="absolute top-5 right-5 bg-orange-50 text-orange-600 font-extrabold text-xs px-3 py-1 rounded-full border border-orange-200">
                    HIGH SAVINGS
                  </div>
                  <div>
                    <div className="text-xs font-black text-[#005ea6] uppercase tracking-widest mb-1">
                      LARGE HOMES &amp; VILLAS
                    </div>
                    <h4 className="text-2xl sm:text-3xl font-black text-[#0c2340] mb-2">
                      5 kW On-Grid System
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-500 mb-6">
                      Generates 20–25 Units/Day. Perfect for 3–5 BHK homes running 2-3 ACs, submersible pump
                      &amp; all kitchen appliances.
                    </p>

                    {/* Brand Pricing Breakdown */}
                    <div className="bg-slate-50 rounded-2xl p-4 space-y-2.5 mb-6 border border-gray-100">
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
                      <div className="flex items-center justify-between text-sm py-1 border-b border-gray-200/60">
                        <span className="font-extrabold text-[#0c2340]">TATA Power Solar</span>
                        <span className="font-black text-gray-800">₹3,10,000</span>
                      </div>
                      <div className="flex items-center justify-between text-sm py-1 border-b border-gray-200/60">
                        <span className="font-extrabold text-[#0c2340]">Waaree Energies</span>
                        <span className="font-black text-gray-800">₹3,10,000</span>
                      </div>
                      <div className="flex items-center justify-between text-sm py-1 border-b border-gray-200/60">
                        <span className="font-extrabold text-[#0c2340]">Adani Solar</span>
                        <span className="font-black text-gray-800">₹3,10,000</span>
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
                        <span>DCR Mono PERC / TopCon Half-Cut Solar Panels (5,500W Peak)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                        <span>5 kW Single-Phase / Three-Phase Grid-Tie Inverter (GTI)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                        <span>Hot-Dip Galvanized Iron (GI) Structure (150 km/h wind rated)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                        <span>ACDB, DCDB, Chemical Earthing, LA &amp; Solar Cable</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                        <span>Complete UPCL / DISCOM Net-Metering Liaison &amp; Subsidy Inspection</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setQType("ongrid");
                      setQCapacity("5kw");
                      document.getElementById("quotation-generator")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="w-full text-center py-3.5 px-4 rounded-xl bg-[#0c2340] hover:bg-black text-white font-extrabold text-xs sm:text-sm shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>Configure &amp; Generate 5 kW Quotation</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* -------------------------------------------------------------
              TAB 2: OFF-GRID SOLAR (WITH 150AH BATTERIES)
              ------------------------------------------------------------- */}
          {activeType === "offgrid" && (
            <div className="space-y-8 animate-fadeIn">
              <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
                <div className="max-w-3xl">
                  <div className="inline-flex items-center gap-2 bg-indigo-500 text-white px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider mb-3">
                    <BatteryCharging className="w-4 h-4" />
                    <span>24x7 Uninterrupted Independence</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
                    Complete Independence from Power Outages &amp; Grid Cuts
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-300 font-medium leading-relaxed mb-4">
                    Off-Grid systems generate solar power, run your appliances during the daytime, and store
                    excess energy in 150Ah solar batteries for round-the-clock power. Includes Solar
                    Panels + Structure + Pure Sine Wave Inverter + 150Ah Battery Bank.
                  </p>
                </div>
              </div>

              {/* Matrix Table */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-xl overflow-x-auto">
                <div className="mb-4">
                  <h4 className="text-lg font-black text-[#0c2340]">Off-Grid Project Price Matrix</h4>
                  <p className="text-xs text-gray-500">
                    Includes Solar Panels + Heavy GI Structure + Inverter + 150Ah Solar Batteries
                  </p>
                </div>

                <table className="w-full text-left border-collapse min-w-[700px]">
                  <thead>
                    <tr className="border-b-2 border-gray-200 bg-slate-50 text-gray-600 text-xs font-black uppercase">
                      <th className="py-3 px-4">S.No</th>
                      <th className="py-3 px-4">Project Capacity</th>
                      <th className="py-3 px-4">Amric Solar</th>
                      <th className="py-3 px-4">Luminous</th>
                      <th className="py-3 px-4">UTL / Fujiyama</th>
                      <th className="py-3 px-4">TATA / Waaree / Adani</th>
                      <th className="py-3 px-4 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm font-semibold text-gray-700">
                    <tr className="hover:bg-blue-50/40 transition-colors">
                      <td className="py-4 px-4 font-black">1.</td>
                      <td className="py-4 px-4">
                        <strong className="text-[#0c2340] block">3 kW Off-Grid</strong>
                        <span className="text-xs text-gray-500 font-normal">
                          4x 150Ah Solar Batteries • 48V Bank
                        </span>
                      </td>
                      <td className="py-4 px-4 font-black text-[#005ea6]">₹1,50,000</td>
                      <td className="py-4 px-4 font-black text-gray-900">₹1,70,000</td>
                      <td className="py-4 px-4 font-black text-gray-900">₹1,60,000</td>
                      <td className="py-4 px-4 font-black text-gray-900">₹1,85,000</td>
                      <td className="py-4 px-4 text-center">
                        <button
                          onClick={() => {
                            setQType("offgrid");
                            setQCapacity("3kw");
                            document
                              .getElementById("quotation-generator")
                              ?.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="px-3 py-1.5 rounded-full bg-[#005ea6] text-white text-xs font-bold hover:bg-blue-700 transition-colors cursor-pointer"
                        >
                          Select
                        </button>
                      </td>
                    </tr>

                    <tr className="hover:bg-blue-50/40 transition-colors">
                      <td className="py-4 px-4 font-black">2.</td>
                      <td className="py-4 px-4">
                        <strong className="text-[#0c2340] block">5 kW Off-Grid</strong>
                        <span className="text-xs text-gray-500 font-normal">
                          8x 150Ah Solar Batteries • 96V Bank
                        </span>
                      </td>
                      <td className="py-4 px-4 font-black text-[#005ea6]">₹2,35,000</td>
                      <td className="py-4 px-4 font-black text-gray-900">₹2,70,000</td>
                      <td className="py-4 px-4 font-black text-gray-900">₹2,50,000</td>
                      <td className="py-4 px-4 font-black text-gray-900">₹2,80,000</td>
                      <td className="py-4 px-4 text-center">
                        <button
                          onClick={() => {
                            setQType("offgrid");
                            setQCapacity("5kw");
                            document
                              .getElementById("quotation-generator")
                              ?.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="px-3 py-1.5 rounded-full bg-[#005ea6] text-white text-xs font-bold hover:bg-blue-700 transition-colors cursor-pointer"
                        >
                          Select
                        </button>
                      </td>
                    </tr>

                    <tr className="hover:bg-blue-50/40 transition-colors">
                      <td className="py-4 px-4 font-black">3.</td>
                      <td className="py-4 px-4">
                        <strong className="text-[#0c2340] block">10 kW Commercial Bank</strong>
                        <span className="text-xs text-gray-500 font-normal">
                          16x 150Ah Tubular / Lithium Bank
                        </span>
                      </td>
                      <td className="py-4 px-4 font-black text-[#005ea6]" colSpan={4}>
                        Custom Quotation Based on Institutional Load (Starts at ₹5,20,000)
                      </td>
                      <td className="py-4 px-4 text-center">
                        <button
                          onClick={() => {
                            setQType("offgrid");
                            setQCapacity("10kw");
                            document
                              .getElementById("quotation-generator")
                              ?.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="px-3 py-1.5 rounded-full bg-[#005ea6] text-white text-xs font-bold hover:bg-blue-700 transition-colors cursor-pointer"
                        >
                          Select
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* -------------------------------------------------------------
              TAB 3: HYBRID SOLAR
              ------------------------------------------------------------- */}
          {activeType === "hybrid" && (
            <div className="space-y-8 animate-fadeIn">
              <div className="bg-gradient-to-r from-teal-900 via-teal-800 to-emerald-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
                <div className="max-w-3xl">
                  <div className="inline-flex items-center gap-2 bg-teal-400 text-teal-950 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider mb-3">
                    <Cpu className="w-4 h-4" />
                    <span>Best of Both Worlds</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
                    Smart Hybrid Solar: Grid Export + 24x7 Battery Backup
                  </h3>
                  <p className="text-xs sm:text-sm text-teal-100 font-medium leading-relaxed mb-4">
                    Hybrid systems feature an intelligent multi-mode inverter. When grid is active, it
                    runs loads and exports power. When grid fails, it instantly switches to battery storage
                    with zero power interruptions.
                  </p>
                </div>
              </div>

              {/* Hybrid Table */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-xl overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[700px]">
                  <thead>
                    <tr className="border-b-2 border-gray-200 bg-slate-50 text-gray-600 text-xs font-black uppercase">
                      <th className="py-3 px-4">S.No</th>
                      <th className="py-3 px-4">Project</th>
                      <th className="py-3 px-4">Amric Solar</th>
                      <th className="py-3 px-4">Luminous</th>
                      <th className="py-3 px-4">UTL</th>
                      <th className="py-3 px-4">Adani / TATA / Waaree</th>
                      <th className="py-3 px-4 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm font-semibold text-gray-700">
                    <tr className="hover:bg-blue-50/40 transition-colors">
                      <td className="py-4 px-4 font-black">1.</td>
                      <td className="py-4 px-4">
                        <strong className="text-[#0c2340] block">3 kW Hybrid</strong>
                        <span className="text-xs text-gray-500 font-normal">
                          Panels (DCR) + Hybrid Inverter + Battery + Structure
                        </span>
                      </td>
                      <td className="py-4 px-4 font-black text-[#005ea6]">₹2,05,000</td>
                      <td className="py-4 px-4 font-black text-gray-900">₹2,40,000</td>
                      <td className="py-4 px-4 font-black text-gray-900">₹2,20,000</td>
                      <td className="py-4 px-4 font-black text-gray-900">₹2,60,000</td>
                      <td className="py-4 px-4 text-center">
                        <button
                          onClick={() => {
                            setQType("hybrid");
                            setQCapacity("3kw");
                            document
                              .getElementById("quotation-generator")
                              ?.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="px-3 py-1.5 rounded-full bg-[#005ea6] text-white text-xs font-bold hover:bg-blue-700 transition-colors cursor-pointer"
                        >
                          Select
                        </button>
                      </td>
                    </tr>

                    <tr className="hover:bg-blue-50/40 transition-colors">
                      <td className="py-4 px-4 font-black">2.</td>
                      <td className="py-4 px-4">
                        <strong className="text-[#0c2340] block">5 kW Hybrid</strong>
                        <span className="text-xs text-gray-500 font-normal">
                          High Capacity Hybrid Inverter &amp; Heavy Battery Bank
                        </span>
                      </td>
                      <td className="py-4 px-4 font-black text-[#005ea6]">₹2,95,000</td>
                      <td className="py-4 px-4 font-black text-gray-900">₹3,28,000</td>
                      <td className="py-4 px-4 font-black text-gray-900">₹3,20,000</td>
                      <td className="py-4 px-4 font-black text-gray-900">₹3,50,000</td>
                      <td className="py-4 px-4 text-center">
                        <button
                          onClick={() => {
                            setQType("hybrid");
                            setQCapacity("5kw");
                            document
                              .getElementById("quotation-generator")
                              ?.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="px-3 py-1.5 rounded-full bg-[#005ea6] text-white text-xs font-bold hover:bg-blue-700 transition-colors cursor-pointer"
                        >
                          Select
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* -------------------------------------------------------------
              TAB 4: SOLAR ATTA CHAKKI
              ------------------------------------------------------------- */}
          {activeType === "chakki" && (
            <div className="space-y-8 animate-fadeIn">
              <div className="bg-gradient-to-r from-amber-700 via-orange-600 to-amber-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
                <div className="max-w-3xl">
                  <div className="inline-flex items-center gap-2 bg-amber-300 text-gray-950 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider mb-3">
                    <Wheat className="w-4 h-4" />
                    <span>Commercial Agro Energy</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
                    Commercial Solar Atta Chakki (Flour Mill &amp; Expeller)
                  </h3>
                  <p className="text-xs sm:text-sm text-amber-100 font-medium leading-relaxed mb-4">
                    Cut your commercial diesel and high electricity bills to ZERO! Direct Solar Panel to
                    Heavy Duty Nextbrio VFD Drive that powers 3-phase commercial motors with maximum torque.
                  </p>
                </div>
              </div>

              {/* Table */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-xl overflow-x-auto">
                <div className="mb-4">
                  <h4 className="text-lg font-black text-[#0c2340]">Solar Atta Chakki Price List</h4>
                  <p className="text-xs text-gray-500">
                    Includes Solar Panels + Heavy-Duty Inverter + Nextbrio VFD Drive + Industrial Structure
                  </p>
                </div>

                <table className="w-full text-left border-collapse min-w-[650px]">
                  <thead>
                    <tr className="border-b-2 border-gray-200 bg-slate-50 text-gray-600 text-xs font-black uppercase">
                      <th className="py-3 px-4">S.No</th>
                      <th className="py-3 px-4">Project Capacity</th>
                      <th className="py-3 px-4">Amric Solar</th>
                      <th className="py-3 px-4">UTL / Fujiyama</th>
                      <th className="py-3 px-4">Luminous</th>
                      <th className="py-3 px-4 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm font-semibold text-gray-700">
                    <tr className="hover:bg-orange-50/40 transition-colors">
                      <td className="py-4 px-4 font-black">1.</td>
                      <td className="py-4 px-4">
                        <strong className="text-[#0c2340] block">7.5 kW System</strong>
                        <span className="text-xs text-gray-500 font-normal">
                          Suitable for 5 HP to 7.5 HP Motor
                        </span>
                      </td>
                      <td className="py-4 px-4 font-black text-orange-600">₹2,35,000</td>
                      <td className="py-4 px-4 font-black text-gray-900">₹2,50,000</td>
                      <td className="py-4 px-4 font-black text-gray-900">₹2,70,000</td>
                      <td className="py-4 px-4 text-center">
                        <button
                          onClick={() => {
                            setQType("chakki");
                            setQCapacity("7.5kw");
                            document
                              .getElementById("quotation-generator")
                              ?.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="px-3 py-1.5 rounded-full bg-orange-600 text-white text-xs font-bold hover:bg-orange-700 transition-colors cursor-pointer"
                        >
                          Select
                        </button>
                      </td>
                    </tr>

                    <tr className="hover:bg-orange-50/40 transition-colors">
                      <td className="py-4 px-4 font-black">2.</td>
                      <td className="py-4 px-4">
                        <strong className="text-[#0c2340] block">10 kW System</strong>
                        <span className="text-xs text-gray-500 font-normal">
                          Suitable for 10 HP Commercial Atta Chakki
                        </span>
                      </td>
                      <td className="py-4 px-4 font-black text-orange-600">₹3,40,000</td>
                      <td className="py-4 px-4 font-black text-gray-900">₹3,60,000</td>
                      <td className="py-4 px-4 font-black text-gray-900">₹3,75,000</td>
                      <td className="py-4 px-4 text-center">
                        <button
                          onClick={() => {
                            setQType("chakki");
                            setQCapacity("10kw");
                            document
                              .getElementById("quotation-generator")
                              ?.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="px-3 py-1.5 rounded-full bg-orange-600 text-white text-xs font-bold hover:bg-orange-700 transition-colors cursor-pointer"
                        >
                          Select
                        </button>
                      </td>
                    </tr>

                    <tr className="hover:bg-orange-50/40 transition-colors">
                      <td className="py-4 px-4 font-black">3.</td>
                      <td className="py-4 px-4">
                        <strong className="text-[#0c2340] block">15 kW Industrial</strong>
                        <span className="text-xs text-gray-500 font-normal">
                          Suitable for 15 HP Heavy Mill + Mustard Oil Expeller
                        </span>
                      </td>
                      <td className="py-4 px-4 font-black text-orange-600">₹4,75,000</td>
                      <td className="py-4 px-4 font-black text-gray-900">₹5,00,000</td>
                      <td className="py-4 px-4 font-black text-gray-900">₹5,20,000</td>
                      <td className="py-4 px-4 text-center">
                        <button
                          onClick={() => {
                            setQType("chakki");
                            setQCapacity("15kw");
                            document
                              .getElementById("quotation-generator")
                              ?.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="px-3 py-1.5 rounded-full bg-orange-600 text-white text-xs font-bold hover:bg-orange-700 transition-colors cursor-pointer"
                        >
                          Select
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
                  Thank you! Your rooftop feasibility survey request for <strong>{quote.title}</strong> has been
                  forwarded to our technical team on WhatsApp (+91 9936992282).
                </p>
                <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 text-xs text-left mb-6">
                  <div className="font-bold text-[#0c2340] mb-1">Direct Support Helpline:</div>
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
                      `*ROOFTOP SOLAR SURVEY CONFIRMATION*\n` +
                      `Customer: ${surveyName}\n` +
                      `Mobile: ${surveyPhone}\n` +
                      `Address: ${surveyAddress}\n` +
                      `System: ${quote.title} (${getBrandDisplayName(qBrand)})`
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
                    Schedule Free Rooftop Solar Survey
                  </h3>
                  <p className="text-xs text-gray-500 font-medium mt-1">
                    Selected Setup: <strong>{quote.title}</strong> ({getBrandDisplayName(qBrand)})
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
                      Confirm Free Site Survey Request &amp; Send on WhatsApp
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
    </>
  );
}