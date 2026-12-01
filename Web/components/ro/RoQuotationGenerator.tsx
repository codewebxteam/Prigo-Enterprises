"use client";

import React, { useState, useEffect } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { addCrmLead, registerCustomerFromFrontend } from "@/lib/adminStore";
import {
  addToQuotationBag,
  openCombinedQuotationDrawer,
} from "@/lib/quotationBagStore";
import {
  Droplets,
  Building2,
  Shield,
  Snowflake,
  CreditCard,
  Factory,
  Package,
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
} from "lucide-react";

// The 7 official categories from the company catalog sheet
type RoCategory =
  | "domestic"
  | "frp"
  | "chiller"
  | "ss"
  | "atm"
  | "bottling"
  | "pouch";

export default function RoQuotationGenerator() {
  // Category & Model state matching handwritten sheet exactly
  const [qCategory, setQCategory] = useState<RoCategory>("domestic");
  const [qModel, setQModel] = useState<string>("aqua_fresh");
  const [qCompany, setQCompany] = useState<string>("Speed");

  // Customer Details (Strictly Mandatory for Download)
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

  const triggerDirectRoSurvey = (
    name: string,
    phone: string,
    address: string
  ) => {
    addCrmLead({
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      vertical: "RO & Water",
      interestedProduct: quote.title,
      estimatedValue: quote.gross,
      source: "Site Survey",
      stage: "Survey Scheduled",
      assignedTo: "Prakash Gupta",
      followUpDate: new Date().toISOString().split("T")[0],
      notes: `Ref: ${quoteId} | Category: ${quote.categoryLabel}`,
    });
    registerCustomerFromFrontend({
      name,
      phone,
      address,
      vertical: "RO & Water",
      registeredProduct: quote.title,
      quotationRef: quoteId,
      totalAmount: quote.gross,
      notes: "Registered via RO Site Survey booking.",
    });
    const text = encodeURIComponent(
      `*FREE RO & WATER TREATMENT MACHINERY SURVEY BOOKING*\n` +
      `*Company:* MK JANTABAZAR EQUIPMENT PVT.LTD\n` +
      `*Quotation Ref:* ${quoteId}\n` +
      `-----------------------------------------\n` +
      `*CUSTOMER DETAILS:*\n` +
      `• *Full Name:* ${name.trim()}\n` +
      `• *Mobile / WhatsApp:* ${phone.trim()}\n` +
      `• *Installation Address:* ${address.trim()}\n` +
      `-----------------------------------------\n` +
      `*SELECTED MACHINERY:*\n` +
      `• *Equipment:* ${quote.title}\n` +
      `• *Category:* ${quote.categoryLabel}\n` +
      `• *Capacity / Output:* ${quote.capacityOutput}\n` +
      `• *Catalog Price:* Rs. ${quote.gross.toLocaleString("en-IN")}/-\n` +
      `-----------------------------------------\n` +
      `Please assign a water treatment engineer to conduct our site inspection and testing.`
    );
    if (typeof window !== "undefined") {
      window.open(`https://wa.me/919936992282?text=${text}`, "_blank");
    }
  };

  const openSurveyModal = () => {
    // If the customer has already filled customer details, send directly to WhatsApp without popup!
    if (customerName.trim() && customerPhone.trim() && customerCity.trim()) {
      triggerDirectRoSurvey(customerName, customerPhone, customerCity);
      return;
    }
    setSurveyName(customerName);
    setSurveyPhone(customerPhone);
    setSurveyAddress(customerCity);
    setSurveySubmitted(false);
    setSurveyModalOpen(true);
  };

  const handleSurveySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSurveySubmitted(true);
    if (!customerName) setCustomerName(surveyName);
    if (!customerPhone) setCustomerPhone(surveyPhone);
    if (!customerCity) setCustomerCity(surveyAddress);
    triggerDirectRoSurvey(surveyName, surveyPhone, surveyAddress);
  };

  // PDF Generation State
  const [isGeneratingPdf, setIsGeneratingPdf] = useState<boolean>(false);
  const [addedToBundle, setAddedToBundle] = useState<boolean>(false);

  const handleAddRoToBundle = () => {
    addToQuotationBag({
      id: `ro-${qCategory}-${qModel}-${qCompany}`,
      vertical: "RO & Water",
      title: quote.title,
      subtitle: quote.categoryLabel,
      spec: quote.capacityOutput,
      unitPrice: quote.gross,
      subsidy: 0,
    });
    setAddedToBundle(true);
    setTimeout(() => setAddedToBundle(false), 2500);
    openCombinedQuotationDrawer();
  };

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

  // Category change handler with exact defaults
  const handleCategoryChange = (cat: RoCategory) => {
    setQCategory(cat);
    if (cat === "domestic") {
      setQModel("aqua_fresh");
    } else if (cat === "frp") {
      setQModel("500lph_frp");
    } else if (cat === "chiller") {
      setQModel("chiller_1_5");
      setQCompany("Speed");
    } else if (cat === "ss") {
      setQModel("500lph_ss");
    } else if (cat === "atm") {
      setQModel("atm_coin");
    } else if (cat === "bottling") {
      setQModel("bottle_18");
      setQCompany("Crown");
    } else if (cat === "pouch") {
      setQModel("pouch_machine");
      setQCompany("Crown");
    }
  };

  // Company Brand options from handwritten note
  const chillerCompanies = ["Speed", "Lancer", "Spoda", "Spitzer", "Commander"];
  const packagingCompanies = ["Crown", "Chaitra"];

  // Exact catalog pricing & specs strictly from handwritten sheet
  const getQuoteDetails = () => {
    let title = "";
    let gross = 0;
    let capacityOutput = "";
    let categoryLabel = "";
    let item1Name = "";
    let item1Spec = "";
    let item2Name = "";
    let item2Spec = "";
    let item3Name = "";
    let item3Spec = "";
    let item4Name = "";
    let item4Spec = "";
    let item5Name = "";
    let item5Spec = "";
    let item6Name = "";
    let item6Spec = "";

    // 1. Domestic RO (12 to 15 LPH)
    if (qCategory === "domestic") {
      categoryLabel = "Domestic RO (12 to 15 LPH)";
      capacityOutput = "12 to 15 Litres / Hour";
      item1Name = "RO Purification Core";
      item1Spec = "High Rejection 75/100 GPD Thin Film Composite Membrane";
      item2Name = "Booster Pump";
      item2Spec = "Heavy-Duty 100 GPD Pure Copper Domestic Pump";
      item3Name = "Pre-Filtration Tier";
      item3Spec = "Spun Sediment + High Grade Granular Activated Carbon";
      item4Name = "Post Treatment";
      item4Spec = "Mineralizer / Copper & Alkaline Infusion Cartridge";
      item5Name = "Cabinet & Storage Tank";
      item5Spec = "10–12 Litre Food-Grade Anti-Bacterial ABS Body";
      item6Name = "Electricals & Sensor";
      item6Spec = "SMPS Power Adapter with Auto Cut-Off Float Valve";

      if (qModel === "aqua_fresh") {
        title = "Aqua Fresh Domestic RO (12 to 15 LPH)";
        gross = 5000;
      } else if (qModel === "aqua_swift") {
        title = "Aqua X Swift Domestic RO (12 to 15 LPH)";
        gross = 5000;
      } else if (qModel === "nexus") {
        title = "Nexus Domestic RO (12 to 15 LPH)";
        gross = 6000;
      } else {
        title = "Piopure Domestic RO (12 to 15 LPH)";
        gross = 6500;
      }
    }
    // 2. FRP RO Plant (25 LPH to 2000 LPH)
    else if (qCategory === "frp") {
      categoryLabel = "FRP RO Plant";
      item1Name = "High-Pressure Pump";
      item1Spec = "Vertical Multistage High-Pressure Industrial Pump";
      item2Name = "RO Membrane Core";
      item2Spec = "Dow Filmtec / Toray High Salt Rejection TFC Membranes";
      item3Name = "Pre-Treatment Dual Columns";
      item3Spec = "Dual FRP Pressure Vessels with Sand & Activated Carbon Media";
      item4Name = "Structural Skid";
      item4Spec = "Heavy-Duty Corrosion-Resistant Powder Coated MS Skid";
      item5Name = "Dosing & Pre-Filter";
      item5Spec = "Automatic Chemical Antiscalant Dosing & 5-Micron Spun Housing";
      item6Name = "Control Panel";
      item6Spec = "Automatic RO Control Panel with Low & High Pressure Switches";

      if (qModel === "25lph_frp") {
        title = "25 LPH FRP Plant";
        gross = 15000;
        capacityOutput = "25 Litres / Hour";
      } else if (qModel === "50lph_frp") {
        title = "50 LPH FRP RO Plant";
        gross = 30000;
        capacityOutput = "50 Litres / Hour";
      } else if (qModel === "100lph_frp") {
        title = "100 LPH FRP RO Plant";
        gross = 45000;
        capacityOutput = "100 Litres / Hour";
      } else if (qModel === "250lph_frp") {
        title = "250 LPH FRP RO Plant";
        gross = 65000;
        capacityOutput = "250 Litres / Hour";
      } else if (qModel === "500lph_frp") {
        title = "500 LPH FRP RO Plant";
        gross = 75000;
        capacityOutput = "500 Litres / Hour";
      } else if (qModel === "1000lph_frp") {
        title = "1000 LPH FRP RO Plant";
        gross = 105000;
        capacityOutput = "1,000 Litres / Hour";
      } else if (qModel === "1500lph_frp") {
        title = "1500 LPH FRP RO Plant";
        gross = 145000;
        capacityOutput = "1,500 Litres / Hour";
      } else {
        title = "2000 LPH FRP RO Plant";
        gross = 195000;
        capacityOutput = "2,000 Litres / Hour";
      }
    }
    // 3. AC Chiller (1.5 Ton & 2 Ton)
    else if (qCategory === "chiller") {
      categoryLabel = `AC Chiller (${qCompany})`;
      item1Name = "Refrigeration Compressor";
      item1Spec = `Heavy-Duty Rotary Compressor by ${qCompany}`;
      item2Name = "Cooling Tank";
      item2Spec = "Food-Grade Stainless Steel 304 Insulated Cooling Chamber";
      item3Name = "Cooling Coils";
      item3Spec = "High Heat Exchange Pure Copper Submerged Cooling Coils";
      item4Name = "Cabinet Structure";
      item4Spec = "Corrosion-Proof Heavy-Duty Industrial Powder-Coated Body";
      item5Name = "Circulation Pump";
      item5Spec = "High Flow Continuous Water Circulation Booster Pump";
      item6Name = "Thermostat & Safety";
      item6Spec = "Digital Temperature Controller (10°C to 15°C) & Overload Trip";

      if (qModel === "chiller_1_5") {
        title = `AC Chiller (1.5 Ton) - ${qCompany}`;
        gross = 42000;
        capacityOutput = "150 to 200 Litres / Hour Rapid Cooling";
      } else {
        title = `AC Chiller (2 Ton) - ${qCompany}`;
        gross = 45000;
        capacityOutput = "250 to 350 Litres / Hour Heavy-Duty Cooling";
      }
    }
    // 4. SS RO Plant (Stainless Steel)
    else if (qCategory === "ss") {
      categoryLabel = "Stainless Steel (SS) RO Plant";
      item1Name = "High-Pressure Pump";
      item1Spec = "Sanitary Stainless Steel 304 Multistage High-Pressure Pump";
      item2Name = "RO Membranes & Housing";
      item2Spec = "Industrial Grade TFC RO Membranes with Stainless Steel Tubes";
      item3Name = "Pre-Treatment Dual Vessels";
      item3Spec = "Dual SS 304 Sanitary Vessels (Quartz Sand & Activated Carbon)";
      item4Name = "Skid & High-Pressure Piping";
      item4Spec = "All-SS 304 Food & Pharma Grade Structural Framework & Plumbing";
      item5Name = "Dosing & Cartridge Filter";
      item5Spec = "SS 304 Micron Cartridge Housing & Antiscalant Chemical Dosing";
      item6Name = "Automated Control Panel";
      item6Spec = "Fully Automatic Panel with Digital Rotameters & Pressure Gauges";

      if (qModel === "500lph_ss") {
        title = "500 LPH SS RO Plant";
        gross = 145000;
        capacityOutput = "500 Litres / Hour (Food & Pharma Grade)";
      } else if (qModel === "1000lph_ss") {
        title = "1000 LPH Stainless Steel RO Plant";
        gross = 175000;
        capacityOutput = "1,000 Litres / Hour (Sanitary Industrial Output)";
      } else {
        title = "2000 LPH Stainless Steel RO Plant";
        gross = 265000;
        capacityOutput = "2,000 Litres / Hour (High-Capacity SS Facility)";
      }
    }
    // 5. ATM
    else if (qCategory === "atm") {
      categoryLabel = "Water ATM";
      item1Name = "Dispensing Housing";
      item1Spec = "Weatherproof Heavy Stainless Steel 304 Locking Kiosk";
      item2Name = "Dispensing Solenoid Valve";
      item2Spec = "High-Precision 12V/24V Food Grade Water Solenoid Valve";
      item3Name = "Flow Measurement";
      item3Spec = "Digital Pulse Hall-Effect Calibrated Water Flow Meter";
      item4Name = "Audio & Visual Interface";
      item4Spec = "Multi-Language Voice Prompt System & 16x2 Backlit LCD Screen";
      item5Name = "Storage Interface";
      item5Spec = "Direct RO Plant Integration Inlet with Low Level Float Sensor";

      if (qModel === "atm_coin") {
        title = "ATM Coin Reader only";
        gross = 18500;
        capacityOutput = "Automated Coin Operated Pure Water Dispensing";
        item6Name = "Payment Mechanism";
        item6Spec = "Anti-Tamper Coin Acceptor (Accepts Rs. 1, 2, 5, 10 & Tokens)";
      } else {
        title = "ATM Coin + QR Reader";
        gross = 25500;
        capacityOutput = "Dual Payment (Coin + Dynamic UPI QR) Dispensing";
        item6Name = "Payment Mechanism";
        item6Spec = "Dual Interface: Coin Acceptor + Dynamic Dynamic UPI QR Screen";
      }
    }
    // 6. Bottle Filling & Capping Machine
    else if (qCategory === "bottling") {
      categoryLabel = `Bottle Filling & Capping Machine (${qCompany})`;
      item1Name = "RFC Monoblock Assembly";
      item1Spec = `Monoblock Rotary/Linear Rinsing, Filling & Capping by ${qCompany}`;
      item2Name = "Filling Valves";
      item2Spec = "SS 304 Sanitary Volumetric Zero-Drip Diving Liquid Nozzles";
      item3Name = "Cap Feeding & Sealing";
      item3Spec = "Vibratory Cap Elevator & Torque Controlled Screw Capping Heads";
      item4Name = "Structural Framework";
      item4Spec = "Heavy Stainless Steel 304 Body Structure with Safety Enclosure";
      item5Name = "Conveyor System";
      item5Spec = "Motorized Slat Chain Conveyor with Guide Rails";
      item6Name = "Automation & Controls";
      item6Spec = "Touchscreen PLC Control System with Variable Speed Drive";

      if (qModel === "bottle_18") {
        title = `18 BPM Bottle Filling & Capping Machine - ${qCompany}`;
        gross = 180000;
        capacityOutput = "18 Bottles / Minute (~1,080 Bottles / Hour)";
      } else {
        title = `22 BPM Bottle Filling & Capping Machine - ${qCompany}`;
        gross = 235000;
        capacityOutput = "22 Bottles / Minute (~1,320 Bottles / Hour)";
      }
    }
    // 7. Pouch Packing Machine
    else {
      categoryLabel = `Pouch Packing Machine (${qCompany})`;
      title = `Pouch Packing Machine - ${qCompany}`;
      gross = 120000;
      capacityOutput = "2,000 to 2,500 Pouches / Hour (200ml to 250ml)";
      item1Name = "FFS Mechanism";
      item1Spec = `Form, Fill & Seal Continuous Motion Machine by ${qCompany}`;
      item2Name = "Film Feeding";
      item2Spec = "Motorized Roll Film Unwinding with Photocell Sensor";
      item3Name = "Film Sterilization";
      item3Spec = "Inbuilt Ultraviolet (UV) Tube for Packaging Film Disinfection";
      item4Name = "Dosing System";
      item4Spec = "Positive Displacement Adjustable Piston Injection Dosing";
      item5Name = "Sealing Jaws";
      item5Spec = "Pneumatic / Mechanical Vertical & Horizontal Heated Sealing";
      item6Name = "Structural Body";
      item6Spec = "Heavy Cast Iron / MS Frame with Stainless Steel Outer Cladding";
    }

    return {
      title,
      gross,
      capacityOutput,
      categoryLabel,
      item1Name,
      item1Spec,
      item2Name,
      item2Spec,
      item3Name,
      item3Spec,
      item4Name,
      item4Spec,
      item5Name,
      item5Spec,
      item6Name,
      item6Spec,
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
    // Strictly validate required fields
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
      doc.setTextColor(12, 35, 64);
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
      doc.text("OFFICIAL RO & WATER TREATMENT MACHINERY ESTIMATE", 18, 41);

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
      doc.text(`Selected Equipment: ${quote.title}`, 18, 60);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.5);
      doc.setTextColor(60, 60, 60);
      doc.text(
        `Category: ${quote.categoryLabel}   •   Production / Rating: ${quote.capacityOutput}`,
        18,
        65
      );

      // 5. Bill of Materials AutoTable
      autoTable(doc, {
        startY: 71,
        margin: { left: 14, right: 14 },
        head: [
          ["S.No", "Component Description & Technical Specifications", "Category / Standard", "Qty / Spec", "Warranty"],
        ],
        body: [
          ["1", `${quote.item1Name}\n${quote.item1Spec}`, "Standard OEM", "1 Unit", "1 Year"],
          ["2", `${quote.item2Name}\n${quote.item2Spec}`, "Standard OEM", "1 Unit", "1 Year"],
          ["3", `${quote.item3Name}\n${quote.item3Spec}`, "Standard OEM", "Complete Set", "1 Year"],
          ["4", `${quote.item4Name}\n${quote.item4Spec}`, "Certified Quality", "1 Assembly", "1 Year"],
          ["5", `${quote.item5Name}\n${quote.item5Spec}`, "Industrial Grade", "1 Set", "1 Year"],
          ["6", `${quote.item6Name}\n${quote.item6Spec}`, "Automatic Grade", "Turnkey", "1 Year"],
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

      // Column 1: Equipment Price
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.5);
      doc.setTextColor(100, 116, 139);
      doc.text("BASE EQUIPMENT PRICE", 18, cardY + 7);

      doc.setFontSize(13);
      doc.setTextColor(12, 35, 64);
      doc.text(`Rs. ${quote.gross.toLocaleString("en-IN")}`, 18, cardY + 14);

      doc.setFontSize(6.5);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(140, 150, 160);
      doc.text("Direct Manufacturer Authorized Pricing", 18, cardY + 19);

      // Column 2: Water Output Rating
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.5);
      doc.setTextColor(3, 105, 161);
      doc.text("CAPACITY / SPECIFICATION", 76, cardY + 7);

      doc.setFontSize(10.5);
      doc.setTextColor(2, 132, 199);
      doc.text(`${quote.capacityOutput.split("(")[0].trim()}`, 76, cardY + 14);

      doc.setFontSize(6.5);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(3, 105, 161);
      doc.text("Engineered for Reliable Daily Operation", 76, cardY + 19);

      // Column 3: Net Payable
      doc.setFillColor(238, 246, 255);
      doc.roundedRect(136, cardY + 2, 56, 27, 1.5, 1.5, "F");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.5);
      doc.setTextColor(0, 94, 166);
      doc.text("NET PAYABLE AMOUNT", 140, cardY + 8);

      doc.setFontSize(13.5);
      doc.text(`Rs. ${quote.gross.toLocaleString("en-IN")}*`, 140, cardY + 16);

      doc.setFontSize(6.5);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(30, 64, 175);
      doc.text("Taxes & Delivery Applicable as per terms", 140, cardY + 21);

      // Bottom note
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7);
      doc.setTextColor(15, 23, 42);
      doc.text(
        "Doorstep Delivery & Factory Technician Installation Support Available Across UP & Bihar",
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
        "1. 1-Year Comprehensive Warranty against manufacturing defects on all electrical pumps, compressors & components.",
        "2. Output water quality guaranteed in compliance with standards when operated per technical guidelines.",
        "3. Installation, plumbing assistance, and operator orientation handled by factory certified technicians.",
        "4. Payment terms: 50% advance along with order confirmation, 40% on dispatch, 10% post-commissioning.",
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

      // Register customer & CRM lead in frontend Admin Store
      registerCustomerFromFrontend({
        name: customerName,
        phone: customerPhone,
        address: customerCity,
        vertical: "RO & Water",
        registeredProduct: quote.title,
        quotationRef: quoteId,
        totalAmount: quote.gross,
        notes: "Downloaded official RO Quotation PDF.",
      });
      addCrmLead({
        name: customerName.trim(),
        phone: customerPhone.trim(),
        address: customerCity.trim(),
        vertical: "RO & Water",
        interestedProduct: quote.title,
        estimatedValue: quote.gross,
        source: "Quotation Download",
        stage: "Quotation Sent",
        assignedTo: "Prakash Gupta",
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
      const custGreeting = customerName.trim()
        ? `Dear ${customerName.trim()},\n\n`
        : "";

      const text = encodeURIComponent(
        `${custGreeting}*OFFICIAL RO & WATER TREATMENT MACHINERY QUOTATION*\n` +
        `*Company:* MK JANTABAZAR EQUIPMENT PVT.LTD\n` +
        `*Address:* House no 101, Deoria Road, Kasia, Kushinagar, UP - 274402\n` +
        `*Contact:* +91 9936992282, +91 9336313866\n` +
        `*GSTIN:* 09AAOCM2533M1ZZ | *PAN:* AAOCM2533M\n` +
        `*Quotation Ref:* ${quoteId}\n` +
        `-----------------------------------------\n` +
        `*Item Selected:* ${quote.title}\n` +
        `*Category:* ${quote.categoryLabel}\n` +
        `*Rating / Output:* ${quote.capacityOutput}\n` +
        `-----------------------------------------\n` +
        `*PRICE:* Rs. ${quote.gross.toLocaleString("en-IN")}/-\n` +
        `-----------------------------------------\n` +
        `*Doorstep Delivery & Certified Installation available across UP & Bihar.*\n` +
        `Reply to confirm order or schedule a free site & water quality survey.`
      );
      window.open(`https://wa.me/919936992282?text=${text}`, "_blank");
    }
  };

  return (
    <section
      className="relative w-full py-10 sm:py-16 bg-gradient-to-b from-blue-50/40 via-white to-blue-50/20"
      id="ro-quotation-generator"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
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
                Official pricing for Domestic RO, FRP Plants, AC Chillers, Stainless Steel RO, ATMs, and Packaging lines.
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
                onClick={openSurveyModal}
                className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-[11px] sm:text-xs shadow-md transition-colors cursor-pointer"
              >
                <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                <span>Book Free Water Survey</span>
              </button>

              <button
                onClick={handleAddRoToBundle}
                className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 rounded-full bg-[#005ea6] hover:bg-[#004880] text-white font-bold text-[11px] sm:text-xs shadow-md transition-colors cursor-pointer"
              >
                <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                <span>{addedToBundle ? "Added!" : "+ Combined Quote"}</span>
              </button>
            </div>
          </div>

          {/* STEP 1: Select Category - strictly the 7 categories from sheet */}
          <div className="pt-6 sm:pt-8 relative z-10">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs sm:text-sm font-extrabold text-[#0c2340] tracking-wide uppercase">
                1. Select Equipment Category
              </h4>
              <span className="text-[10px] sm:text-xs text-[#005ea6] font-bold">
                Official Catalog (26/11/26)
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-1.5 sm:gap-2.5 mb-6">
              {[
                {
                  id: "domestic",
                  label: "Domestic RO",
                  sub: "12 to 15 LPH",
                  icon: Droplets,
                },
                {
                  id: "frp",
                  label: "FRP RO Plant",
                  sub: "25–2000 LPH",
                  icon: Building2,
                },
                {
                  id: "chiller",
                  label: "AC Chiller",
                  sub: "1.5 & 2.0 Ton",
                  icon: Snowflake,
                },
                {
                  id: "ss",
                  label: "SS RO Plant",
                  sub: "Stainless Steel",
                  icon: Shield,
                },
                {
                  id: "atm",
                  label: "Water ATM",
                  sub: "Coin & QR Reader",
                  icon: CreditCard,
                },
                {
                  id: "bottling",
                  label: "Bottle Filling",
                  sub: "18 & 22 BPM RFC",
                  icon: Factory,
                },
                {
                  id: "pouch",
                  label: "Pouch Machine",
                  sub: "Packing Machine",
                  icon: Package,
                },
              ].map((cat) => {
                const Icon = cat.icon;
                const isSelected = qCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => handleCategoryChange(cat.id as RoCategory)}
                    className={`p-2 sm:p-3 rounded-xl sm:rounded-2xl border text-left transition-all cursor-pointer ${isSelected
                      ? "bg-blue-50 text-[#005ea6] border-[#005ea6] shadow-sm ring-1 sm:ring-2 ring-[#005ea6]/30"
                      : "bg-white text-gray-800 border-gray-200 hover:border-gray-300"
                      }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <Icon
                        className={`w-4 h-4 ${isSelected ? "text-[#005ea6]" : "text-gray-400"
                          }`}
                      />
                      {isSelected && (
                        <Check className="w-3.5 h-3.5 text-[#005ea6]" />
                      )}
                    </div>
                    <div className="font-extrabold text-[11px] sm:text-xs leading-tight truncate">
                      {cat.label}
                    </div>
                    <div className="hidden sm:block text-[10px] text-gray-500 font-medium mt-0.5 truncate">
                      {cat.sub}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* STEP 2: Select Specific Model / Capacity from handwritten note */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-xs sm:text-sm font-extrabold text-[#0c2340] tracking-wide uppercase">
                  2. Select Model / Capacity
                </h4>
                <span className="text-[10px] sm:text-xs text-emerald-700 font-bold">
                  {qCategory === "domestic" && "12 to 15 LPH Range"}
                  {qCategory === "frp" && "25 to 2000 LPH Range"}
                  {qCategory === "chiller" && "1.5 & 2.0 Ton Cooling"}
                  {qCategory === "ss" && "Food & Pharma Stainless Steel"}
                  {qCategory === "atm" && "Automated Water Dispensers"}
                  {qCategory === "bottling" && "High-Speed Bottling Lines"}
                  {qCategory === "pouch" && "FFS Pouch Packaging Line"}
                </span>
              </div>

              {/* Dynamic Buttons Based on Category */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
                {/* 1. Domestic RO Models */}
                {qCategory === "domestic" && (
                  <>
                    {[
                      { id: "aqua_fresh", label: "Aqua Fresh", price: "Rs. 5,000", sub: "12 to 15 LPH" },
                      { id: "aqua_swift", label: "Aqua X Swift", price: "Rs. 5,000", sub: "12 to 15 LPH" },
                      { id: "nexus", label: "Nexus", price: "Rs. 6,000", sub: "12 to 15 LPH" },
                      { id: "piopure", label: "Piopure", price: "Rs. 6,500", sub: "12 to 15 LPH" },
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setQModel(item.id)}
                        className={`p-2.5 sm:p-4 rounded-xl sm:rounded-2xl border text-left transition-all cursor-pointer relative ${qModel === item.id
                          ? "bg-blue-50 text-[#005ea6] border-[#005ea6] shadow-sm ring-1 sm:ring-2 ring-[#005ea6]/30 font-black"
                          : "bg-white text-gray-800 border-gray-200 hover:border-gray-300"
                          }`}
                      >
                        <div className="font-extrabold text-xs sm:text-sm leading-tight">
                          {item.label}
                        </div>
                        <div className="text-xs sm:text-base text-[#005ea6] font-black mt-1">
                          {item.price}
                        </div>
                        <div className="text-[10px] sm:text-xs text-gray-500 font-semibold mt-0.5">
                          {item.sub}
                        </div>
                      </button>
                    ))}
                  </>
                )}

                {/* 2. FRP RO Plant (all 8 capacities from note) */}
                {qCategory === "frp" && (
                  <>
                    {[
                      { id: "25lph_frp", label: "25 LPH FRP Plant", price: "Rs. 15,000" },
                      { id: "50lph_frp", label: "50 LPH FRP RO Plant", price: "Rs. 30,000" },
                      { id: "100lph_frp", label: "100 LPH FRP RO Plant", price: "Rs. 45,000" },
                      { id: "250lph_frp", label: "250 LPH FRP RO Plant", price: "Rs. 65,000" },
                      { id: "500lph_frp", label: "500 LPH FRP RO Plant", price: "Rs. 75,000", popular: true },
                      { id: "1000lph_frp", label: "1000 LPH FRP RO Plant", price: "Rs. 1,05,000" },
                      { id: "1500lph_frp", label: "1500 LPH FRP RO Plant", price: "Rs. 1,45,000" },
                      { id: "2000lph_frp", label: "2000 LPH FRP RO Plant", price: "Rs. 1,95,000" },
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setQModel(item.id)}
                        className={`p-2.5 sm:p-4 rounded-xl sm:rounded-2xl border text-left transition-all cursor-pointer relative ${qModel === item.id
                          ? "bg-blue-50 text-[#005ea6] border-[#005ea6] shadow-sm ring-1 sm:ring-2 ring-[#005ea6]/30 font-black"
                          : "bg-white text-gray-800 border-gray-200 hover:border-gray-300"
                          }`}
                      >
                        {item.popular && (
                          <span className="absolute top-2 right-2 text-[8px] sm:text-[9.5px] font-bold px-1.5 py-0.5 rounded-full bg-orange-100 text-orange-800 border border-orange-200">
                            POPULAR
                          </span>
                        )}
                        <div className="font-extrabold text-xs sm:text-sm leading-tight">
                          {item.label}
                        </div>
                        <div className="text-xs sm:text-base text-[#005ea6] font-black mt-1">
                          {item.price}
                        </div>
                      </button>
                    ))}
                  </>
                )}

                {/* 3. AC Chiller */}
                {qCategory === "chiller" && (
                  <>
                    {[
                      { id: "chiller_1_5", label: "AC Chiller (1.5 Ton)", price: "Rs. 42,000" },
                      { id: "chiller_2_0", label: "AC Chiller (2 Ton)", price: "Rs. 45,000", popular: true },
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setQModel(item.id)}
                        className={`p-2.5 sm:p-4 rounded-xl sm:rounded-2xl border text-left transition-all cursor-pointer relative ${qModel === item.id
                          ? "bg-blue-50 text-[#005ea6] border-[#005ea6] shadow-sm ring-1 sm:ring-2 ring-[#005ea6]/30 font-black"
                          : "bg-white text-gray-800 border-gray-200 hover:border-gray-300"
                          }`}
                      >
                        {item.popular && (
                          <span className="absolute top-2 right-2 text-[8px] sm:text-[9.5px] font-bold px-1.5 py-0.5 rounded-full bg-cyan-100 text-cyan-800 border border-cyan-200">
                            HEAVY DUTY
                          </span>
                        )}
                        <div className="font-extrabold text-xs sm:text-sm leading-tight">
                          {item.label}
                        </div>
                        <div className="text-xs sm:text-base text-[#005ea6] font-black mt-1">
                          {item.price}
                        </div>
                      </button>
                    ))}
                  </>
                )}

                {/* 4. SS RO Plant */}
                {qCategory === "ss" && (
                  <>
                    {[
                      { id: "500lph_ss", label: "500 LPH SS RO Plant", price: "Rs. 1,45,000" },
                      { id: "1000lph_ss", label: "1000 LPH Stainless Steel RO Plant", price: "Rs. 1,75,000", popular: true },
                      { id: "2000lph_ss", label: "2000 LPH Stainless Steel RO Plant", price: "Rs. 2,65,000" },
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setQModel(item.id)}
                        className={`p-2.5 sm:p-4 rounded-xl sm:rounded-2xl border text-left transition-all cursor-pointer relative ${qModel === item.id
                          ? "bg-blue-50 text-[#005ea6] border-[#005ea6] shadow-sm ring-1 sm:ring-2 ring-[#005ea6]/30 font-black"
                          : "bg-white text-gray-800 border-gray-200 hover:border-gray-300"
                          }`}
                      >
                        {item.popular && (
                          <span className="absolute top-2 right-2 text-[8px] sm:text-[9.5px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                            PHARMA GRADE
                          </span>
                        )}
                        <div className="font-extrabold text-xs sm:text-sm leading-tight">
                          {item.label}
                        </div>
                        <div className="text-xs sm:text-base text-[#005ea6] font-black mt-1">
                          {item.price}
                        </div>
                      </button>
                    ))}
                  </>
                )}

                {/* 5. ATM */}
                {qCategory === "atm" && (
                  <>
                    {[
                      { id: "atm_coin", label: "ATM Coin Reader only", price: "Rs. 18,500" },
                      { id: "atm_qr", label: "ATM Coin + QR Reader", price: "Rs. 25,500", popular: true },
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setQModel(item.id)}
                        className={`p-2.5 sm:p-4 rounded-xl sm:rounded-2xl border text-left transition-all cursor-pointer relative ${qModel === item.id
                          ? "bg-blue-50 text-[#005ea6] border-[#005ea6] shadow-sm ring-1 sm:ring-2 ring-[#005ea6]/30 font-black"
                          : "bg-white text-gray-800 border-gray-200 hover:border-gray-300"
                          }`}
                      >
                        {item.popular && (
                          <span className="absolute top-2 right-2 text-[8px] sm:text-[9.5px] font-bold px-1.5 py-0.5 rounded-full bg-purple-100 text-purple-800 border border-purple-200">
                            DIGITAL UPI
                          </span>
                        )}
                        <div className="font-extrabold text-xs sm:text-sm leading-tight">
                          {item.label}
                        </div>
                        <div className="text-xs sm:text-base text-[#005ea6] font-black mt-1">
                          {item.price}
                        </div>
                      </button>
                    ))}
                  </>
                )}

                {/* 6. Bottle Filling & Capping Machine */}
                {qCategory === "bottling" && (
                  <>
                    {[
                      { id: "bottle_18", label: "18 BPM", price: "Rs. 1,80,000", sub: "Bottle Filling & Capping Machine" },
                      { id: "bottle_22", label: "22 BPM", price: "Rs. 2,35,000", sub: "Bottle Filling & Capping Machine", popular: true },
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setQModel(item.id)}
                        className={`p-2.5 sm:p-4 rounded-xl sm:rounded-2xl border text-left transition-all cursor-pointer relative ${qModel === item.id
                          ? "bg-blue-50 text-[#005ea6] border-[#005ea6] shadow-sm ring-1 sm:ring-2 ring-[#005ea6]/30 font-black"
                          : "bg-white text-gray-800 border-gray-200 hover:border-gray-300"
                          }`}
                      >
                        {item.popular && (
                          <span className="absolute top-2 right-2 text-[8px] sm:text-[9.5px] font-bold px-1.5 py-0.5 rounded-full bg-orange-100 text-orange-800 border border-orange-200">
                            HIGH SPEED
                          </span>
                        )}
                        <div className="font-extrabold text-xs sm:text-sm leading-tight">
                          {item.label}
                        </div>
                        <div className="text-xs sm:text-base text-[#005ea6] font-black mt-1">
                          {item.price}
                        </div>
                        <div className="text-[10px] sm:text-xs text-gray-500 font-semibold mt-0.5">
                          {item.sub}
                        </div>
                      </button>
                    ))}
                  </>
                )}

                {/* 7. Pouch Packing Machine */}
                {qCategory === "pouch" && (
                  <button
                    onClick={() => setQModel("pouch_machine")}
                    className="p-2.5 sm:p-4 rounded-xl sm:rounded-2xl border text-left transition-all cursor-pointer bg-blue-50 text-[#005ea6] border-[#005ea6] shadow-sm ring-1 sm:ring-2 ring-[#005ea6]/30 font-black col-span-2 sm:col-span-2"
                  >
                    <span className="text-[8px] sm:text-[9.5px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 mb-1 inline-block">
                      AUTOMATIC FFS
                    </span>
                    <div className="font-extrabold text-xs sm:text-sm leading-tight">
                      Pouch Packing Machine
                    </div>
                    <div className="text-xs sm:text-base text-[#005ea6] font-black mt-1">
                      Rs. 1,20,000/-
                    </div>
                    <div className="text-[10px] sm:text-xs text-gray-500 font-semibold mt-0.5">
                      2,000 to 2,500 Pouches / Hour
                    </div>
                  </button>
                )}
              </div>
            </div>

            {/* STEP 3: Company Selection (Strictly for Chiller, Bottling, and Pouch as specified on paper) */}
            {qCategory === "chiller" && (
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xs sm:text-sm font-extrabold text-[#0c2340] tracking-wide uppercase">
                    3. Select Company (Authorized OEM)
                  </h4>
                  <span className="text-[10px] sm:text-xs text-gray-500 font-semibold">
                    Speed, Lancer, Spoda, Spitzer, Commander
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-3">
                  {chillerCompanies.map((comp) => {
                    const isSelected = qCompany === comp;
                    return (
                      <button
                        key={comp}
                        onClick={() => setQCompany(comp)}
                        className={`p-2 sm:p-3 rounded-xl sm:rounded-2xl border text-center transition-all cursor-pointer ${isSelected
                          ? "bg-blue-50 text-[#005ea6] border-[#005ea6] shadow-sm ring-1 sm:ring-2 ring-[#005ea6]/30 font-black"
                          : "bg-white text-gray-800 border-gray-200 hover:border-gray-300 font-bold"
                          }`}
                      >
                        <div className="text-xs sm:text-sm">{comp}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {(qCategory === "bottling" || qCategory === "pouch") && (
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xs sm:text-sm font-extrabold text-[#0c2340] tracking-wide uppercase">
                    3. Select Company (Authorized OEM)
                  </h4>
                  <span className="text-[10px] sm:text-xs text-gray-500 font-semibold">
                    Crown, Chaitra
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 sm:gap-3 max-w-md">
                  {packagingCompanies.map((comp) => {
                    const isSelected = qCompany === comp;
                    return (
                      <button
                        key={comp}
                        onClick={() => setQCompany(comp)}
                        className={`p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl border text-center transition-all cursor-pointer ${isSelected
                          ? "bg-blue-50 text-[#005ea6] border-[#005ea6] shadow-sm ring-1 sm:ring-2 ring-[#005ea6]/30 font-black"
                          : "bg-white text-gray-800 border-gray-200 hover:border-gray-300 font-bold"
                          }`}
                      >
                        <div className="text-xs sm:text-sm">{comp} Engineering</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Customer Personalization Row (Mandatory for Download) - 3 columns across all devices */}
            <div
              id="ro-quotation-client-form"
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
                        if (formErrors.name)
                          setFormErrors((prev) => ({ ...prev, name: false }));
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
                        if (formErrors.city)
                          setFormErrors((prev) => ({ ...prev, city: false }));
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
                        if (formErrors.phone)
                          setFormErrors((prev) => ({ ...prev, phone: false }));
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
                  <span>Authorized Price Standard</span>
                </span>
              </div>

              {/* 3 Metric Price Cards: Grid-cols-3 strictly preserved on mobile */}
              <div className="grid grid-cols-3 gap-1.5 sm:gap-4 my-3 sm:my-6">
                {/* Gross Machine Cost */}
                <div className="p-2 sm:p-5 rounded-xl sm:rounded-2xl bg-white border border-gray-200 shadow-sm flex flex-col justify-between">
                  <div className="text-[9px] sm:text-xs font-bold text-gray-500 uppercase tracking-wide truncate">
                    Equipment Price
                  </div>
                  <div className="text-xs sm:text-2xl font-black text-[#0c2340] mt-1 sm:mt-1.5 truncate">
                    ₹{quote.gross.toLocaleString("en-IN")}
                  </div>
                  <div className="text-[8px] sm:text-[11px] text-gray-500 font-semibold mt-0.5 truncate">
                    Catalog Base Cost
                  </div>
                </div>

                {/* Production Rating */}
                <div className="p-2 sm:p-5 rounded-xl sm:rounded-2xl bg-white border border-gray-200 shadow-sm flex flex-col justify-between">
                  <div className="text-[9px] sm:text-xs font-bold text-cyan-700 uppercase tracking-wide truncate">
                    Output Rating
                  </div>
                  <div className="text-xs sm:text-2xl font-black text-cyan-600 mt-1 sm:mt-1.5 truncate">
                    {quote.capacityOutput.split("(")[0].trim()}
                  </div>
                  <div className="text-[8px] sm:text-[11px] text-cyan-700 font-semibold mt-0.5 truncate">
                    {quote.categoryLabel}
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
                  Bill of Materials &amp; Technical Breakdown:
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
                  <div className="p-2 sm:p-3.5 rounded-lg sm:rounded-xl bg-slate-50 border border-gray-200 text-xs">
                    <span className="text-gray-400 block text-[9px] sm:text-[10.5px]">01. Core Component</span>
                    <strong className="text-[#0c2340] block mt-0.5 text-[10px] sm:text-xs truncate">
                      {quote.item1Name}
                    </strong>
                    <span className="text-emerald-700 font-bold text-[9px] sm:text-[10.5px] truncate block">
                      {quote.item1Spec}
                    </span>
                  </div>

                  <div className="p-2 sm:p-3.5 rounded-lg sm:rounded-xl bg-slate-50 border border-gray-200 text-xs">
                    <span className="text-gray-400 block text-[9px] sm:text-[10.5px]">02. Driving Unit</span>
                    <strong className="text-[#0c2340] block mt-0.5 text-[10px] sm:text-xs truncate">
                      {quote.item2Name}
                    </strong>
                    <span className="text-emerald-700 font-bold text-[9px] sm:text-[10.5px] truncate block">
                      {quote.item2Spec}
                    </span>
                  </div>

                  <div className="p-2 sm:p-3.5 rounded-lg sm:rounded-xl bg-slate-50 border border-gray-200 text-xs">
                    <span className="text-gray-400 block text-[9px] sm:text-[10.5px]">03. Pre-Treatment</span>
                    <strong className="text-[#0c2340] block mt-0.5 text-[10px] sm:text-xs truncate">
                      {quote.item3Name}
                    </strong>
                    <span className="text-emerald-700 font-bold text-[9px] sm:text-[10.5px] truncate block">
                      {quote.item3Spec}
                    </span>
                  </div>

                  <div className="p-2 sm:p-3.5 rounded-lg sm:rounded-xl bg-slate-50 border border-gray-200 text-xs">
                    <span className="text-gray-400 block text-[9px] sm:text-[10.5px]">04. Structure &amp; Frame</span>
                    <strong className="text-[#0c2340] block mt-0.5 text-[10px] sm:text-xs truncate">
                      {quote.item4Name}
                    </strong>
                    <span className="text-emerald-700 font-bold text-[9px] sm:text-[10.5px] truncate block">
                      {quote.item4Spec}
                    </span>
                  </div>

                  <div className="p-2 sm:p-3.5 rounded-lg sm:rounded-xl bg-slate-50 border border-gray-200 text-xs">
                    <span className="text-gray-400 block text-[9px] sm:text-[10.5px]">05. Auxiliary System</span>
                    <strong className="text-[#0c2340] block mt-0.5 text-[10px] sm:text-xs truncate">
                      {quote.item5Name}
                    </strong>
                    <span className="text-emerald-700 font-bold text-[9px] sm:text-[10.5px] truncate block">
                      {quote.item5Spec}
                    </span>
                  </div>

                  <div className="p-2 sm:p-3.5 rounded-lg sm:rounded-xl bg-slate-50 border border-gray-200 text-xs">
                    <span className="text-gray-400 block text-[9px] sm:text-[10.5px]">06. Controls &amp; Safety</span>
                    <strong className="text-[#0c2340] block mt-0.5 text-[10px] sm:text-xs truncate">
                      {quote.item6Name}
                    </strong>
                    <span className="text-emerald-700 font-bold text-[9px] sm:text-[10.5px] truncate block">
                      {quote.item6Spec}
                    </span>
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
                  onClick={openSurveyModal}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl sm:rounded-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-[11px] sm:text-sm shadow-lg transition-all cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book Free Site / Water Quality Survey</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Free Water Quality & Site Survey Booking Modal */}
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
                <p className="text-xs sm:text-sm text-gray-600 mb-4">
                  Selected Equipment: <strong>{quote.title}</strong> (Rs. {quote.gross.toLocaleString("en-IN")}/-)
                </p>

                <form onSubmit={handleSurveySubmit} className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">Your Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Ramesh Kumar"
                        value={surveyName}
                        onChange={(e) => setSurveyName(e.target.value)}
                        className="w-full text-xs bg-slate-50 border border-gray-300 rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#005ea6]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">Mobile Number (WhatsApp) *</label>
                      <input
                        type="tel"
                        required
                        placeholder="10-digit mobile"
                        value={surveyPhone}
                        onChange={(e) => setSurveyPhone(e.target.value)}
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
                      value={surveyAddress}
                      onChange={(e) => setSurveyAddress(e.target.value)}
                      className="w-full text-xs bg-slate-50 border border-gray-300 rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#005ea6]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-xs sm:text-sm shadow-lg transition-all cursor-pointer mt-2"
                  >
                    Confirm Free Water Quality Survey &amp; Send on WhatsApp
                  </button>
                  <p className="text-[10px] text-gray-400 text-center">
                    Direct WhatsApp confirmation to +91 9936992282
                  </p>
                </form>
              </div>
            ) : (
              <div className="py-6 text-center">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-black text-[#0c2340] mb-2">Water Survey Request Received!</h4>
                <p className="text-xs sm:text-sm text-gray-600 mb-4">
                  Thank you! Your water survey request for <strong>{quote.title}</strong> has been
                  forwarded to our technical team on WhatsApp (+91 9936992282).
                </p>

                <div className="flex flex-col gap-2">
                  <a
                    href={`https://wa.me/919936992282?text=${encodeURIComponent(
                      `*WATER QUALITY SURVEY CONFIRMATION*\n` +
                      `Customer: ${surveyName}\n` +
                      `Mobile: ${surveyPhone}\n` +
                      `Address: ${surveyAddress}\n` +
                      `Equipment: ${quote.title}`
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
                    className="w-full py-2.5 rounded-full bg-[#0c2340] text-white text-xs font-bold cursor-pointer"
                  >
                    Close Window
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
