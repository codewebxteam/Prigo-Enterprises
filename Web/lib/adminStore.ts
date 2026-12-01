"use client";

export type SolarSystemType = "ongrid" | "offgrid" | "hybrid" | "chakki" | "hardware";

export interface SolarBrandPrice {
  brandId: string;
  brandName: string;
  price: number;
  isQuote?: boolean;
}

export interface SolarProductItem {
  id: string;
  title: string;
  systemType: SolarSystemType;
  capacity: string;
  capacityKey: string; // e.g., "3kw", "5kw", "10kw", "7.5kw", "15kw", or custom id
  subsidy: number;
  unitsPerDay: string;
  monthlySavings: string;
  panelWatts: string;
  panelCount: string;
  inverterSpec: string;
  batterySpec: string;
  structureSpec: string;
  description: string;
  features: string[];
  brandPrices: SolarBrandPrice[];
  imageUrl?: string;
  isPopular?: boolean;
  isActive: boolean;
  updatedAt: string;
}

export type CrmVertical = "Solar" | "RO & Water" | "Electrical" | "AMC / Service";
export type CrmStage =
  | "New"
  | "Contacted"
  | "Survey Scheduled"
  | "Quotation Sent"
  | "Converted"
  | "Lost";
export type CrmSource =
  | "Site Survey"
  | "Quotation Download"
  | "Contact Form"
  | "WhatsApp"
  | "Manual Entry";

export interface CrmLead {
  id: string;
  name: string;
  phone: string;
  email?: string;
  address: string;
  vertical: CrmVertical;
  interestedProduct: string;
  estimatedValue: number;
  source: CrmSource;
  stage: CrmStage;
  assignedTo: string;
  followUpDate: string;
  notes: string;
  createdAt: string;
}

export type AmcStatus = "Active" | "Due" | "None";

export interface RegisteredCustomer {
  id: string;
  customerId: string;
  name: string;
  phone: string;
  email?: string;
  address: string;
  vertical: CrmVertical;
  registeredProduct: string;
  quotationRef: string;
  totalAmount: number;
  registrationDate: string;
  amcStatus: AmcStatus;
  warrantyExpiry: string;
  notes?: string;
}

const STORAGE_KEYS = {
  SOLAR_PRODUCTS: "prigo_admin_solar_products_v1",
  CRM_LEADS: "prigo_admin_crm_leads_v1",
  CUSTOMERS: "prigo_admin_registered_customers_v1",
};

