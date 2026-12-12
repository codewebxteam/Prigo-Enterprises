"use client";

export type SolarSystemType = string;

export interface SolarCategoryItem {
  id: string;
  name: string;
  badge: string;
  subtitle: string;
  isActive: boolean;
}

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
  capacitySubtitle?: string;
  subsidy: number;
  unitsPerDay: string;
  monthlySavings: string;
  panelWatts: string;
  panelCount: string;
  inverterSpec: string;
  batterySpec: string;
  structureSpec: string;
  protectionSpec?: string;
  liaisonSpec?: string;
  description: string;
  features: string[];
  brandPrices: SolarBrandPrice[];
  imageUrl?: string;
  isPopular?: boolean;
  isActive: boolean;
  updatedAt: string;
}

export interface SolarShowcaseProduct {
  id: string;
  name: string;
  category: string;
  categoryLabel: string;
  price: number;
  originalPrice: number;
  discount: string;
  rating: number;
  reviewsCount: number;
  image: string;
  tag?: string;
  specs: string[];
  isActive: boolean;
}

export interface RoCategoryItem {
  id: string;
  name: string;
  badge: string;
  subtitle: string;
  isActive: boolean;
}

export interface RoBomItem {
  name: string;
  spec: string;
}

export interface RoBrandPrice {
  brandId: string;
  brandName: string;
  price: number;
}

export interface RoProductItem {
  id: string;
  categoryId: string;
  title: string;
  modelKey: string;
  capacityOutput: string;
  subtitle: string;
  price: number;
  brandPrices: RoBrandPrice[];
  bom: RoBomItem[];
  isPopular?: boolean;
  isActive: boolean;
  updatedAt: string;
}

export interface ElectricalCategoryItem {
  id: string;
  name: string;
  tagline: string;
  ctaText: string;
  image: string;
  isActive: boolean;
}

export interface ElectricalProductItem {
  id: string;
  name: string;
  categoryId: string;
  categoryLabel: string;
  price: number;
  originalPrice: number;
  discount: string;
  rating: number;
  reviewsCount: number;
  image: string;
  tag?: string;
  specs: string[];
  isActive: boolean;
  updatedAt: string;
}

export type CrmVertical =
  | "Solar"
  | "RO & Water"
  | "Electrical"
  | "Hybrid electric"
  | "AMC / Service";

export type CrmSheetStage =
  | "Raw"
  | "Follow up"
  | "Finance / Visit"
  | "Deal Close"
  | "Not Interested";

export type CrmStage =
  | CrmSheetStage
  | "New"
  | "Contacted"
  | "Survey Scheduled"
  | "Quotation Sent"
  | "Converted"
  | "Lost";

export function normalizeCrmStage(stage: CrmStage): CrmSheetStage {
  switch (stage) {
    case "New":
    case "Raw":
      return "Raw";
    case "Contacted":
    case "Follow up":
      return "Follow up";
    case "Survey Scheduled":
    case "Quotation Sent":
    case "Finance / Visit":
      return "Finance / Visit";
    case "Converted":
    case "Deal Close":
      return "Deal Close";
    case "Lost":
    case "Not Interested":
      return "Not Interested";
    default:
      return "Raw";
  }
}

export type ItTeamStage =
  | "Raw"
  | "Login"
  | "Finance / Bank approval"
  | "Installation"
  | "DISCOM"
  | "Subsidy";

export interface ItTeamCase {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  projectTitle: string;
  systemKw: string;
  stage: ItTeamStage;
  assignedTo: string;
  notes: string;
  noteLogs?: NoteEntry[];
  createdAt: string;
}

export type MarketingStage =
  | "Lead"
  | "Follow up"
  | "Agreement"
  | "DISCOM Work"
  | "Bank Work"
  | "Maturity"
  | "Reject";

export interface MarketingLead {
  id: string;
  name: string;
  phone: string;
  address: string;
  vertical: CrmVertical;
  projectDetails: string;
  estimatedValue: number;
  stage: MarketingStage;
  assignedTo: string;
  notes: string;
  noteLogs?: NoteEntry[];
  createdAt: string;
}

export type ServiceStage = "Raw" | "On Way" | "In Process" | "Complete" | "Refuse";

export interface ServiceTicket {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  vertical: CrmVertical;
  issueTitle: string;
  technician: string;
  stage: ServiceStage;
  notes: string;
  noteLogs?: NoteEntry[];
  createdAt: string;
}

export type AmcStage =
  | "Service Punch"
  | "Schedule Time"
  | "In Process"
  | "Resolve"
  | "Dismiss";

export interface AmcTicket {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  vertical: CrmVertical;
  planName: string;
  scheduledFor: string;
  technician: string;
  stage: AmcStage;
  notes: string;
  noteLogs?: NoteEntry[];
  createdAt: string;
}

export interface DayBookEntry {
  id: string;
  title: string;
  notes: string;
  category?: string;
  createdAt: string;
}

export type MessageFolder = "Inbox" | "Outbox" | "Draft";
export type TaskStatus = "Open" | "In Progress" | "Completed";

export interface TeamMessage {
  id: string;
  folder: MessageFolder;
  from: string;
  to: string;
  title: string;
  body: string;
  priority: "Normal" | "High" | "Urgent";
  taskStatus: TaskStatus;
  isRead: boolean;
  createdAt: string;
}

export interface ErpAccountEntry {
  id: string;
  type: "Credit" | "Debit";
  party: string;
  description: string;
  amount: number;
  mode: "Cash" | "UPI" | "Bank Transfer" | "Cheque";
  date: string;
}

export interface ErpSaleItem {
  id: string;
  invoiceNo: string;
  customerName: string;
  vertical: CrmVertical;
  itemName: string;
  qty: number;
  amount: number;
  paymentStatus: "Paid" | "Partial" | "Pending";
  date: string;
}

export interface ErpPurchaseItem {
  id: string;
  billNo: string;
  supplierName: string;
  itemName: string;
  qty: number;
  amount: number;
  status: "Paid" | "Pending";
  date: string;
}

export interface ErpInventoryItem {
  id: string;
  sku: string;
  name: string;
  category: "Solar" | "RO & Water" | "Electrical" | "Spares";
  stockQty: number;
  minStock: number;
  unitPrice: number;
  updatedAt: string;
}

export interface ErpSupplier {
  id: string;
  companyName: string;
  contactPerson: string;
  phone: string;
  city: string;
  category: string;
  gstin?: string;
}

export type StaffRole = "Admin" | "Sales" | "IT Team" | "Service" | "Accounts" | "Marketing";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  password?: string;
  role: StaffRole;
  isActive: boolean;
  createdAt: string;
}

export type AdminModuleKey =
  | "crm"
  | "erp"
  | "service"
  | "it_team"
  | "marketing"
  | "amc"
  | "overview"
  | "customers"
  | "daybook"
  | "messages"
  | "electrical";

export const ROLE_PERMISSIONS: Record<StaffRole, AdminModuleKey[]> = {
  Admin: [
    "crm",
    "erp",
    "service",
    "it_team",
    "marketing",
    "amc",
    "overview",
    "customers",
    "daybook",
    "messages",
    "electrical",
  ],
  Sales: ["crm", "customers", "daybook", "messages", "electrical"],
  "IT Team": ["it_team", "customers", "daybook", "messages"],
  Service: ["service", "amc", "customers", "daybook", "messages"],
  Accounts: ["erp", "customers", "daybook", "messages"],
  Marketing: ["marketing", "crm", "daybook", "messages"],
};
export type CrmSource =
  | "Site Survey"
  | "Quotation Download"
  | "Contact Form"
  | "WhatsApp"
  | "Manual Entry";

export interface NoteEntry {
  id: string;
  text: string;
  createdAt: string;
}

export type WorkStatus = "Work Started" | "Ongoing" | "Completed" | "Paused";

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
  noteLogs?: NoteEntry[];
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
  workStatus?: WorkStatus;
  warrantyExpiry: string;
  notes?: string;
  noteLogs?: NoteEntry[];
}