export const DEFAULT_SOLAR_PRODUCTS: SolarProductItem[] = [
  {
    id: "sol-ongrid-3kw",
    title: "3 kW On-Grid Rooftop Solar Project (PM Surya Ghar Approved)",
    systemType: "ongrid",
    capacity: "3 kW",
    capacityKey: "3kw",
    subsidy: 108000,
    unitsPerDay: "12 to 15 Units / Day (~400 Units / Month)",
    monthlySavings: "Rs. 2,800 to Rs. 3,500 / Month (~Rs. 40,000 / Year)",
    panelWatts: "550W Mono PERC DCR Grade",
    panelCount: "6 Panels (3,300W Peak)",
    inverterSpec: "3 kW High Efficiency Single-Phase Grid-Tie Inverter (GTI)",
    batterySpec: "None (Direct Net-Metered Grid Connected)",
    structureSpec: "Hot-Dip Galvanized Iron (GI) Structure (150 km/h Wind Rated)",
    description:
      "Ideal for 2–3 BHK homes running lights, fans, fridge & 1.5 Ton AC. Eligible for ₹1,08,000 PM Surya Ghar Govt Subsidy.",
    features: [
      "DCR Mono PERC / TopCon Half-Cut Solar Panels (3,300W Peak)",
      "High Efficiency Grid-Tie Inverter (GTI)",
      "Hot-Dip Galvanized Iron (GI) Structure (150 km/h wind rated)",
      "ACDB, DCDB, Chemical Earthing, LA & Solar Cable",
      "Complete UPCL / DISCOM Net-Metering Liaison & Subsidy Inspection",
    ],
    brandPrices: [
      { brandId: "amric", brandName: "Amric Solar", price: 160000 },
      { brandId: "utl", brandName: "UTL / Fujiyama", price: 170000 },
      { brandId: "luminous", brandName: "Luminous Solar", price: 175000 },
      { brandId: "tata", brandName: "TATA Power Solar", price: 185000 },
      { brandId: "waaree", brandName: "Waaree Energies", price: 185000 },
      { brandId: "adani", brandName: "Adani Solar", price: 185000 },
    ],
    imageUrl: "/images/hero-solar-house.jpg",
    isPopular: true,
    isActive: true,
    updatedAt: "2026-11-29",
  },
  {
    id: "sol-ongrid-5kw",
    title: "5 kW On-Grid Rooftop Solar Project (PM Surya Ghar Approved)",
    systemType: "ongrid",
    capacity: "5 kW",
    capacityKey: "5kw",
    subsidy: 108000,
    unitsPerDay: "20 to 25 Units / Day (~700 Units / Month)",
    monthlySavings: "Rs. 5,000 to Rs. 6,500 / Month (~Rs. 70,000 / Year)",
    panelWatts: "550W Mono PERC DCR Grade",
    panelCount: "10 Panels (5,500W Peak)",
    inverterSpec: "5 kW Three-Phase / Single-Phase Grid-Tie Inverter (GTI)",
    batterySpec: "None (Direct Net-Metered Grid Connected)",
    structureSpec: "Hot-Dip Galvanized Iron (GI) Structure (150 km/h Wind Rated)",
    description:
      "Designed for large homes, villas, and commercial spaces running 2–3 ACs, geyser, and heavy appliances.",
    features: [
      "DCR Mono PERC / TopCon Half-Cut Solar Panels (5,500W Peak)",
      "5 kW Grid-Tie Inverter with Wi-Fi Monitoring",
      "Elevated Hot-Dip GI Mounting Structure",
      "Complete ACDB, DCDB, Chemical Earthing & LA",
      "Full DISCOM Net-Metering & Subsidy Processing",
    ],
    brandPrices: [
      { brandId: "amric", brandName: "Amric Solar", price: 270000 },
      { brandId: "utl", brandName: "UTL / Fujiyama", price: 280000 },
      { brandId: "luminous", brandName: "Luminous Solar", price: 300000 },
      { brandId: "tata", brandName: "TATA Power Solar", price: 310000 },
      { brandId: "waaree", brandName: "Waaree Energies", price: 310000 },
      { brandId: "adani", brandName: "Adani Solar", price: 310000 },
    ],
    imageUrl: "/images/prod-solar-panel.jpg",
    isPopular: false,
    isActive: true,
    updatedAt: "2026-11-29",
  },
  {
    id: "sol-offgrid-3kw",
    title: "3 kW Off-Grid Solar System with Battery Backup",
    systemType: "offgrid",
    capacity: "3 kW",
    capacityKey: "3kw",
    subsidy: 0,
    unitsPerDay: "12 to 15 Units / Day + 24x7 Power Backup",
    monthlySavings: "Zero Power Outages / Diesel Cut",
    panelWatts: "550W Mono PERC Panels",
    panelCount: "6 Panels (3,300W Peak)",
    inverterSpec: "Pure Sine Wave Off-Grid Solar PCU with Dual MPPT",
    batterySpec: "4x 150Ah C10 Tall Tubular Solar Batteries (48V Bank)",
    structureSpec: "Hot-Dip Galvanized Iron (GI) Structure",
    description:
      "Complete grid independence with 4x 150Ah battery bank for rural & semi-urban homes facing frequent power cuts.",
    features: [
      "6x 550W Mono PERC High-Efficiency Panels",
      "Pure Sine Wave MPPT Solar PCU",
      "4x 150Ah C10 Tall Tubular Batteries",
      "24x7 Uninterrupted Home Power Backup",
    ],
    brandPrices: [
      { brandId: "amric", brandName: "Amric Solar", price: 150000 },
      { brandId: "utl", brandName: "UTL / Fujiyama", price: 160000 },
      { brandId: "luminous", brandName: "Luminous Solar", price: 170000 },
      { brandId: "tata", brandName: "TATA Power Solar", price: 185000 },
      { brandId: "waaree", brandName: "Waaree Energies", price: 185000 },
      { brandId: "adani", brandName: "Adani Solar", price: 185000 },
    ],
    imageUrl: "/images/prod-solar-battery.jpg",
    isPopular: true,
    isActive: true,
    updatedAt: "2026-11-29",
  },
  {
    id: "sol-offgrid-5kw",
    title: "5 kW Off-Grid Solar System with Heavy Battery Bank",
    systemType: "offgrid",
    capacity: "5 kW",
    capacityKey: "5kw",
    subsidy: 0,
    unitsPerDay: "20 to 25 Units / Day + High-Capacity Backup",
    monthlySavings: "100% Complete Grid Independence",
    panelWatts: "550W Mono PERC Panels",
    panelCount: "10 Panels (5,500W Peak)",
    inverterSpec: "5 kW Heavy-Duty MPPT Off-Grid PCU",
    batterySpec: "8x 150Ah C10 Tall Tubular Solar Batteries (96V Bank)",
    structureSpec: "Hot-Dip Galvanized Iron (GI) Structure",
    description:
      "Heavy-duty off-grid system for villas, farmhouses, clinics, and petrol pumps requiring 24x7 uninterrupted backup.",
    features: [
      "10x 550W Mono PERC Solar Panels",
      "8x 150Ah C10 Tall Tubular Batteries",
      "Supports 1.5 Ton AC + Submersible + Home Load",
    ],
    brandPrices: [
      { brandId: "amric", brandName: "Amric Solar", price: 235000 },
      { brandId: "utl", brandName: "UTL / Fujiyama", price: 250000 },
      { brandId: "luminous", brandName: "Luminous Solar", price: 270000 },
      { brandId: "tata", brandName: "TATA Power Solar", price: 280000 },
      { brandId: "waaree", brandName: "Waaree Energies", price: 280000 },
      { brandId: "adani", brandName: "Adani Solar", price: 280000 },
    ],
    imageUrl: "/images/prod-solar-inverter.jpg",
    isPopular: false,
    isActive: true,
    updatedAt: "2026-11-29",
  },
  {
    id: "sol-offgrid-10kw",
    title: "10 kW Industrial Commercial Off-Grid Solar Bank",
    systemType: "offgrid",
    capacity: "10 kW",
    capacityKey: "10kw",
    subsidy: 0,
    unitsPerDay: "40 to 50 Units / Day",
    monthlySavings: "Heavy Institutional Load Operation",
    panelWatts: "550W Mono PERC Panels",
    panelCount: "18 Panels (9,900W Peak)",
    inverterSpec: "10 kW 3-Phase / High-Surge Off-Grid PCU",
    batterySpec: "16x 150Ah Heavy Duty Tubular / Lithium Energy Bank",
    structureSpec: "Heavy Industrial GI Mounting Structure",
    description:
      "Built for factories, schools, resorts, and commercial establishments running heavy loads off-grid.",
    features: [
      "18x 550W Mono PERC Industrial Panels",
      "16x 150Ah Tubular / Lithium Bank Option",
      "Complete Protection & Earthing Kit",
    ],
    brandPrices: [
      { brandId: "amric", brandName: "Amric Solar", price: 450000, isQuote: true },
      { brandId: "utl", brandName: "UTL / Fujiyama", price: 475000, isQuote: true },
      { brandId: "luminous", brandName: "Luminous Solar", price: 495000, isQuote: true },
      { brandId: "tata", brandName: "TATA Power Solar", price: 520000, isQuote: true },
    ],
    imageUrl: "/images/prod-mounting.jpg",
    isPopular: false,
    isActive: true,
    updatedAt: "2026-11-29",
  },
  {
    id: "sol-hybrid-3kw",
    title: "3 kW Smart Hybrid Solar System (Grid + Battery)",
    systemType: "hybrid",
    capacity: "3 kW",
    capacityKey: "3kw",
    subsidy: 0,
    unitsPerDay: "12 to 15 Units / Day + Grid Power Export",
    monthlySavings: "Rs. 2,800/mo + Uninterrupted Power",
    panelWatts: "550W Mono PERC DCR Grade",
    panelCount: "6 Panels (3,300W Peak)",
    inverterSpec: "Smart Multi-Mode Hybrid Solar Inverter (Export + Battery Storage)",
    batterySpec: "4x 150Ah C10 Solar Batteries / Lithium Bank",
    structureSpec: "Hot-Dip Galvanized Iron (GI) Structure",
    description:
      "Best of both worlds: exports surplus solar power to the grid while keeping a battery bank ready for outages.",
    features: [
      "Dual Grid-Export + Battery Backup",
      "Zero Switchover Delay During Power Cut",
      "App-Based Real-Time Generation Tracking",
    ],
    brandPrices: [
      { brandId: "amric", brandName: "Amric Solar", price: 205000 },
      { brandId: "utl", brandName: "UTL / Fujiyama", price: 220000 },
      { brandId: "luminous", brandName: "Luminous Solar", price: 240000 },
      { brandId: "tata", brandName: "TATA Power Solar", price: 260000 },
      { brandId: "waaree", brandName: "Waaree Energies", price: 260000 },
      { brandId: "adani", brandName: "Adani Solar", price: 260000 },
    ],
    imageUrl: "/images/prod-solar-inverter.jpg",
    isPopular: true,
    isActive: true,
    updatedAt: "2026-11-29",
  },
  {
    id: "sol-hybrid-5kw",
    title: "5 kW High-Capacity Hybrid Solar System",
    systemType: "hybrid",
    capacity: "5 kW",
    capacityKey: "5kw",
    subsidy: 0,
    unitsPerDay: "20 to 25 Units / Day + Dual Backup",
    monthlySavings: "Rs. 5,500/mo + Heavy Villa Loads",
    panelWatts: "550W Mono PERC DCR Grade",
    panelCount: "10 Panels (5,500W Peak)",
    inverterSpec: "5 kW Smart Hybrid Inverter",
    batterySpec: "8x 150Ah C10 Solar Batteries / Lithium Bank",
    structureSpec: "Hot-Dip Galvanized Iron (GI) Structure",
    description:
      "Power multiple ACs, deep freezers, and commercial equipment seamlessly with grid export + battery backup.",
    features: [
      "10x 550W DCR Mono PERC Panels",
      "8x 150Ah Battery Bank",
      "Smart Load Prioritization",
    ],
    brandPrices: [
      { brandId: "amric", brandName: "Amric Solar", price: 295000 },
      { brandId: "utl", brandName: "UTL / Fujiyama", price: 320000 },
      { brandId: "luminous", brandName: "Luminous Solar", price: 328000 },
      { brandId: "tata", brandName: "TATA Power Solar", price: 350000 },
      { brandId: "waaree", brandName: "Waaree Energies", price: 350000 },
      { brandId: "adani", brandName: "Adani Solar", price: 350000 },
    ],
    imageUrl: "/images/hero-solar-house.jpg",
    isPopular: false,
    isActive: true,
    updatedAt: "2026-11-29",
  },
  {
    id: "sol-chakki-7.5kw",
    title: "7.5 kW Solar Atta Chakki (5–7.5 HP Motor + VFD)",
    systemType: "chakki",
    capacity: "7.5 kW",
    capacityKey: "7.5kw",
    subsidy: 0,
    unitsPerDay: "Runs 5 HP – 7.5 HP 3-Phase Motor directly on Sun",
    monthlySavings: "Saves Rs. 15,000+ / Month on Diesel & Power",
    panelWatts: "550W Mono PERC Half-Cut",
    panelCount: "14 Panels (7,700W Peak)",
    inverterSpec: "Nextbrio High-Torque Solar VFD Drive (3-Phase 415V)",
    batterySpec: "No Battery Required (Direct Solar-to-Motor Drive)",
    structureSpec: "Heavy Ground-Mount / Shed GI Structure",
    description:
      "Eliminate diesel expenses for rural flour mills and agricultural water pumps using Nextbrio VFD soft-starter.",
    features: [
      "Zero Diesel Operation",
      "Nextbrio High-Torque VFD Soft-Starter",
      "Works Even in Low-Sunlight Conditions",
    ],
    brandPrices: [
      { brandId: "amric", brandName: "Amric Solar", price: 235000 },
      { brandId: "utl", brandName: "UTL / Fujiyama", price: 250000 },
      { brandId: "luminous", brandName: "Luminous Solar", price: 270000 },
    ],
    imageUrl: "/images/prod-vfd.jpg",
    isPopular: false,
    isActive: true,
    updatedAt: "2026-11-29",
  },
  {
    id: "sol-chakki-10kw",
    title: "10 kW Commercial Solar Atta Chakki (10 HP Motor + VFD)",
    systemType: "chakki",
    capacity: "10 kW",
    capacityKey: "10kw",
    subsidy: 0,
    unitsPerDay: "Runs 10 HP Chakki / Expeller 7–8 Hours Daily",
    monthlySavings: "Saves Rs. 25,000+ / Month on Diesel",
    panelWatts: "550W Mono PERC Half-Cut",
    panelCount: "18 Panels (9,900W Peak)",
    inverterSpec: "Nextbrio 10 HP Commercial Solar VFD Drive",
    batterySpec: "No Battery Required (Direct Solar-to-Motor Drive)",
    structureSpec: "Heavy Industrial GI Mounting Structure",
    description:
      "Most popular commercial agro-industry solar setup for continuous-run 10 HP flour mills & oil expellers.",
    features: [
      "18x 550W High-Wattage Solar Panels",
      "Nextbrio 10 HP VFD Drive",
      "12-Month Payback on Diesel Savings",
    ],
    brandPrices: [
      { brandId: "amric", brandName: "Amric Solar", price: 340000 },
      { brandId: "utl", brandName: "UTL / Fujiyama", price: 360000 },
      { brandId: "luminous", brandName: "Luminous Solar", price: 375000 },
    ],
    imageUrl: "/images/prod-vfd.jpg",
    isPopular: true,
    isActive: true,
    updatedAt: "2026-11-29",
  },
  {
    id: "sol-chakki-15kw",
    title: "15 kW Heavy Solar Atta Chakki (15 HP Motor + VFD)",
    systemType: "chakki",
    capacity: "15 kW",
    capacityKey: "15kw",
    subsidy: 0,
    unitsPerDay: "Runs 15 HP Heavy Flour Mill & Dual Expeller",
    monthlySavings: "Saves Rs. 35,000+ / Month on Diesel",
    panelWatts: "550W Mono PERC Half-Cut",
    panelCount: "28 Panels (15,400W Peak)",
    inverterSpec: "Nextbrio 15 HP Heavy-Duty VFD Drive",
    batterySpec: "No Battery Required (Direct Solar-to-Motor Drive)",
    structureSpec: "Heavy Industrial GI Mounting Structure",
    description:
      "Heavy rural agro-industrial solar power plant operating completely diesel-free with high-surge VFD drive.",
    features: [
      "28x 550W Solar Panels",
      "Nextbrio 15 HP Industrial VFD",
      "Dual Expeller & Heavy Chakki Support",
    ],
    brandPrices: [
      { brandId: "amric", brandName: "Amric Solar", price: 475000 },
      { brandId: "utl", brandName: "UTL / Fujiyama", price: 500000 },
      { brandId: "luminous", brandName: "Luminous Solar", price: 520000 },
    ],
    imageUrl: "/images/prod-vfd.jpg",
    isPopular: false,
    isActive: true,
    updatedAt: "2026-11-29",
  },
];

export const DEFAULT_CRM_LEADS: CrmLead[] = [
  {
    id: "lead-101",
    name: "Rajesh Verma",
    phone: "9839124567",
    email: "rajesh.verma@gmail.com",
    address: "Kasia, Kushinagar, UP",
    vertical: "Solar",
    interestedProduct: "3 kW On-Grid Rooftop Solar Project (Amric Solar)",
    estimatedValue: 160000,
    source: "Site Survey",
    stage: "Survey Scheduled",
    assignedTo: "Er. Amit Tiwari",
    followUpDate: "2026-12-02",
    notes: "RCC flat roof, 350 sq ft shadow-free area. Wants PM Surya Ghar subsidy.",
    createdAt: "2026-11-28",
  },
  {
    id: "lead-102",
    name: "Sunita Devi",
    phone: "9450887712",
    email: "",
    address: "Padrauna Road, Deoria, UP",
    vertical: "RO & Water",
    interestedProduct: "500 LPH FRP RO Plant",
    estimatedValue: 75000,
    source: "Quotation Download",
    stage: "Quotation Sent",
    assignedTo: "Prakash Gupta",
    followUpDate: "2026-12-01",
    notes: "Setting up water plant for school & hostel. TDS is ~1100 ppm.",
    createdAt: "2026-11-29",
  },
  {
    id: "lead-103",
    name: "Mahesh Agro Mills",
    phone: "9918445520",
    email: "mahesh.mills@yahoo.com",
    address: "Tamkuhi Raj, Kushinagar, UP",
    vertical: "Solar",
    interestedProduct: "10 kW Commercial Solar Atta Chakki (UTL / Fujiyama)",
    estimatedValue: 360000,
    source: "WhatsApp",
    stage: "Contacted",
    assignedTo: "Er. Amit Tiwari",
    followUpDate: "2026-12-03",
    notes: "Currently spending ₹28,000/month on diesel. Requested VFD demo.",
    createdAt: "2026-11-30",
  },
  {
    id: "lead-104",
    name: "Dr. Alok Srivastava",
    phone: "9794221109",
    email: "dralok.clinic@gmail.com",
    address: "Golghar, Gorakhpur, UP",
    vertical: "Solar",
    interestedProduct: "5 kW High-Capacity Hybrid Solar System (Luminous)",
    estimatedValue: 328000,
    source: "Contact Form",
    stage: "New",
    assignedTo: "Unassigned",
    followUpDate: "2026-12-01",
    notes: "Needs 24x7 clinic backup + net metering.",
    createdAt: "2026-12-01",
  },
  {
    id: "lead-105",
    name: "Vinod Jaiswal",
    phone: "9621334488",
    email: "",
    address: "Hata Bazar, Kushinagar, UP",
    vertical: "RO & Water",
    interestedProduct: "Smart Water ATM with Coin + QR Reader",
    estimatedValue: 25500,
    source: "Site Survey",
    stage: "Converted",
    assignedTo: "Prakash Gupta",
    followUpDate: "2026-11-27",
    notes: "Advance ₹10,000 received. Installation completed at bus stand.",
    createdAt: "2026-11-24",
  },
];