const STORAGE_KEYS = {
  SOLAR_CATEGORIES: "prigo_admin_solar_categories_v1",
  SOLAR_PRODUCTS: "prigo_admin_solar_products_v1",
  SOLAR_SHOWCASE: "prigo_admin_solar_showcase_v1",
  RO_CATEGORIES: "prigo_admin_ro_categories_v1",
  RO_PRODUCTS: "prigo_admin_ro_products_v1",
  ELECTRICAL_CATEGORIES: "prigo_admin_electrical_categories_v1",
  ELECTRICAL_PRODUCTS: "prigo_admin_electrical_products_v1",
  CRM_LEADS: "prigo_admin_crm_leads_v1",
  CUSTOMERS: "prigo_admin_registered_customers_v1",
  IT_TEAM_CASES: "prigo_admin_it_team_cases_v1",
  MARKETING_LEADS: "prigo_admin_marketing_leads_v1",
  SERVICE_TICKETS: "prigo_admin_service_tickets_v1",
  AMC_TICKETS: "prigo_admin_amc_tickets_v1",
  DAY_BOOK: "prigo_admin_day_book_v1",
  TEAM_MESSAGES: "prigo_admin_team_messages_v1",
  ERP_ACCOUNTS: "prigo_admin_erp_accounts_v1",
  ERP_SALES: "prigo_admin_erp_sales_v1",
  ERP_PURCHASES: "prigo_admin_erp_purchases_v1",
  ERP_INVENTORY: "prigo_admin_erp_inventory_v1",
  ERP_SUPPLIERS: "prigo_admin_erp_suppliers_v1",
  ADMIN_USERS: "prigo_admin_users_v1",
};

export const DEFAULT_SOLAR_CATEGORIES: SolarCategoryItem[] = [
  { id: "ongrid", name: "On-Grid Rooftop", badge: "Subsidy: ₹1,08,000", subtitle: "Zero Bill Target", isActive: true },
  { id: "offgrid", name: "Off-Grid Battery", badge: "150Ah Battery", subtitle: "24x7 Power Backup", isActive: true },
  { id: "hybrid", name: "Hybrid Solar", badge: "Smart Inverter", subtitle: "Grid + Battery", isActive: true },
  { id: "chakki", name: "Solar Atta Chakki", badge: "Zero Diesel", subtitle: "Heavy Motor VFD", isActive: true },
];

export const DEFAULT_SOLAR_SHOWCASE_PRODUCTS: SolarShowcaseProduct[] = [
  {
    id: "sol-show-1",
    name: "TATA Power / Adani 550W Mono DCR Solar Panel",
    category: "panels",
    categoryLabel: "Solar Panels",
    price: 10500,
    originalPrice: 13000,
    discount: "19% OFF",
    rating: 4.9,
    reviewsCount: 142,
    image: "/images/prod-solar-panel.jpg",
    tag: "DCR SUBSIDY",
    specs: ["550W Peak Output", "PM Surya Ghar Approved", "25-Yr Performance Warranty"],
    isActive: true,
  },
  {
    id: "sol-show-2",
    name: "Waaree Energies 540W Bifacial Dual-Glass Panel",
    category: "panels",
    categoryLabel: "Solar Panels",
    price: 11800,
    originalPrice: 14500,
    discount: "18% OFF",
    rating: 4.9,
    reviewsCount: 88,
    image: "/images/prod-solar-panel.jpg",
    tag: "TIER-1 BRAND",
    specs: ["Up to 30% Rear Gain", "Dual-Glass High Durability", "PID & Salt Mist Proof"],
    isActive: true,
  },
  {
    id: "sol-show-3",
    name: "UTL / Luminous Smart Hybrid Solar Inverter 5kVA",
    category: "inverters",
    categoryLabel: "Solar Inverters",
    price: 28500,
    originalPrice: 34000,
    discount: "16% OFF",
    rating: 4.8,
    reviewsCount: 98,
    image: "/images/prod-solar-inverter.jpg",
    tag: "HYBRID MPPT",
    specs: ["Pure Sine Wave Output", "Dual MPPT Solar Trackers", "Grid Export & Battery Backup"],
    isActive: true,
  },
  {
    id: "sol-show-4",
    name: "Nextbrio High-Torque Solar VFD Drive (Atta Chakki)",
    category: "accessories",
    categoryLabel: "VFD Controllers",
    price: 18500,
    originalPrice: 24000,
    discount: "23% OFF",
    rating: 4.9,
    reviewsCount: 74,
    image: "/images/prod-vfd.jpg",
    tag: "ATTA CHAKKI VFD",
    specs: ["Runs 7.5 to 15 HP Motors", "Zero Diesel Operation", "Soft Starter Built-in"],
    isActive: true,
  },
  {
    id: "sol-show-5",
    name: "Solar C10 Tall Tubular Battery 150Ah / 12V",
    category: "batteries",
    categoryLabel: "Solar Batteries",
    price: 14500,
    originalPrice: 18000,
    discount: "20% OFF",
    rating: 4.9,
    reviewsCount: 110,
    image: "/images/prod-solar-battery.jpg",
    tag: "150Ah DEEP CYCLE",
    specs: ["150Ah C10 Rating", "High Deep Discharge Backup", "60-Month Warranty"],
    isActive: true,
  },
];

export const DEFAULT_RO_CATEGORIES: RoCategoryItem[] = [
  { id: "domestic", name: "Domestic RO", badge: "12–15 LPH", subtitle: "Home & Kitchen Purifiers", isActive: true },
  { id: "frp", name: "FRP RO Plant", badge: "25–2000 LPH", subtitle: "Commercial & Institutional", isActive: true },
  { id: "chiller", name: "AC Chiller", badge: "1.5 & 2 Ton", subtitle: "Rapid Water Cooling", isActive: true },
  { id: "ss", name: "SS RO Plant", badge: "500–2000 LPH", subtitle: "Food & Pharma Grade SS 304", isActive: true },
  { id: "atm", name: "Water ATM", badge: "Coin & QR", subtitle: "Automated Dispensing Kiosk", isActive: true },
  { id: "bottling", name: "Bottle Filling & Capping", badge: "18 & 22 BPM", subtitle: "Automatic RFC Monoblock", isActive: true },
  { id: "pouch", name: "Pouch Packing Machine", badge: "2000+ Pouches/Hr", subtitle: "FFS Water Packaging", isActive: true },
];