export const DEFAULT_REGISTERED_CUSTOMERS: RegisteredCustomer[] = [
  {
    id: "cust-1001",
    customerId: "MKJ-CUST-1001",
    name: "Ramesh Kumar Pandey",
    phone: "9936112233",
    email: "ramesh.pandey@gmail.com",
    address: "Ward 12, Kasia, Kushinagar, UP - 274402",
    vertical: "Solar",
    registeredProduct: "3 kW On-Grid Rooftop Solar (Luminous Solar)",
    quotationRef: "MKJ-SLR-2026-4812",
    totalAmount: 175000,
    registrationDate: "2026-11-18",
    amcStatus: "Active",
    warrantyExpiry: "2031-11-18",
    notes: "Net meter installed. PM Surya Ghar subsidy credited.",
  },
  {
    id: "cust-1002",
    customerId: "MKJ-CUST-1002",
    name: "Vinod Jaiswal",
    phone: "9621334488",
    email: "",
    address: "Hata Bazar, Kushinagar, UP",
    vertical: "RO & Water",
    registeredProduct: "Smart Water ATM with Coin + QR Reader",
    quotationRef: "MKJ-RO-2026-1920",
    totalAmount: 25500,
    registrationDate: "2026-11-25",
    amcStatus: "Active",
    warrantyExpiry: "2027-11-25",
    notes: "UPI QR linked and calibrated for 1L & 20L dispensing.",
  },
  {
    id: "cust-1003",
    customerId: "MKJ-CUST-1003",
    name: "Suresh Prasad",
    phone: "9415667788",
    email: "suresh.prasad@gmail.com",
    address: "Deoria Road, Kasia, Kushinagar, UP",
    vertical: "Solar",
    registeredProduct: "5 kW Off-Grid Solar System (Amric Solar)",
    quotationRef: "MKJ-SLR-2026-3310",
    totalAmount: 235000,
    registrationDate: "2026-10-12",
    amcStatus: "Due",
    warrantyExpiry: "2031-10-12",
    notes: "8x 150Ah tubular batteries. Quarterly panel cleaning due.",
  },
  {
    id: "cust-1004",
    customerId: "MKJ-CUST-1004",
    name: "Anjali Enterprises",
    phone: "9838554433",
    email: "anjali.ent@gmail.com",
    address: "GIDA, Gorakhpur, UP",
    vertical: "RO & Water",
    registeredProduct: "1000 LPH Stainless Steel RO Plant",
    quotationRef: "MKJ-RO-2026-7741",
    totalAmount: 175000,
    registrationDate: "2026-11-05",
    amcStatus: "Active",
    warrantyExpiry: "2027-11-05",
    notes: "Food-grade SS 304 bottling setup.",
  },
];

function safeRead<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error("Failed to save to localStorage:", err);
  }
}

export function getSolarProducts(): SolarProductItem[] {
  return safeRead<SolarProductItem[]>(STORAGE_KEYS.SOLAR_PRODUCTS, DEFAULT_SOLAR_PRODUCTS);
}

export function saveSolarProducts(items: SolarProductItem[]): void {
  safeWrite(STORAGE_KEYS.SOLAR_PRODUCTS, items);
}

export function resetSolarProducts(): SolarProductItem[] {
  saveSolarProducts(DEFAULT_SOLAR_PRODUCTS);
  return DEFAULT_SOLAR_PRODUCTS;
}

export function getCrmLeads(): CrmLead[] {
  return safeRead<CrmLead[]>(STORAGE_KEYS.CRM_LEADS, DEFAULT_CRM_LEADS);
}

export function saveCrmLeads(leads: CrmLead[]): void {
  safeWrite(STORAGE_KEYS.CRM_LEADS, leads);
}

export function addCrmLead(
  lead: Omit<CrmLead, "id" | "createdAt">
): CrmLead {
  const existing = getCrmLeads();
  const newLead: CrmLead = {
    ...lead,
    id: `lead-${Date.now().toString().slice(-6)}`,
    createdAt: new Date().toISOString().split("T")[0],
  };
  saveCrmLeads([newLead, ...existing]);
  return newLead;
}