export const DEFAULT_RO_PRODUCTS: RoProductItem[] = [
  {
    id: "ro-dom-aquafresh",
    categoryId: "domestic",
    title: "Aqua Fresh Domestic RO (12 to 15 LPH)",
    modelKey: "aqua_fresh",
    capacityOutput: "12 to 15 Litres / Hour",
    subtitle: "Multi-stage RO • Wall-Mount",
    price: 5000,
    brandPrices: [],
    bom: [
      { name: "RO Purification Core", spec: "High Rejection 75/100 GPD Thin Film Composite Membrane" },
      { name: "Booster Pump", spec: "Heavy-Duty 100 GPD Pure Copper Domestic Pump" },
      { name: "Pre-Filtration Tier", spec: "Spun Sediment + High Grade Granular Activated Carbon" },
      { name: "Post Treatment", spec: "Mineralizer / Copper & Alkaline Infusion Cartridge" },
      { name: "Cabinet & Storage Tank", spec: "10–12 Litre Food-Grade Anti-Bacterial ABS Body" },
      { name: "Electricals & Sensor", spec: "SMPS Power Adapter with Auto Cut-Off Float Valve" },
    ],
    isPopular: true,
    isActive: true,
    updatedAt: "2026-12-01",
  },
  {
    id: "ro-dom-aquaswift",
    categoryId: "domestic",
    title: "Aqua X Swift Domestic RO (12 to 15 LPH)",
    modelKey: "aqua_swift",
    capacityOutput: "12 to 15 Litres / Hour",
    subtitle: "High Flow • Borewell & Municipal",
    price: 5000,
    brandPrices: [],
    bom: [
      { name: "RO Purification Core", spec: "High Rejection 75/100 GPD Thin Film Composite Membrane" },
      { name: "Booster Pump", spec: "Heavy-Duty 100 GPD Pure Copper Domestic Pump" },
      { name: "Pre-Filtration Tier", spec: "Spun Sediment + High Grade Granular Activated Carbon" },
      { name: "Post Treatment", spec: "Mineralizer / Copper & Alkaline Infusion Cartridge" },
      { name: "Cabinet & Storage Tank", spec: "10–12 Litre Food-Grade Anti-Bacterial ABS Body" },
      { name: "Electricals & Sensor", spec: "SMPS Power Adapter with Auto Cut-Off Float Valve" },
    ],
    isPopular: false,
    isActive: true,
    updatedAt: "2026-12-01",
  },
  {
    id: "ro-dom-nexus",
    categoryId: "domestic",
    title: "Nexus Domestic RO (12 to 15 LPH)",
    modelKey: "nexus",
    capacityOutput: "12 to 15 Litres / Hour",
    subtitle: "Mineral Booster • TDS Controller",
    price: 6000,
    brandPrices: [],
    bom: [
      { name: "RO Purification Core", spec: "High Rejection 75/100 GPD Thin Film Composite Membrane" },
      { name: "Booster Pump", spec: "Heavy-Duty 100 GPD Pure Copper Domestic Pump" },
      { name: "Pre-Filtration Tier", spec: "Spun Sediment + High Grade Granular Activated Carbon" },
      { name: "Post Treatment", spec: "Mineralizer / Copper & Alkaline Infusion Cartridge" },
      { name: "Cabinet & Storage Tank", spec: "10–12 Litre Food-Grade Anti-Bacterial ABS Body" },
      { name: "Electricals & Sensor", spec: "SMPS Power Adapter with Auto Cut-Off Float Valve" },
    ],
    isPopular: false,
    isActive: true,
    updatedAt: "2026-12-01",
  },
  {
    id: "ro-dom-piopure",
    categoryId: "domestic",
    title: "Piopure Domestic RO (12 to 15 LPH)",
    modelKey: "piopure",
    capacityOutput: "12 to 15 Litres / Hour",
    subtitle: "RO + UV + UF • Premium Finish",
    price: 6500,
    brandPrices: [],
    bom: [
      { name: "RO Purification Core", spec: "High Rejection 75/100 GPD Thin Film Composite Membrane" },
      { name: "Booster Pump", spec: "Heavy-Duty 100 GPD Pure Copper Domestic Pump" },
      { name: "Pre-Filtration Tier", spec: "Spun Sediment + High Grade Granular Activated Carbon" },
      { name: "Post Treatment", spec: "Mineralizer / Copper & Alkaline Infusion Cartridge" },
      { name: "Cabinet & Storage Tank", spec: "10–12 Litre Food-Grade Anti-Bacterial ABS Body" },
      { name: "Electricals & Sensor", spec: "SMPS Power Adapter with Auto Cut-Off Float Valve" },
    ],
    isPopular: false,
    isActive: true,
    updatedAt: "2026-12-01",
  },
  {
    id: "ro-frp-25",
    categoryId: "frp",
    title: "25 LPH FRP Plant",
    modelKey: "25lph_frp",
    capacityOutput: "25 Litres / Hour",
    subtitle: "Small Offices & Clinics",
    price: 15000,
    brandPrices: [],
    bom: [
      { name: "High-Pressure Pump", spec: "Vertical Multistage High-Pressure Industrial Pump" },
      { name: "RO Membrane Core", spec: "Dow Filmtec / Toray High Salt Rejection TFC Membranes" },
      { name: "Pre-Treatment Dual Columns", spec: "Dual FRP Pressure Vessels with Sand & Activated Carbon Media" },
      { name: "Structural Skid", spec: "Heavy-Duty Corrosion-Resistant Powder Coated MS Skid" },
      { name: "Dosing & Pre-Filter", spec: "Automatic Chemical Antiscalant Dosing & 5-Micron Spun Housing" },
      { name: "Control Panel", spec: "Automatic RO Control Panel with Low & High Pressure Switches" },
    ],
    isActive: true,
    updatedAt: "2026-12-01",
  },
  {
    id: "ro-frp-50",
    categoryId: "frp",
    title: "50 LPH FRP RO Plant",
    modelKey: "50lph_frp",
    capacityOutput: "50 Litres / Hour",
    subtitle: "Schools & Hostels",
    price: 30000,
    brandPrices: [],
    bom: [
      { name: "High-Pressure Pump", spec: "Vertical Multistage High-Pressure Industrial Pump" },
      { name: "RO Membrane Core", spec: "Dow Filmtec / Toray High Salt Rejection TFC Membranes" },
      { name: "Pre-Treatment Dual Columns", spec: "Dual FRP Pressure Vessels with Sand & Activated Carbon Media" },
      { name: "Structural Skid", spec: "Heavy-Duty Corrosion-Resistant Powder Coated MS Skid" },
      { name: "Dosing & Pre-Filter", spec: "Automatic Chemical Antiscalant Dosing & 5-Micron Spun Housing" },
      { name: "Control Panel", spec: "Automatic RO Control Panel with Low & High Pressure Switches" },
    ],
    isActive: true,
    updatedAt: "2026-12-01",
  },
  {
    id: "ro-frp-100",
    categoryId: "frp",
    title: "100 LPH FRP RO Plant",
    modelKey: "100lph_frp",
    capacityOutput: "100 Litres / Hour",
    subtitle: "Hotels & Institutions",
    price: 45000,
    brandPrices: [],
    bom: [
      { name: "High-Pressure Pump", spec: "Vertical Multistage High-Pressure Industrial Pump" },
      { name: "RO Membrane Core", spec: "Dow Filmtec / Toray High Salt Rejection TFC Membranes" },
      { name: "Pre-Treatment Dual Columns", spec: "Dual FRP Pressure Vessels with Sand & Activated Carbon Media" },
      { name: "Structural Skid", spec: "Heavy-Duty Corrosion-Resistant Powder Coated MS Skid" },
      { name: "Dosing & Pre-Filter", spec: "Automatic Chemical Antiscalant Dosing & 5-Micron Spun Housing" },
      { name: "Control Panel", spec: "Automatic RO Control Panel with Low & High Pressure Switches" },
    ],
    isActive: true,
    updatedAt: "2026-12-01",
  },
  {
    id: "ro-frp-250",
    categoryId: "frp",
    title: "250 LPH FRP RO Plant",
    modelKey: "250lph_frp",
    capacityOutput: "250 Litres / Hour",
    subtitle: "Small Jar Water Business",
    price: 65000,
    brandPrices: [],
    bom: [
      { name: "High-Pressure Pump", spec: "Vertical Multistage High-Pressure Industrial Pump" },
      { name: "RO Membrane Core", spec: "Dow Filmtec / Toray High Salt Rejection TFC Membranes" },
      { name: "Pre-Treatment Dual Columns", spec: "Dual FRP Pressure Vessels with Sand & Activated Carbon Media" },
      { name: "Structural Skid", spec: "Heavy-Duty Corrosion-Resistant Powder Coated MS Skid" },
      { name: "Dosing & Pre-Filter", spec: "Automatic Chemical Antiscalant Dosing & 5-Micron Spun Housing" },
      { name: "Control Panel", spec: "Automatic RO Control Panel with Low & High Pressure Switches" },
    ],
    isActive: true,
    updatedAt: "2026-12-01",
  },
  {
    id: "ro-frp-500",
    categoryId: "frp",
    title: "500 LPH FRP RO Plant",
    modelKey: "500lph_frp",
    capacityOutput: "500 Litres / Hour",
    subtitle: "Most Popular Commercial Plant",
    price: 75000,
    brandPrices: [],
    bom: [
      { name: "High-Pressure Pump", spec: "Vertical Multistage High-Pressure Industrial Pump" },
      { name: "RO Membrane Core", spec: "Dow Filmtec / Toray High Salt Rejection TFC Membranes" },
      { name: "Pre-Treatment Dual Columns", spec: "Dual FRP Pressure Vessels with Sand & Activated Carbon Media" },
      { name: "Structural Skid", spec: "Heavy-Duty Corrosion-Resistant Powder Coated MS Skid" },
      { name: "Dosing & Pre-Filter", spec: "Automatic Chemical Antiscalant Dosing & 5-Micron Spun Housing" },
      { name: "Control Panel", spec: "Automatic RO Control Panel with Low & High Pressure Switches" },
    ],
    isPopular: true,
    isActive: true,
    updatedAt: "2026-12-01",
  },
  {
    id: "ro-frp-1000",
    categoryId: "frp",
    title: "1000 LPH FRP RO Plant",
    modelKey: "1000lph_frp",
    capacityOutput: "1,000 Litres / Hour",
    subtitle: "Industrial Water Supply",
    price: 105000,
    brandPrices: [],
    bom: [
      { name: "High-Pressure Pump", spec: "Vertical Multistage High-Pressure Industrial Pump" },
      { name: "RO Membrane Core", spec: "Dow Filmtec / Toray High Salt Rejection TFC Membranes" },
      { name: "Pre-Treatment Dual Columns", spec: "Dual FRP Pressure Vessels with Sand & Activated Carbon Media" },
      { name: "Structural Skid", spec: "Heavy-Duty Corrosion-Resistant Powder Coated MS Skid" },
      { name: "Dosing & Pre-Filter", spec: "Automatic Chemical Antiscalant Dosing & 5-Micron Spun Housing" },
      { name: "Control Panel", spec: "Automatic RO Control Panel with Low & High Pressure Switches" },
    ],
    isActive: true,
    updatedAt: "2026-12-01",
  },
  {
    id: "ro-frp-1500",
    categoryId: "frp",
    title: "1500 LPH FRP RO Plant",
    modelKey: "1500lph_frp",
    capacityOutput: "1,500 Litres / Hour",
    subtitle: "High Output Packaging",
    price: 145000,
    brandPrices: [],
    bom: [
      { name: "High-Pressure Pump", spec: "Vertical Multistage High-Pressure Industrial Pump" },
      { name: "RO Membrane Core", spec: "Dow Filmtec / Toray High Salt Rejection TFC Membranes" },
      { name: "Pre-Treatment Dual Columns", spec: "Dual FRP Pressure Vessels with Sand & Activated Carbon Media" },
      { name: "Structural Skid", spec: "Heavy-Duty Corrosion-Resistant Powder Coated MS Skid" },
      { name: "Dosing & Pre-Filter", spec: "Automatic Chemical Antiscalant Dosing & 5-Micron Spun Housing" },
      { name: "Control Panel", spec: "Automatic RO Control Panel with Low & High Pressure Switches" },
    ],
    isActive: true,
    updatedAt: "2026-12-01",
  },
  {
    id: "ro-frp-2000",
    categoryId: "frp",
    title: "2000 LPH FRP RO Plant",
    modelKey: "2000lph_frp",
    capacityOutput: "2,000 Litres / Hour",
    subtitle: "Heavy Commercial Bottling",
    price: 195000,
    brandPrices: [],
    bom: [
      { name: "High-Pressure Pump", spec: "Vertical Multistage High-Pressure Industrial Pump" },
      { name: "RO Membrane Core", spec: "Dow Filmtec / Toray High Salt Rejection TFC Membranes" },
      { name: "Pre-Treatment Dual Columns", spec: "Dual FRP Pressure Vessels with Sand & Activated Carbon Media" },
      { name: "Structural Skid", spec: "Heavy-Duty Corrosion-Resistant Powder Coated MS Skid" },
      { name: "Dosing & Pre-Filter", spec: "Automatic Chemical Antiscalant Dosing & 5-Micron Spun Housing" },
      { name: "Control Panel", spec: "Automatic RO Control Panel with Low & High Pressure Switches" },
    ],
    isActive: true,
    updatedAt: "2026-12-01",
  },
  {
    id: "ro-chiller-1.5",
    categoryId: "chiller",
    title: "AC Chiller (1.5 Ton)",
    modelKey: "chiller_1_5",
    capacityOutput: "150 to 200 Litres / Hour Rapid Cooling",
    subtitle: "SS 304 Tank • Pure Copper Coils",
    price: 42000,
    brandPrices: [
      { brandId: "Speed", brandName: "Speed", price: 42000 },
      { brandId: "Lancer", brandName: "Lancer", price: 42000 },
      { brandId: "Spoda", brandName: "Spoda", price: 42000 },
      { brandId: "Spitzer", brandName: "Spitzer", price: 42000 },
      { brandId: "Commander", brandName: "Commander", price: 42000 },
    ],
    bom: [
      { name: "Refrigeration Compressor", spec: "Heavy-Duty Rotary Compressor" },
      { name: "Cooling Tank", spec: "Food-Grade Stainless Steel 304 Insulated Cooling Chamber" },
      { name: "Cooling Coils", spec: "High Heat Exchange Pure Copper Submerged Cooling Coils" },
      { name: "Cabinet Structure", spec: "Corrosion-Proof Heavy-Duty Industrial Powder-Coated Body" },
      { name: "Circulation Pump", spec: "High Flow Continuous Water Circulation Booster Pump" },
      { name: "Thermostat & Safety", spec: "Digital Temperature Controller (10°C to 15°C) & Overload Trip" },
    ],
    isActive: true,
    updatedAt: "2026-12-01",
  },
  {
    id: "ro-chiller-2",
    categoryId: "chiller",
    title: "AC Chiller (2 Ton)",
    modelKey: "chiller_2",
    capacityOutput: "250 to 350 Litres / Hour Heavy-Duty Cooling",
    subtitle: "Heavy Commercial Cooling",
    price: 45000,
    brandPrices: [
      { brandId: "Speed", brandName: "Speed", price: 45000 },
      { brandId: "Lancer", brandName: "Lancer", price: 45000 },
      { brandId: "Spoda", brandName: "Spoda", price: 45000 },
      { brandId: "Spitzer", brandName: "Spitzer", price: 45000 },
      { brandId: "Commander", brandName: "Commander", price: 45000 },
    ],
    bom: [
      { name: "Refrigeration Compressor", spec: "Heavy-Duty Rotary Compressor" },
      { name: "Cooling Tank", spec: "Food-Grade Stainless Steel 304 Insulated Cooling Chamber" },
      { name: "Cooling Coils", spec: "High Heat Exchange Pure Copper Submerged Cooling Coils" },
      { name: "Cabinet Structure", spec: "Corrosion-Proof Heavy-Duty Industrial Powder-Coated Body" },
      { name: "Circulation Pump", spec: "High Flow Continuous Water Circulation Booster Pump" },
      { name: "Thermostat & Safety", spec: "Digital Temperature Controller (10°C to 15°C) & Overload Trip" },
    ],
    isActive: true,
    updatedAt: "2026-12-01",
  },
  {
    id: "ro-ss-500",
    categoryId: "ss",
    title: "500 LPH SS RO Plant",
    modelKey: "500lph_ss",
    capacityOutput: "500 Litres / Hour (Food & Pharma Grade)",
    subtitle: "All-SS 304 Sanitary Skid",
    price: 145000,
    brandPrices: [],
    bom: [
      { name: "High-Pressure Pump", spec: "Sanitary Stainless Steel 304 Multistage High-Pressure Pump" },
      { name: "RO Membranes & Housing", spec: "Industrial Grade TFC RO Membranes with Stainless Steel Tubes" },
      { name: "Pre-Treatment Dual Vessels", spec: "Dual SS 304 Sanitary Vessels (Quartz Sand & Activated Carbon)" },
      { name: "Skid & High-Pressure Piping", spec: "All-SS 304 Food & Pharma Grade Structural Framework & Plumbing" },
      { name: "Dosing & Cartridge Filter", spec: "SS 304 Micron Cartridge Housing & Antiscalant Chemical Dosing" },
      { name: "Automated Control Panel", spec: "Fully Automatic Panel with Digital Rotameters & Pressure Gauges" },
    ],
    isActive: true,
    updatedAt: "2026-12-01",
  },
  {
    id: "ro-ss-1000",
    categoryId: "ss",
    title: "1000 LPH Stainless Steel RO Plant",
    modelKey: "1000lph_ss",
    capacityOutput: "1,000 Litres / Hour (Sanitary Industrial Output)",
    subtitle: "ISI Bottling Standard",
    price: 175000,
    brandPrices: [],
    bom: [
      { name: "High-Pressure Pump", spec: "Sanitary Stainless Steel 304 Multistage High-Pressure Pump" },
      { name: "RO Membranes & Housing", spec: "Industrial Grade TFC RO Membranes with Stainless Steel Tubes" },
      { name: "Pre-Treatment Dual Vessels", spec: "Dual SS 304 Sanitary Vessels (Quartz Sand & Activated Carbon)" },
      { name: "Skid & High-Pressure Piping", spec: "All-SS 304 Food & Pharma Grade Structural Framework & Plumbing" },
      { name: "Dosing & Cartridge Filter", spec: "SS 304 Micron Cartridge Housing & Antiscalant Chemical Dosing" },
      { name: "Automated Control Panel", spec: "Fully Automatic Panel with Digital Rotameters & Pressure Gauges" },
    ],
    isPopular: true,
    isActive: true,
    updatedAt: "2026-12-01",
  },
  {
    id: "ro-ss-2000",
    categoryId: "ss",
    title: "2000 LPH Stainless Steel RO Plant",
    modelKey: "2000lph_ss",
    capacityOutput: "2,000 Litres / Hour (High-Capacity SS Facility)",
    subtitle: "Large Beverage & Pharma",
    price: 265000,
    brandPrices: [],
    bom: [
      { name: "High-Pressure Pump", spec: "Sanitary Stainless Steel 304 Multistage High-Pressure Pump" },
      { name: "RO Membranes & Housing", spec: "Industrial Grade TFC RO Membranes with Stainless Steel Tubes" },
      { name: "Pre-Treatment Dual Vessels", spec: "Dual SS 304 Sanitary Vessels (Quartz Sand & Activated Carbon)" },
      { name: "Skid & High-Pressure Piping", spec: "All-SS 304 Food & Pharma Grade Structural Framework & Plumbing" },
      { name: "Dosing & Cartridge Filter", spec: "SS 304 Micron Cartridge Housing & Antiscalant Chemical Dosing" },
      { name: "Automated Control Panel", spec: "Fully Automatic Panel with Digital Rotameters & Pressure Gauges" },
    ],
    isActive: true,
    updatedAt: "2026-12-01",
  },
  {
    id: "ro-atm-coin",
    categoryId: "atm",
    title: "ATM Coin Reader only",
    modelKey: "atm_coin",
    capacityOutput: "Automated Coin Operated Pure Water Dispensing",
    subtitle: "Accepts ₹1, ₹2, ₹5, ₹10 Coins",
    price: 18500,
    brandPrices: [],
    bom: [
      { name: "Dispensing Housing", spec: "Weatherproof Heavy Stainless Steel 304 Locking Kiosk" },
      { name: "Dispensing Solenoid Valve", spec: "High-Precision 12V/24V Food Grade Water Solenoid Valve" },
      { name: "Flow Measurement", spec: "Digital Pulse Hall-Effect Calibrated Water Flow Meter" },
      { name: "Audio & Visual Interface", spec: "Multi-Language Voice Prompt System & 16x2 Backlit LCD Screen" },
      { name: "Storage Interface", spec: "Direct RO Plant Integration Inlet with Low Level Float Sensor" },
      { name: "Payment Mechanism", spec: "Anti-Tamper Coin Acceptor (Accepts Rs. 1, 2, 5, 10 & Tokens)" },
    ],
    isActive: true,
    updatedAt: "2026-12-01",
  },
  {
    id: "ro-atm-qr",
    categoryId: "atm",
    title: "ATM Coin + QR Reader",
    modelKey: "atm_coin_qr",
    capacityOutput: "Dual Payment (Coin + Dynamic UPI QR) Dispensing",
    subtitle: "Coin + Dynamic UPI QR",
    price: 25500,
    brandPrices: [],
    bom: [
      { name: "Dispensing Housing", spec: "Weatherproof Heavy Stainless Steel 304 Locking Kiosk" },
      { name: "Dispensing Solenoid Valve", spec: "High-Precision 12V/24V Food Grade Water Solenoid Valve" },
      { name: "Flow Measurement", spec: "Digital Pulse Hall-Effect Calibrated Water Flow Meter" },
      { name: "Audio & Visual Interface", spec: "Multi-Language Voice Prompt System & 16x2 Backlit LCD Screen" },
      { name: "Storage Interface", spec: "Direct RO Plant Integration Inlet with Low Level Float Sensor" },
      { name: "Payment Mechanism", spec: "Dual Interface: Coin Acceptor + Dynamic UPI QR Screen" },
    ],
    isPopular: true,
    isActive: true,
    updatedAt: "2026-12-01",
  },
  {
    id: "ro-bottle-18",
    categoryId: "bottling",
    title: "18 BPM Bottle Filling & Capping Machine",
    modelKey: "bottle_18",
    capacityOutput: "18 Bottles / Minute (~1,080 Bottles / Hour)",
    subtitle: "Automatic RFC Monoblock",
    price: 180000,
    brandPrices: [
      { brandId: "Crown", brandName: "Crown", price: 180000 },
      { brandId: "Chaitra", brandName: "Chaitra", price: 180000 },
    ],
    bom: [
      { name: "RFC Monoblock Assembly", spec: "Monoblock Rotary/Linear Rinsing, Filling & Capping" },
      { name: "Filling Valves", spec: "SS 304 Sanitary Volumetric Zero-Drip Diving Liquid Nozzles" },
      { name: "Cap Feeding & Sealing", spec: "Vibratory Cap Elevator & Torque Controlled Screw Capping Heads" },
      { name: "Structural Framework", spec: "Heavy Stainless Steel 304 Body Structure with Safety Enclosure" },
      { name: "Conveyor System", spec: "Motorized Slat Chain Conveyor with Guide Rails" },
      { name: "Automation & Controls", spec: "Touchscreen PLC Control System with Variable Speed Drive" },
    ],
    isActive: true,
    updatedAt: "2026-12-01",
  },
  {
    id: "ro-bottle-22",
    categoryId: "bottling",
    title: "22 BPM Bottle Filling & Capping Machine",
    modelKey: "bottle_22",
    capacityOutput: "22 Bottles / Minute (~1,320 Bottles / Hour)",
    subtitle: "High-Speed PLC RFC",
    price: 235000,
    brandPrices: [
      { brandId: "Crown", brandName: "Crown", price: 235000 },
      { brandId: "Chaitra", brandName: "Chaitra", price: 235000 },
    ],
    bom: [
      { name: "RFC Monoblock Assembly", spec: "Monoblock Rotary/Linear Rinsing, Filling & Capping" },
      { name: "Filling Valves", spec: "SS 304 Sanitary Volumetric Zero-Drip Diving Liquid Nozzles" },
      { name: "Cap Feeding & Sealing", spec: "Vibratory Cap Elevator & Torque Controlled Screw Capping Heads" },
      { name: "Structural Framework", spec: "Heavy Stainless Steel 304 Body Structure with Safety Enclosure" },
      { name: "Conveyor System", spec: "Motorized Slat Chain Conveyor with Guide Rails" },
      { name: "Automation & Controls", spec: "Touchscreen PLC Control System with Variable Speed Drive" },
    ],
    isActive: true,
    updatedAt: "2026-12-01",
  },
  {
    id: "ro-pouch-1",
    categoryId: "pouch",
    title: "Pouch Packing Machine",
    modelKey: "pouch_machine",
    capacityOutput: "2,000 to 2,500 Pouches / Hour (200ml to 250ml)",
    subtitle: "UV Sterilized FFS Machine",
    price: 120000,
    brandPrices: [
      { brandId: "Crown", brandName: "Crown", price: 120000 },
      { brandId: "Chaitra", brandName: "Chaitra", price: 120000 },
    ],
    bom: [
      { name: "FFS Mechanism", spec: "Form, Fill & Seal Continuous Motion Machine" },
      { name: "Film Feeding", spec: "Motorized Roll Film Unwinding with Photocell Sensor" },
      { name: "Film Sterilization", spec: "Inbuilt Ultraviolet (UV) Tube for Packaging Film Disinfection" },
      { name: "Dosing System", spec: "Positive Displacement Adjustable Piston Injection Dosing" },
      { name: "Sealing Jaws", spec: "Pneumatic / Mechanical Vertical & Horizontal Heated Sealing" },
      { name: "Structural Body", spec: "Heavy Cast Iron / MS Frame with Stainless Steel Outer Cladding" },
    ],
    isActive: true,
    updatedAt: "2026-12-01",
  },
];