export function getRegisteredCustomers(): RegisteredCustomer[] {
  return safeRead<RegisteredCustomer[]>(
    STORAGE_KEYS.CUSTOMERS,
    DEFAULT_REGISTERED_CUSTOMERS
  );
}

export function saveRegisteredCustomers(customers: RegisteredCustomer[]): void {
  safeWrite(STORAGE_KEYS.CUSTOMERS, customers);
}

export function registerCustomerFromFrontend(payload: {
  name: string;
  phone: string;
  email?: string;
  address: string;
  vertical: CrmVertical;
  registeredProduct: string;
  quotationRef: string;
  totalAmount: number;
  notes?: string;
}): RegisteredCustomer {
  const existing = getRegisteredCustomers();
  const cleanPhone = payload.phone.trim();
  const existingMatch = existing.find(
    (c) =>
      c.phone.replace(/\D/g, "") === cleanPhone.replace(/\D/g, "") &&
      c.registeredProduct === payload.registeredProduct
  );
  if (existingMatch) return existingMatch;

  const nextNum = 1001 + existing.length;
  const newCustomer: RegisteredCustomer = {
    id: `cust-${Date.now().toString().slice(-6)}`,
    customerId: `MKJ-CUST-${nextNum}`,
    name: payload.name.trim(),
    phone: cleanPhone,
    email: payload.email?.trim() || "",
    address: payload.address.trim(),
    vertical: payload.vertical,
    registeredProduct: payload.registeredProduct,
    quotationRef: payload.quotationRef,
    totalAmount: payload.totalAmount,
    registrationDate: new Date().toISOString().split("T")[0],
    amcStatus: "None",
    warrantyExpiry: new Date(
      new Date().setFullYear(new Date().getFullYear() + 1)
    )
      .toISOString()
      .split("T")[0],
    notes: payload.notes || "Auto-registered via website quotation/survey.",
  };
  saveRegisteredCustomers([newCustomer, ...existing]);
  return newCustomer;
}