export const DEFAULT_ELECTRICAL_CATEGORIES: ElectricalCategoryItem[] = [
  { id: "ac", name: "AIR CONDITIONERS", tagline: "Cool comfort, all season.", ctaText: "Explore ACs", image: "/images/review-ac.jpg", isActive: true },
  { id: "refrigerators", name: "REFRIGERATORS", tagline: "Freshness that lasts.", ctaText: "Explore Refrigerators", image: "/images/card-appliances.jpg", isActive: true },
  { id: "washing", name: "WASHING MACHINES", tagline: "Care made effortless.", ctaText: "Explore Washing Machines", image: "/images/service-appliance.jpg", isActive: true },
  { id: "coolers", name: "AIR COOLERS", tagline: "A refreshing way to beat the heat.", ctaText: "Explore Coolers", image: "/images/card-appliances.jpg", isActive: true },
  { id: "electrical", name: "ELECTRICAL ESSENTIALS", tagline: "The essentials that power your home.", ctaText: "Explore Electricals", image: "/images/vertical-electric.jpg", isActive: true },
];

export const DEFAULT_ELECTRICAL_PRODUCTS: ElectricalProductItem[] = [
  {
    id: "elec-1",
    name: "Premium Inverter Split AC 1.5 Ton (5-Star)",
    categoryId: "ac",
    categoryLabel: "AIR CONDITIONERS",
    price: 34990,
    originalPrice: 42990,
    discount: "19% OFF",
    rating: 4.8,
    reviewsCount: 164,
    image: "/images/review-ac.jpg",
    tag: "5-STAR RATED",
    specs: ["100% Copper Condenser", "Dual Inverter Compressor", "PM 2.5 Air Filter"],
    isActive: true,
    updatedAt: "2026-12-01",
  },
  {
    id: "elec-2",
    name: "Double Door Frost-Free Refrigerator 260L",
    categoryId: "refrigerators",
    categoryLabel: "REFRIGERATORS",
    price: 28499,
    originalPrice: 32999,
    discount: "14% OFF",
    rating: 4.7,
    reviewsCount: 112,
    image: "/images/card-appliances.jpg",
    tag: "POPULAR",
    specs: ["Multi-Air Flow Cooling", "Convertible Zone", "Inverter Linear Tech"],
    isActive: true,
    updatedAt: "2026-12-01",
  },
  {
    id: "elec-3",
    name: "Front Load Washing Machine — 8kg AI Direct Drive",
    categoryId: "washing",
    categoryLabel: "WASHING MACHINES",
    price: 31990,
    originalPrice: 37990,
    discount: "16% OFF",
    rating: 4.8,
    reviewsCount: 145,
    image: "/images/service-appliance.jpg",
    tag: "AI DIRECT DRIVE",
    specs: ["Steam Hygiene Wash", "1400 RPM TurboSpin", "Smart Diagnosis"],
    isActive: true,
    updatedAt: "2026-12-01",
  },
  {
    id: "elec-4",
    name: "Powerful Desert Air Cooler 70L High-Airflow",
    categoryId: "coolers",
    categoryLabel: "AIR COOLERS",
    price: 11499,
    originalPrice: 14999,
    discount: "23% OFF",
    rating: 4.6,
    reviewsCount: 89,
    image: "/images/card-appliances.jpg",
    tag: "HIGH AIRFLOW",
    specs: ["Honeycomb Cooling Pads", "4-Way Air Deflection", "Inverter Compatible"],
    isActive: true,
    updatedAt: "2026-12-01",
  },
];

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
    window.dispatchEvent(new CustomEvent("prigo-store-updated", { detail: { key } }));
  } catch (err) {
    console.error("Failed to save to localStorage:", err);
  }
}

export function getSolarCategories(): SolarCategoryItem[] {
  return safeRead<SolarCategoryItem[]>(STORAGE_KEYS.SOLAR_CATEGORIES, DEFAULT_SOLAR_CATEGORIES);
}

export function saveSolarCategories(items: SolarCategoryItem[]): void {
  safeWrite(STORAGE_KEYS.SOLAR_CATEGORIES, items);
}

export function resetSolarCategories(): SolarCategoryItem[] {
  saveSolarCategories(DEFAULT_SOLAR_CATEGORIES);
  return DEFAULT_SOLAR_CATEGORIES;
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

export function getSolarShowcaseProducts(): SolarShowcaseProduct[] {
  return safeRead<SolarShowcaseProduct[]>(STORAGE_KEYS.SOLAR_SHOWCASE, DEFAULT_SOLAR_SHOWCASE_PRODUCTS);
}

export function saveSolarShowcaseProducts(items: SolarShowcaseProduct[]): void {
  safeWrite(STORAGE_KEYS.SOLAR_SHOWCASE, items);
}

export function resetSolarShowcaseProducts(): SolarShowcaseProduct[] {
  saveSolarShowcaseProducts(DEFAULT_SOLAR_SHOWCASE_PRODUCTS);
  return DEFAULT_SOLAR_SHOWCASE_PRODUCTS;
}

export function getRoCategories(): RoCategoryItem[] {
  return safeRead<RoCategoryItem[]>(STORAGE_KEYS.RO_CATEGORIES, DEFAULT_RO_CATEGORIES);
}

export function saveRoCategories(items: RoCategoryItem[]): void {
  safeWrite(STORAGE_KEYS.RO_CATEGORIES, items);
}

export function resetRoCategories(): RoCategoryItem[] {
  saveRoCategories(DEFAULT_RO_CATEGORIES);
  return DEFAULT_RO_CATEGORIES;
}

export function getRoProducts(): RoProductItem[] {
  return safeRead<RoProductItem[]>(STORAGE_KEYS.RO_PRODUCTS, DEFAULT_RO_PRODUCTS);
}

export function saveRoProducts(items: RoProductItem[]): void {
  safeWrite(STORAGE_KEYS.RO_PRODUCTS, items);
}

export function resetRoProducts(): RoProductItem[] {
  saveRoProducts(DEFAULT_RO_PRODUCTS);
  return DEFAULT_RO_PRODUCTS;
}

export function getElectricalCategories(): ElectricalCategoryItem[] {
  return safeRead<ElectricalCategoryItem[]>(STORAGE_KEYS.ELECTRICAL_CATEGORIES, DEFAULT_ELECTRICAL_CATEGORIES);
}

export function saveElectricalCategories(items: ElectricalCategoryItem[]): void {
  safeWrite(STORAGE_KEYS.ELECTRICAL_CATEGORIES, items);
}

export function resetElectricalCategories(): ElectricalCategoryItem[] {
  saveElectricalCategories(DEFAULT_ELECTRICAL_CATEGORIES);
  return DEFAULT_ELECTRICAL_CATEGORIES;
}

export function getElectricalProducts(): ElectricalProductItem[] {
  return safeRead<ElectricalProductItem[]>(STORAGE_KEYS.ELECTRICAL_PRODUCTS, DEFAULT_ELECTRICAL_PRODUCTS);
}

export function saveElectricalProducts(items: ElectricalProductItem[]): void {
  safeWrite(STORAGE_KEYS.ELECTRICAL_PRODUCTS, items);
}

export function resetElectricalProducts(): ElectricalProductItem[] {
  saveElectricalProducts(DEFAULT_ELECTRICAL_PRODUCTS);
  return DEFAULT_ELECTRICAL_PRODUCTS;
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

export function createNoteEntry(text: string): NoteEntry {
  return {
    id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    text: text.trim(),
    createdAt: new Date().toISOString(),
  };
}

export function formatNoteTimestamp(isoOrDate: string): string {
  const d = new Date(isoOrDate);
  if (Number.isNaN(d.getTime())) return isoOrDate;
  return d.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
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
  noteLogs?: NoteEntry[];
  workStatus?: WorkStatus;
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
  const initialNoteLogs: NoteEntry[] = payload.noteLogs?.length
    ? [...payload.noteLogs]
    : payload.notes?.trim()
    ? [createNoteEntry(payload.notes.trim())]
    : [];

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
    workStatus: payload.workStatus || "Work Started",
    warrantyExpiry: new Date(
      new Date().setFullYear(new Date().getFullYear() + 1)
    )
      .toISOString()
      .split("T")[0],
    notes: payload.notes || "Auto-registered via website quotation/survey.",
    noteLogs: initialNoteLogs,
  };
  saveRegisteredCustomers([newCustomer, ...existing]);
  return newCustomer;
}

export const DEFAULT_IT_TEAM_CASES: ItTeamCase[] = [
  {
    id: "it-201",
    customerName: "Ramesh Kumar Pandey",
    phone: "9936112233",
    address: "Ward 12, Kasia, Kushinagar, UP",
    projectTitle: "3 kW On-Grid Rooftop Solar (Luminous Solar)",
    systemKw: "3 kW",
    stage: "Subsidy",
    assignedTo: "IT & Portal Desk",
    notes: "PM Surya Ghar portal uploaded, subsidy claim verified.",
    noteLogs: [],
    createdAt: "2026-11-18",
  },
  {
    id: "it-202",
    customerName: "Rajesh Verma",
    phone: "9839124567",
    address: "Kasia, Kushinagar, UP",
    projectTitle: "3 kW On-Grid Rooftop Solar (Amric Solar)",
    systemKw: "3 kW",
    stage: "Finance / Bank approval",
    assignedTo: "Er. Amit Tiwari",
    notes: "JanSamarth loan application submitted to SBI Kasia.",
    noteLogs: [],
    createdAt: "2026-11-28",
  },
  {
    id: "it-203",
    customerName: "Suresh Prasad",
    phone: "9415667788",
    address: "Deoria Road, Kasia, Kushinagar, UP",
    projectTitle: "5 kW Off-Grid Solar System",
    systemKw: "5 kW",
    stage: "Installation",
    assignedTo: "Field Tech Team",
    notes: "GI structure mounted, inverter wiring in progress.",
    noteLogs: [],
    createdAt: "2026-11-29",
  },
];

export const DEFAULT_MARKETING_LEADS: MarketingLead[] = [
  {
    id: "mkt-301",
    name: "Kisan Agro Cold Storage",
    phone: "9839445511",
    address: "Fazilnagar, Kushinagar, UP",
    vertical: "Solar",
    projectDetails: "15 kW Commercial Solar Plant + VFD",
    estimatedValue: 475000,
    stage: "Agreement",
    assignedTo: "Vikram Singh",
    notes: "Commercial proposal signed, advance cheque scheduled.",
    noteLogs: [],
    createdAt: "2026-11-26",
  },
  {
    id: "mkt-302",
    name: "Gyanoday Public School",
    phone: "9451223344",
    address: "Padrauna, Kushinagar, UP",
    vertical: "RO & Water",
    projectDetails: "500 LPH FRP RO Plant + 2 Ton Chiller",
    estimatedValue: 120000,
    stage: "Follow up",
    assignedTo: "Prakash Gupta",
    notes: "Principal requested site visit next Monday.",
    noteLogs: [],
    createdAt: "2026-11-30",
  },
];

export function getItTeamCases(): ItTeamCase[] {
  return safeRead<ItTeamCase[]>(STORAGE_KEYS.IT_TEAM_CASES, DEFAULT_IT_TEAM_CASES);
}

export function saveItTeamCases(cases: ItTeamCase[]): void {
  safeWrite(STORAGE_KEYS.IT_TEAM_CASES, cases);
}

export function addItTeamCase(
  payload: Omit<ItTeamCase, "id" | "createdAt">
): ItTeamCase {
  const existing = getItTeamCases();
  const duplicate = existing.find(
    (c) =>
      c.phone.replace(/\D/g, "") === payload.phone.replace(/\D/g, "") &&
      c.projectTitle === payload.projectTitle
  );
  if (duplicate) return duplicate;

  const newCase: ItTeamCase = {
    ...payload,
    id: `it-${Date.now().toString().slice(-6)}`,
    createdAt: new Date().toISOString().split("T")[0],
  };
  saveItTeamCases([newCase, ...existing]);
  return newCase;
}

export function getMarketingLeads(): MarketingLead[] {
  return safeRead<MarketingLead[]>(
    STORAGE_KEYS.MARKETING_LEADS,
    DEFAULT_MARKETING_LEADS
  );
}

export function saveMarketingLeads(items: MarketingLead[]): void {
  safeWrite(STORAGE_KEYS.MARKETING_LEADS, items);
}

export const DEFAULT_SERVICE_TICKETS: ServiceTicket[] = [
  {
    id: "srv-401",
    customerName: "Ramesh Kumar Pandey",
    phone: "9936112233",
    address: "Ward 12, Kasia, Kushinagar",
    vertical: "Solar",
    issueTitle: "Inverter Wi-Fi Dongle Reconfiguration",
    technician: "Er. Amit Tiwari",
    stage: "In Process",
    notes: "Technician visited, checking router signal strength.",
    noteLogs: [],
    createdAt: "2026-12-01",
  },
  {
    id: "srv-402",
    customerName: "Vinod Jaiswal",
    phone: "9621334488",
    address: "Hata Bazar, Kushinagar",
    vertical: "RO & Water",
    issueTitle: "Water ATM Coin Sensor Calibration",
    technician: "Prakash Gupta",
    stage: "On Way",
    notes: "Spare sensor packed, reaching site by 4 PM.",
    noteLogs: [],
    createdAt: "2026-12-02",
  },
];

export const DEFAULT_AMC_TICKETS: AmcTicket[] = [
  {
    id: "amc-501",
    customerName: "Suresh Prasad",
    phone: "9415667788",
    address: "Deoria Road, Kasia, Kushinagar",
    vertical: "Solar",
    planName: "Quarterly Solar Panel & Battery Health AMC",
    scheduledFor: "2026-12-14 11:00 AM",
    technician: "Field Tech Team",
    stage: "Schedule Time",
    notes: "Distilled water top-up for 8x 150Ah batteries.",
    noteLogs: [],
    createdAt: "2026-12-01",
  },
  {
    id: "amc-502",
    customerName: "Anjali Enterprises",
    phone: "9838554433",
    address: "GIDA, Gorakhpur",
    vertical: "RO & Water",
    planName: "1000 LPH SS RO Plant Monthly Membrane CIP",
    scheduledFor: "2026-12-13 10:00 AM",
    technician: "Prakash Gupta",
    stage: "Service Punch",
    notes: "Sediment cartridge & antiscalant chemical refill due.",
    noteLogs: [],
    createdAt: "2026-12-02",
  },
];

export const DEFAULT_DAY_BOOK: DayBookEntry[] = [
  {
    id: "db-601",
    title: "DISCOM Net-Meter File Submission (Kasia Division)",
    notes: "Submitted 3 kW & 5 kW PM Surya Ghar feasibility files for 4 customers. Token numbers received.",
    category: "Operations",
    createdAt: "2026-12-12T10:30:00.000Z",
  },
  {
    id: "db-602",
    title: "RO Plant Spare Parts Dispatch",
    notes: "Dispatched 20-inch spun filters and 100 GPD booster pumps to Padrauna technician team.",
    category: "Inventory",
    createdAt: "2026-12-12T14:15:00.000Z",
  },
];

export const DEFAULT_TEAM_MESSAGES: TeamMessage[] = [
  {
    id: "msg-701",
    folder: "Inbox",
    from: "Er. Amit Tiwari (IT Team)",
    to: "Admin",
    title: "Bank Approval Pending - Rajesh Verma 3kW",
    body: "JanSamarth portal step completed. Please follow up with SBI Kasia branch manager for loan sanction.",
    priority: "High",
    taskStatus: "Open",
    isRead: false,
    createdAt: "2026-12-12T09:45:00.000Z",
  },
  {
    id: "msg-702",
    folder: "Outbox",
    from: "Admin",
    to: "Prakash Gupta (RO Service)",
    title: "Complete Hata Bazar Water ATM Calibration",
    body: "Please complete coin + QR calibration today and upload confirmation note in Service tab.",
    priority: "Normal",
    taskStatus: "In Progress",
    isRead: true,
    createdAt: "2026-12-12T11:20:00.000Z",
  },
];

export function getServiceTickets(): ServiceTicket[] {
  return safeRead<ServiceTicket[]>(STORAGE_KEYS.SERVICE_TICKETS, DEFAULT_SERVICE_TICKETS);
}

export function saveServiceTickets(items: ServiceTicket[]): void {
  safeWrite(STORAGE_KEYS.SERVICE_TICKETS, items);
}

export function getAmcTickets(): AmcTicket[] {
  return safeRead<AmcTicket[]>(STORAGE_KEYS.AMC_TICKETS, DEFAULT_AMC_TICKETS);
}

export function saveAmcTickets(items: AmcTicket[]): void {
  safeWrite(STORAGE_KEYS.AMC_TICKETS, items);
}

export function getDayBookEntries(): DayBookEntry[] {
  return safeRead<DayBookEntry[]>(STORAGE_KEYS.DAY_BOOK, DEFAULT_DAY_BOOK);
}

export function saveDayBookEntries(items: DayBookEntry[]): void {
  safeWrite(STORAGE_KEYS.DAY_BOOK, items);
}

export function getTeamMessages(): TeamMessage[] {
  return safeRead<TeamMessage[]>(STORAGE_KEYS.TEAM_MESSAGES, DEFAULT_TEAM_MESSAGES);
}

export function saveTeamMessages(items: TeamMessage[]): void {
  safeWrite(STORAGE_KEYS.TEAM_MESSAGES, items);
}

export const DEFAULT_ERP_ACCOUNTS: ErpAccountEntry[] = [
  {
    id: "acc-1",
    type: "Credit",
    party: "Ramesh Kumar Pandey",
    description: "3 kW On-Grid Solar Final Payment",
    amount: 175000,
    mode: "Bank Transfer",
    date: "2026-12-01",
  },
  {
    id: "acc-2",
    type: "Debit",
    party: "Waaree Energies Distributor",
    description: "550W Mono PERC Panels Batch #14",
    amount: 145000,
    mode: "Bank Transfer",
    date: "2026-12-02",
  },
];

export const DEFAULT_ERP_SALES: ErpSaleItem[] = [
  {
    id: "sale-1",
    invoiceNo: "INV-2026-101",
    customerName: "Ramesh Kumar Pandey",
    vertical: "Solar",
    itemName: "3 kW On-Grid Rooftop Solar (Luminous)",
    qty: 1,
    amount: 175000,
    paymentStatus: "Paid",
    date: "2026-12-01",
  },
  {
    id: "sale-2",
    invoiceNo: "INV-2026-102",
    customerName: "Vinod Jaiswal",
    vertical: "RO & Water",
    itemName: "Smart Water ATM (Coin + QR)",
    qty: 1,
    amount: 25500,
    paymentStatus: "Paid",
    date: "2026-12-02",
  },
];

export const DEFAULT_ERP_PURCHASES: ErpPurchaseItem[] = [
  {
    id: "pur-1",
    billNo: "PUR-8821",
    supplierName: "UTL / Fujiyama Warehouse",
    itemName: "5 kW Grid-Tie Inverter",
    qty: 4,
    amount: 112000,
    status: "Paid",
    date: "2026-11-28",
  },
];

export const DEFAULT_ERP_INVENTORY: ErpInventoryItem[] = [
  {
    id: "inv-1",
    sku: "SOL-550-M",
    name: "550W Mono PERC DCR Solar Panel",
    category: "Solar",
    stockQty: 24,
    minStock: 10,
    unitPrice: 10500,
    updatedAt: "2026-12-01",
  },
  {
    id: "inv-2",
    sku: "SOL-BAT-150",
    name: "150Ah C10 Tall Tubular Solar Battery",
    category: "Solar",
    stockQty: 8,
    minStock: 6,
    unitPrice: 14500,
    updatedAt: "2026-12-01",
  },
  {
    id: "inv-3",
    sku: "RO-MEM-100",
    name: "100 GPD RO Membrane + Booster Pump Kit",
    category: "RO & Water",
    stockQty: 5,
    minStock: 8,
    unitPrice: 2200,
    updatedAt: "2026-12-02",
  },
];

export const DEFAULT_ERP_SUPPLIERS: ErpSupplier[] = [
  {
    id: "sup-1",
    companyName: "Amric Solar Energy Pvt. Ltd.",
    contactPerson: "Sandeep Sharma",
    phone: "9811223344",
    city: "Lucknow, UP",
    category: "Solar Panels & Inverters",
    gstin: "09AABCA1234F1Z5",
  },
  {
    id: "sup-2",
    companyName: "Crown Water Technologies",
    contactPerson: "Manoj Gupta",
    phone: "9910445566",
    city: "New Delhi",
    category: "RO Plants, Chillers & Bottling",
    gstin: "07AABCC5678G1Z2",
  },
];

export const DEFAULT_ADMIN_USERS: AdminUser[] = [
  {
    id: "usr-1",
    name: "Super Admin",
    email: "admin@prigoenergy.com",
    phone: "9936992282",
    password: "prigo@2026",
    role: "Admin",
    isActive: true,
    createdAt: "2026-11-01",
  },
  {
    id: "usr-2",
    name: "Er. Amit Tiwari",
    email: "amit.solar@prigoenergy.com",
    phone: "9839001122",
    password: "prigo@2026",
    role: "IT Team",
    isActive: true,
    createdAt: "2026-11-10",
  },
  {
    id: "usr-3",
    name: "Prakash Gupta",
    email: "prakash.ro@prigoenergy.com",
    phone: "9450003344",
    password: "prigo@2026",
    role: "Service",
    isActive: true,
    createdAt: "2026-11-12",
  },
  {
    id: "usr-4",
    name: "Rahul Verma",
    email: "sales@prigoenergy.com",
    phone: "9838112233",
    password: "prigo@2026",
    role: "Sales",
    isActive: true,
    createdAt: "2026-11-15",
  },
];

export function getErpAccounts(): ErpAccountEntry[] {
  return safeRead<ErpAccountEntry[]>(STORAGE_KEYS.ERP_ACCOUNTS, DEFAULT_ERP_ACCOUNTS);
}
export function saveErpAccounts(items: ErpAccountEntry[]): void {
  safeWrite(STORAGE_KEYS.ERP_ACCOUNTS, items);
}

export function getErpSales(): ErpSaleItem[] {
  return safeRead<ErpSaleItem[]>(STORAGE_KEYS.ERP_SALES, DEFAULT_ERP_SALES);
}
export function saveErpSales(items: ErpSaleItem[]): void {
  safeWrite(STORAGE_KEYS.ERP_SALES, items);
}

export function getErpPurchases(): ErpPurchaseItem[] {
  return safeRead<ErpPurchaseItem[]>(STORAGE_KEYS.ERP_PURCHASES, DEFAULT_ERP_PURCHASES);
}
export function saveErpPurchases(items: ErpPurchaseItem[]): void {
  safeWrite(STORAGE_KEYS.ERP_PURCHASES, items);
}

export function getErpInventory(): ErpInventoryItem[] {
  return safeRead<ErpInventoryItem[]>(STORAGE_KEYS.ERP_INVENTORY, DEFAULT_ERP_INVENTORY);
}
export function saveErpInventory(items: ErpInventoryItem[]): void {
  safeWrite(STORAGE_KEYS.ERP_INVENTORY, items);
}

export function getErpSuppliers(): ErpSupplier[] {
  return safeRead<ErpSupplier[]>(STORAGE_KEYS.ERP_SUPPLIERS, DEFAULT_ERP_SUPPLIERS);
}
export function saveErpSuppliers(items: ErpSupplier[]): void {
  safeWrite(STORAGE_KEYS.ERP_SUPPLIERS, items);
}

export function getAdminUsers(): AdminUser[] {
  return safeRead<AdminUser[]>(STORAGE_KEYS.ADMIN_USERS, DEFAULT_ADMIN_USERS);
}
export function saveAdminUsers(items: AdminUser[]): void {
  safeWrite(STORAGE_KEYS.ADMIN_USERS, items);
}

export function resetAllAdminData(): void {
  if (typeof window === "undefined") return;
  Object.values(STORAGE_KEYS).forEach((k) => {
    window.localStorage.removeItem(k);
  });
  window.dispatchEvent(new CustomEvent("prigo-store-updated", { detail: { key: "ALL" } }));
}
